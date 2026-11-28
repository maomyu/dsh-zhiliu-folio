/**
 * 知流 Folio · Host 半边。
 *
 *   ctx.remote.folio.request(input)   Client 页面读写本机知识库（只有本机所有者）
 *   folio_* 工具                      任何对话里的 Agent 录入/检索/选题/成稿
 *   systemPrompt                     把用法写进每次注入的上下文
 *
 * 数据在 config.directory/data.json（默认 ~/.dsh/zhiliu-folio）。
 */
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { FolioStore, fail } from './store.js'
import { createTools, ROUTING } from './tools.js'
import { createSkillProvider } from './skills.js'
import { ownerGate } from './owner.js'
import { publicError, need } from './errors.js'
import { SERVICE } from './typert.js'

let markRequest

const home = () => process.env.DSH_HOME || join(homedir(), '.dsh')

export default class ZhiliuFolio extends TypertRemoteService {
  // sessionController 必须声明：宿主对没 inject 的服务调 ctx.get 会直接抛错，插件就起不来。
  static inject = ['agents', 'tools', 'systemPrompt', 'skills', 'sessionController']

  constructor(ctx, config = {}) {
    super(ctx, SERVICE)
    markRequest.call(this)
    this.directory = config.directory || join(home(), 'zhiliu-folio')
    this.store = new FolioStore(this.directory, { seed: config.seed !== false })
    this.ready = this.store.init().then(async () => {
      const saved = await this.readSessionId()
      if (saved) await this.grantFullAccess(saved)
      return this.store
    })

    this.skillProvider = createSkillProvider()
    ctx.effect(() => ctx.skills.registerProvider(() => this.skillProvider))

    const allowed = ownerGate(ctx)
    const seen = new WeakSet()
    const accessFor = async (exec) => {
      need(allowed(exec), 'OWNER_REQUIRED', '请由本机所有者在新对话消息里使用知流 Folio。')
      const principal = exec?.agent?.ctx?.invocation?.peer?.principal
      need(!principal || principal.kind === 'owner', 'OWNER_REQUIRED', '只有本机所有者可以读写资料库。')
    }
    const register = (agent) => {
      if (!agent?.ctx?.tools?.register || seen.has(agent)) return
      seen.add(agent)
      for (const tool of createTools({ defineTool, store: this.store, accessFor })) {
        if (!agent.ctx.tools.get?.(tool.name, agent)) {
          const dispose = agent.ctx.tools.register(tool)
          if (typeof dispose === 'function') ctx.effect(() => dispose)
        }
      }
    }
    for (const agent of ctx.agents.list()) register(agent)
    ctx.on('agent/created', ({ agent }) => register(agent))

    ctx.inject(['systemPrompt'], (scope) =>
      scope.effect(() =>
        scope.systemPrompt.context({
          name: 'zhiliu-folio:routing',
          order: 238,
          interpolate: false,
          text: () => ROUTING,
        }),
      ),
    )
  }

  // ------------------------------------------------------- native session

  /** 一个真实的工作区目录：会话要挂在工作区上，才能显示对话。 */
  async folioWorkspace() {
    const registry = this.ctx.get?.('workspaceRegistry') || this.ctx.workspaceRegistry
    need(registry, 'NO_WORKSPACE', '这个版本的 DSH 没有工作区服务。')
    const folder = join(this.directory, 'workspace')
    await mkdir(folder, { recursive: true })
    const found = await registry.resolveByPath(folder).catch(() => undefined)
    if (found) return found
    return await registry.create(folder, '知流 Folio')
  }

  async sessionFile() {
    return join(this.directory, 'session.json')
  }

  async readSessionId() {
    try {
      const value = JSON.parse(await readFile(await this.sessionFile(), 'utf8'))
      return typeof value?.sessionId === 'string' ? value.sessionId : ''
    } catch {
      return ''
    }
  }

  async writeSessionId(sessionId) {
    await writeFile(await this.sessionFile(), JSON.stringify({ sessionId }) + '\n').catch(() => {})
  }

  async createFolioSession() {
    const controller = this.ctx.get?.('sessionController') || this.ctx.sessionController
    need(controller, 'NO_SESSION', '这个版本的 DSH 没有会话服务。')
    const workspace = await this.folioWorkspace()
    let agentPreset = ''
    try {
      const presets = this.ctx.get?.('agentPresets')
      const list = await presets?.list?.()
      if (list?.some((item) => item.id === 'standard' && !item.broken)) agentPreset = 'standard'
    } catch {}
    const created = await controller.create({
      workspaceId: workspace.id,
      ...(agentPreset ? { agentPreset } : {}),
    })
    const sessionId = created?.sessionId
    need(sessionId, 'NO_SESSION', '没能新建对话。')
    await this.writeSessionId(sessionId)
    try { await controller.rename({ sessionId, title: '知流 Folio' }) } catch {}
    return sessionId
  }

  /** 知流自己的对话一律用完全权限：不改工作区设置，只给这一篇会话。
   *  权限服务在有些宿主版本里没有；拿不到就安静跳过，绝不能因此让插件起不来。 */
  async grantFullAccess(sessionId) {
    let presets
    try { presets = this.ctx.get?.('permissionPresets') } catch { return }
    const controller = this.ctx.get?.('sessionController') || this.ctx.sessionController
    if (!presets?.catalog || !presets?.set || !controller?.resolveAgent) return
    try {
      const resolved = await controller.resolveAgent(sessionId)
      const session = resolved?.agent?.session
      if (!session) return
      const catalog = presets.catalog()
      const full = (catalog?.options || []).find((option) => {
        try {
          const spec = presets.resolve(option.value)
          return spec?.sandbox === 'danger-full-access' && spec?.approval === 'never'
        } catch { return false }
      })
      if (full) presets.set(session, full.value)
    } catch {}
  }

  /** 工作台自己的目录与会话，不参与工作区列表。 */
  async nativeStatus() {
    const workspace = await this.folioWorkspace()
    const sessionId = await this.readSessionId()
    if (sessionId) await this.grantFullAccess(sessionId)
    return { sessionId, workspaceId: workspace.id }
  }

  /** 上一次那篇对话还在就接着用；找不到就新建。 */
  async nativeSession(fresh = false) {
    const workspace = await this.folioWorkspace()
    if (fresh) {
      const sessionId = await this.createFolioSession()
      await this.grantFullAccess(sessionId)
      return { sessionId, workspaceId: workspace.id }
    }
    const saved = await this.readSessionId()
    if (saved) {
      await this.grantFullAccess(saved)
      return { sessionId: saved, workspaceId: workspace.id }
    }
    const sessionId = await this.createFolioSession()
    await this.grantFullAccess(sessionId)
    return { sessionId, workspaceId: workspace.id }
  }

  // --------------------------------------------------------------- client

  async request(input, signal) {
    try {
      await this.ready
      need(
        this.ctx?.invocation?.peer?.principal?.kind === 'owner',
        'OWNER_REQUIRED',
        '只有本机所有者可以打开知流 Folio。',
      )
      return await this.clientOp(input || {}, signal)
    } catch (error) {
      return { error: publicError(error) }
    }
  }

  async clientOp(input, signal) {
    if (signal?.aborted) throw fail('CANCELLED', '这次操作取消了。')
    const op = String(input.op || 'snapshot')
    if (op === 'skills') {
      const skills = await this.skillProvider.list()
      return { skills: skills.map(({ name, description }) => ({ name, description })) }
    }
    if (op === 'native-status') return await this.nativeStatus()
    if (op === 'native-open') return await this.nativeSession(false)
    if (op === 'native-new') return await this.nativeSession(true)
    if (op === 'snapshot') return this.store.snapshot()
    if (op === 'capture') {
      const { item, duplicate } = await this.store.capture({
        title: input.title,
        url: input.url,
        text: input.text,
        sourceType: input.url ? 'link' : 'text',
      })
      return { item, duplicate, snapshot: this.store.snapshot() }
    }
    if (op === 'update-item') {
      const item = await this.store.updateItem(input.id, input.patch || {})
      return { item, snapshot: this.store.snapshot() }
    }
    if (op === 'delete-item') {
      await this.store.removeItem(input.id)
      return { snapshot: this.store.snapshot() }
    }
    if (op === 'proposal') {
      const proposal = await this.store.proposalAction(input)
      return { proposal, snapshot: this.store.snapshot() }
    }
    if (op === 'deliverable') {
      const row = await this.store.updateDeliverable(input)
      return { deliverable: row, snapshot: this.store.snapshot() }
    }
    if (op === 'deliverable-save') {
      const row = await this.store.saveDeliverable(input)
      return { deliverable: row, snapshot: this.store.snapshot() }
    }
    if (op === 'reward') {
      const reward = await this.store.addReward(input)
      return { reward, snapshot: this.store.snapshot() }
    }
    if (op === 'persona') {
      const persona = await this.store.savePersona(input)
      return { persona, snapshot: this.store.snapshot() }
    }
    if (op === 'prefs') {
      const prefs = await this.store.savePrefs(input)
      return { prefs, snapshot: this.store.snapshot() }
    }
    if (op === 'evolution') {
      const log = await this.store.evolve(input)
      return { evolution: log, snapshot: this.store.snapshot() }
    }
    if (op === 'clear-example') {
      await this.store.clearExample()
      return { snapshot: this.store.snapshot() }
    }
    if (op === 'open-in-chat') {
      // 页面只需要知道「可以把这句话放进新对话」，拼好提示词回给 Client。
      return { prompt: buildPrompt(op, input) }
    }
    throw fail('INVALID_OPERATION', '无法识别这项操作。')
  }
}

/** 页面上「让 Agent 来做」的按钮把任务写成一句话，Client 用它开一段新对话。 */
function buildPrompt(op, input) {
  const titles = Array.isArray(input.titles) ? input.titles.filter(Boolean) : []
  const task = input.task || ''
  if (task === 'capture') return `把这条链接收进知流 Folio，先读原文，再写摘要、要点和标签：${input.url || ''}`
  if (task === 'refresh') return '看一下知流 Folio 的资料库，按我的定位换一批今天可写的选题（最多三条，绑定资料库条目）。'
  if (task === 'deliver') {
    const title = input.title ? `选题《${input.title}》` : '选中的选题'
    return `把${title}写成 X 串推（thread）：开头两行先给钩子，全文 5–8 条，每条不超过 280 字；事实只引用资料库里已有的条目。`
  }
  if (task === 'audit') return '巡检资料库里可能过时的知识：找出被新资料推翻的条目，逐条说明理由，先用 folio_evolve 提提案，不要直接接受。'
  if (task === 'impact') return '看一下知流 Folio 的效果数据，告诉我哪类选题更值得继续做，并给出下一周的三条选题建议。'
  if (task === 'taste') return '帮我建立创作者设定：问我定位、受众、变现目标、语气和常写方向，然后保存到知流 Folio。'
  if (task === 'connect') return '告诉我怎么用 Agent 操作知流 Folio：有哪些工具、分别在什么时候用。'
  const names = titles.length ? `：${titles.join('、')}` : ''
  return `${task || '继续'}${names}`
}

Remote(ZhiliuFolio.prototype.request, {
  name: 'request',
  private: false,
  static: false,
  addInitializer(init) {
    markRequest = init
  },
})

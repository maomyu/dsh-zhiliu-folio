/**
 * 把随包携带的 last30days skill 注册进 DSH 的 skill 目录：
 * 模型可以用 skill 工具加载，原生对话也可以用 /last30days 调用；
 * 用户在 ~/.agents/skills 自己装过同名 skill 时，那一份优先（本提供方 rank 550）。
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIR = join(ROOT, 'own-skills')
const DATA = join(process.env.DSH_HOME || join(process.env.HOME || '', '.dsh'), 'zhiliu-folio')
const RANK = 550
const INVOCATION = { modelInvocable: true, userInvocable: true }

function parse(file) {
  const text = readFileSync(file, 'utf8')
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!m) return null
  const field = (key) => (m[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm')) || [])[1]?.trim().replace(/^(["'])(.*)\1$/, '$2')
  const name = field('name'), description = field('description')
  return name && description ? { name, description, body: text.slice(m[0].length) } : null
}

function readDir(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')))
    .map((entry) => {
      const skillDir = join(dir, entry.name)
      const file = join(skillDir, 'SKILL.md')
      return { dir: skillDir, file, ...parse(file) }
    })
    .filter((skill) => skill.name)
}

function addendum(skill) {
  return [
    '',
    '---',
    '',
    '## 在知流 Folio 里使用',
    '',
    `- 这个 skill 随知流 Folio 插件提供，目录是 \`${skill.dir}\`；上文的 \`scripts/\`、\`references/\` 都相对这个目录。`,
    '- 跳过安装、克隆、更新 skill 的步骤：这是插件自带的快照，不是 git 仓库。',
    '- Python 用系统 `python3`（需要 3.12+）。运行引擎时用 `"$DSH_WITH_KEYS" python3 "$SKILL_DIR/scripts/last30days.py" ...`，让 DSH 配置的密钥以 skill 期望的变量名注入。',
    `- 研究结果用 \`--save-dir ${join(DATA, 'research')}\` 保存到 Folio 目录；研究完把最值得留的结论用 folio_capture 收进资料库（摘要、要点、标签）。`,
    '- 这个 Folio 垂直做 X：报告里优先保留 X 上的信号和观点；缺少 X 凭据时如实说明，不要编造 X 数据。',
  ].join('\n') + '\n'
}

export function createSkillProvider() {
  const candidate = (skill) => ({
    name: skill.name,
    description: skill.description,
    path: skill.file,
    invocation: INVOCATION,
    source: 'bundled',
    provider: 'zhiliu-folio',
    rank: RANK,
    locator: skill.dir,
    resourceBase: { kind: 'directory', path: skill.dir },
  })
  return {
    name: 'zhiliu-folio',
    async list() {
      return readDir(DIR).map(candidate)
    },
    async get(context) {
      const skill = readDir(DIR).find((item) => item.dir === context.locator && item.name === context.name)
      if (!skill) return undefined
      const { rank, locator, ...summary } = candidate(skill)
      return { ...summary, content: skill.body + addendum(skill) }
    },
  }
}

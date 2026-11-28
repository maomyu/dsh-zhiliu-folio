/**
 * 首次打开时的示例数据。全部带 example: true，界面右上角可以一键清空。
 * 内容只做演示：不写具体平台指标，不冒充真实报道。
 */
const now = Date.now()
const ago = (days) => new Date(now - days * 86400000).toISOString()
const dayKey = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const item = (over = {}) => ({
  id: 'it_seed_' + over.slug,
  title: '',
  url: '',
  sourceType: 'link',
  platform: '',
  summary: '',
  keyTakeaways: [],
  fullContent: '',
  tags: [],
  readStatus: 'later',
  freshnessStatus: 'current',
  freshnessNote: '',
  supersededById: null,
  supersedesId: null,
  coverImage: '',
  metrics: {},
  metricHistory: [],
  watchFrequency: 'weekly',
  isPinned: false,
  example: true,
  createdAt: ago(over.days || 2),
  updatedAt: ago(over.days || 2),
  slug: undefined,
  days: undefined,
  ...over,
})

export function buildSeed() {
  const items = [
    item({
      slug: 'a1',
      days: 1,
      title: 'Agent Skills：把一套流程写成可复用的技能包',
      url: 'https://example.com/agent-skills',
      platform: '站外',
      sourceType: 'link',
      summary:
        '把「怎么做一件事」从提示词里抽出来，变成带说明、脚本和素材的可复用目录。技能一旦稳定，换模型、换会话都不会丢方法。',
      keyTakeaways: [
        '技能 = 说明 + 可执行脚本 + 素材，而不是一段更长的提示词',
        '技能要能被检索到，触发词和边界写清楚比写全更重要',
        '同一份技能在不同会话里复用，才是真正的资产',
      ],
      tags: ['AI 工作流', '技能化', '方法论'],
      readStatus: 'absorbed',
      isPinned: true,
    }),
    item({
      slug: 'a2',
      days: 4,
      title: '为什么「收藏夹」不是知识库',
      url: 'https://example.com/collection-is-not-knowledge',
      platform: '站外',
      sourceType: 'link',
      summary:
        '收藏只解决「以后可能有用」，没有解决「现在要用哪条」。知识库的价值在检索、关联和过期判断，而不是存量。',
      keyTakeaways: [
        '收藏是入口，不是终点：没有摘要与标签就几乎不会被再次打开',
        '过期判断比增量更重要，过时知识会主动误导选题',
        '一条资料至少要有：一句话结论、三个要点、两个标签',
      ],
      tags: ['知识管理', '内容方法'],
      freshnessStatus: 'review_needed',
      freshnessNote: '里面关于「AI 自动打标签」的部分已被更新的多模态方案替代，待复核。',
    }),
    item({
      slug: 'a3',
      days: 9,
      title: '一天三条选题，比一天三十条更接近产出',
      url: 'https://example.com/three-topics-a-day',
      platform: '站外',
      sourceType: 'link',
      summary:
        '选题数量不是产能。把候选压到三条，迫使自己写清「为什么是现在」和「跟已有内容的关系」，成稿率反而更高。',
      keyTakeaways: [
        '候选越少，越会认真判断而不是随手划过',
        '每条选题要绑定资料，否则只是标题',
        '刻意留一条探索位，避免账号只吃同一种流量',
      ],
      tags: ['内容策略', '选题'],
      readStatus: 'absorbed',
    }),
    item({
      slug: 'a4',
      days: 14,
      title: '创作者的知识演进：新资料怎么替换旧结论',
      url: 'https://example.com/knowledge-evolution',
      platform: '站外',
      sourceType: 'link',
      summary:
        '知识不是只增不减。新资料进来时，要能指出它替代了哪条旧结论、为什么替代，否则越存越乱。',
      keyTakeaways: [
        '替代关系要留下理由，而不是悄悄改掉',
        '旧条目保留可回看，但要从「现行结论」里退场',
        '选题生成时优先引用现行结论，过时结论只作对照',
      ],
      tags: ['知识管理', '演进'],
      freshnessStatus: 'review_needed',
      freshnessNote: '示例：这条等待被新资料替代。',
    }),
  ]

  const proposals = [
    {
      id: 'pp_seed_1',
      dateKey: dayKey(),
      category: 'core_high_roi',
      title: '收藏了 3000 条，为什么一条都用不上',
      sharpAngle:
        '从「收藏夹不是知识库」切入，讲清收藏、摘要、检索、过期判断四层差别，最后落到一个今天就能做的整理动作。',
      whyNow: 'Agent Skills 和知识库工具集中出现，大家对「存了没用」有普遍痛感。',
      obsolescenceContrast: '对比旧结论「多存总没错」，指出过时知识会主动误导选题。',
      recommendedFormat: 'x_thread',
      expectedResonance: '收藏党共鸣强，适合长文加一张流程图。',
      estimatedHumanMinutes: 45,
      signalItemIds: ['it_seed_a2', 'it_seed_a1'],
      sourceUrl: 'https://example.com/collection-is-not-knowledge',
      deepReadHighlights: ['收藏是入口，不是终点', '过期判断比增量更重要'],
      status: 'pending',
      userOpinion: '',
      rejectionReason: '',
      deliverableId: null,
      example: true,
      createdAt: ago(0.2),
    },
    {
      id: 'pp_seed_2',
      dateKey: dayKey(),
      category: 'exploration_buffer',
      title: '把一天压成三条选题之后发生了什麼',
      sharpAngle: '用自己的工作台记录做一次一周复盘：候选变少之后，成稿率和发布节奏怎么变。',
      whyNow: '示例：探索位，换一个和主线不同的表达方式。',
      obsolescenceContrast: '',
      recommendedFormat: 'x_thread',
      expectedResonance: '方法类内容，适合短帖拆步骤。',
      estimatedHumanMinutes: 30,
      signalItemIds: ['it_seed_a3'],
      sourceUrl: 'https://example.com/three-topics-a-day',
      deepReadHighlights: ['候选越少，越会认真判断'],
      status: 'pending',
      userOpinion: '',
      rejectionReason: '',
      deliverableId: null,
      example: true,
      createdAt: ago(0.2),
    },
  ]

  const deliverables = [
    {
      id: 'dl_seed_1',
      proposalId: 'pp_seed_1',
      title: '收藏了 3000 条，为什么一条都用不上',
      category: 'core_high_roi',
      activeFormat: 'x_thread',
      formats: {
        x_thread:'1/ 收藏夹不是知识库，它只解决「以后可能有用」。\n\n2/ 真正要回答的是：现在要用哪条？\n\n3/ 一条资料至少要有：一句话结论、三个要点、两个标签。没有这三样，等于没存。\n\n4/ 比增量更要紧的是过期判断。过时知识会主动误导你的选题。\n\n5/ 今天能做的动作：翻出最近 20 条收藏，删掉 10 条，给剩下 10 条各写一句结论。',
      },
      hooks: [
        { id: 'hk_1', style: 'contrarian', label: '反常识', text: '收藏夹不是知识库，它只是一个越来越大的黑洞。' },
        { id: 'hk_2', style: 'data_shock', label: '数据冲击', text: '你收藏了 3000 条，真正打开过的可能不到 30 条。' },
      ],
      selectedHookId: 'hk_1',
      factAnchors: [
        { index: 1, claim: '收藏只解决「以后可能有用」，不解决「现在用哪条」', sourceTitle: '为什么「收藏夹」不是知识库', sourceItemId: 'it_seed_a2', sourceUrl: 'https://example.com/collection-is-not-knowledge' },
      ],
      humanMinutes: 45,
      userOpinion: '',
      polishHistory: [],
      status: 'ready',
      publishedChannel: '',
      publishedUrl: '',
      publishedAt: '',
      example: true,
      createdAt: ago(0.1),
      updatedAt: ago(0.1),
    },
  ]

  const persona = {
    displayName: '示例创作者',
    niche: 'AI 工具与个人知识管理',
    audience: '想用 AI 提升产出的独立创作者与产品人',
    monetizationGoal: '通过内容建立信任，带出咨询与课程',
    toneDna: ['克制', '具体', '反空话'],
    coreThemes: ['AI 工作流', '知识管理', '内容策略'],
    tasteAvoidances: ['堆概念', '喊口号', '伪造数据'],
    example: true,
    updatedAt: ago(1),
  }

  return { items, proposals, deliverables, persona }
}

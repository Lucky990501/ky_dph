import css from './NewMediaQuickActions.module.css'

/** One guided starting point for the new-media workspace. */
interface QuickAction {
  readonly title: string
  readonly description: string
  readonly prompt: string
}

const ACTIONS: readonly QuickAction[] = [
  {
    title: '选题策划',
    description: '生成可发布的选题方向',
    prompt: '请为我策划新媒体选题。先询问行业、目标用户、发布平台和本期目标；再输出 10 个选题，并按传播潜力、创作难度和转化价值排序。',
  },
  {
    title: '爆款标题',
    description: '生成多平台标题方案',
    prompt: '请根据我接下来提供的主题，分别生成适用于小红书、公众号、抖音和视频号的爆款标题。避免夸大与虚假承诺，并说明每组标题适用的平台。',
  },
  {
    title: '小红书笔记',
    description: '输出标题、正文和标签',
    prompt: '请把我接下来提供的主题写成一篇小红书笔记：给出 5 个标题、封面文案、正文、标签和评论区互动引导；语气自然，避免模板化表达。',
  },
  {
    title: '短视频脚本',
    description: '制作可直接拍摄的口播',
    prompt: '请将我接下来提供的主题改写为短视频口播脚本，包含前 3 秒钩子、痛点、核心观点、案例或步骤、结尾行动引导，并标注建议时长。',
  },
  {
    title: '热点借势',
    description: '判断热点与内容切入点',
    prompt: '请帮我分析我接下来提供的热点是否适合借势。先核实关键事实，再给出品牌关联角度、风险提示、内容切入点和 3 条可发布文案。',
  },
  {
    title: '账号复盘',
    description: '找出增长机会与动作',
    prompt: '请帮我复盘新媒体账号数据。我会提供账号定位、内容数据和目标；请输出核心发现、问题优先级、下一周期行动清单和需要持续跟踪的指标。',
  },
]

/**
 * Homepage shortcuts that seed — but never automatically submit — a guided
 * new-media prompt into the existing composer.
 */
export function NewMediaQuickActions({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <section className={css.root} aria-label="新媒体快捷入口">
      <p className={css.heading}>新媒体快捷开始</p>
      <div className={css.grid}>
        {ACTIONS.map((action, index) => (
          <button
            key={action.title}
            type="button"
            className={css.action}
            onClick={() => { onPick(action.prompt) }}
          >
            <span className={css.index} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className={css.copy}>
              <span className={css.title}>{action.title}</span>
              <span className={css.description}>{action.description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

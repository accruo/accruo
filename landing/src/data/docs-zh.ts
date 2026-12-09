/**
 * [INPUT]: depends on DocGroupMeta and DocPage contracts from ./docs-types
 * [OUTPUT]: exports Simplified Chinese Help Center navigation groups (`docGroupsZh`) and article corpus (`docsZh`)
 * [POS]: Chinese documentation data source in landing/src/data/ paired 1:1 with docs-en.ts
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import type { DocGroupMeta, DocPage } from './docs-types';

export const docGroupsZh: DocGroupMeta[] = [
  { id: 'getting-started', title: '快速上手' },
  { id: 'ledger-and-accounts', title: '账本与账户' },
  { id: 'accounting', title: '核算与估值' },
  { id: 'imports-reconcile', title: '导入与对账' },
  { id: 'ownership-security', title: '数据主权与自部署' },
];

export const docsZh: DocPage[] = [
  {
    slug: 'getting-started',
    groupId: 'getting-started',
    title: 'Holdify 快速上手指南',
    description: '了解 Holdify 如何围绕不可变交易账本推导持仓与收益，以及首次使用应完成的步骤。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: 'Holdify 是为看重每一笔成本来源的投资者打造 Portfolio 追踪工具。你不需要手动修改持仓余额，只需记录真实交易，Holdify 会从账本实时推导出持仓、成本基础与历史回报。',
    sections: [
      {
        id: 'how-accruo-thinks',
        heading: '账本模型如何运作',
        paragraphs: [
          '你在总览或持仓页看到的每一项余额，都直接由原始交易记录计算得出，不存在会与流水脱节的隐藏余额字段。',
          '每当你录入买入、卖出、划转、充值或分红，Holdify 都会按时间顺序重演账本，确保已实现盈亏、未实现盈亏与历史曲线始终一致。',
        ],
        bullets: [
          '交易是不可变的事实分录：买入、卖出、划转、现金流与公司行动。',
          '持仓按你选定的核算策略（WACC 或 FIFO）实时推导。',
          '缺少市场报价的资产会坦诚显示为未定价，而不是伪装成零或 -100%。',
        ],
      },
      {
        id: 'create-first-portfolio',
        heading: '创建你的第一个投资组合',
        paragraphs: [
          '新注册账号会自动附带一个默认组合，你可以随时通过左上角的组合切换器新增或切换不同组合——例如将长期持仓与实验账户分开统计。',
          '你的展示币种和成本核算偏好会在总览、持仓、资产详情与收益曲线中保持一致。',
        ],
      },
      {
        id: 'add-custody-accounts',
        heading: '建立托管账户目录',
        paragraphs: [
          '在导入交易前，建议先在「账户」页登记你的交易所、券商或硬件钱包。把托管位置与持仓分离，能帮你一眼看清冷钱包与交易所各自有多少份额。',
          '如果你暂时不想按账户拆分，也可以先用通用账户记账，后续再逐步补全托管归属。',
        ],
      },
      {
        id: 'first-transactions',
        heading: '录入或导入首批交易',
        paragraphs: [
          '你可以通过新增交易向导逐笔录入、使用快速建仓填入当前持仓，或在「对账」工作台上传券商和交易所的 CSV 流水。',
          '对于跨年度的历史记录，导入原始 CSV 能完整保留成交时间、手续费和计价币种，从而匹配准确的历史汇率。',
        ],
      },
      {
        id: 'verify-numbers',
        heading: '核对初始汇总结果',
        paragraphs: [
          '导入完成后，前往总览与持仓页核对数量、现金与成本基础。暂时没有行情来源的资产会显示为「—」，而非误导性的归零亏损。',
          '当你想把系统推算余额与券商月结单或链上余额逐项对齐时，可以使用对账页的余额检查点功能。',
        ],
      },
    ],
  },
  {
    slug: 'accounts-and-portfolios',
    groupId: 'getting-started',
    title: '组合与托管账户管理',
    description: '按投资目标划分组合，同时追踪每一份资产实际存放在哪个券商或钱包。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: 'Holdify 将逻辑上的「投资组合」（为什么要持有）与物理上的「托管账户」（资产实际在哪里）明确分开，防止在不同平台间划转资产时出现重复计算或成本丢失。',
    sections: [
      {
        id: 'portfolios-vs-accounts',
        heading: '组合与托管账户的区别',
        paragraphs: [
          '组合用于按策略汇总持仓与绩效（例如核心长持或波段交易）；托管账户则对应具体的交易所、银行、券商或自托管冷钱包。',
          '在持仓页按托管账户筛选，可以查看单个平台的实时余额，而不会篡改全局的成本池记录。',
        ],
      },
      {
        id: 'tax-treatment-and-metadata',
        heading: '账户类型与税务属性',
        paragraphs: [
          '每个托管账户都可以标记类型与税务处理属性（如应税账户、免税账户、交易所或冷钱包），方便区分不同托管池的核算规则。',
          '零余额账户在账户目录中默认折叠，让活跃账户保持清爽。',
        ],
      },
      {
        id: 'disabling-old-accounts',
        heading: '安全停用不再使用的账户',
        paragraphs: [
          '如果某个交易所账号已经不再使用，请在编辑弹窗中将其停用，而不是直接删除历史记录。已有账本分录的账户会受保护禁止删除，以免破坏过往收益与盈亏审计链。',
        ],
        note: '没有任何关联交易的空账户可以随时直接删除。',
      },
      {
        id: 'scoping-views',
        heading: '按资产类别与托管位置筛选',
        paragraphs: [
          '持仓页顶部的层级范围栏支持按「资产类别 → 托管账户」逐层下钻。点击任意账户卡片即可直达对应的持仓明细。',
        ],
      },
    ],
  },
  {
    slug: 'display-currency-and-themes',
    groupId: 'getting-started',
    title: '展示币种、主题与语言设置',
    description: '配置主/副展示币种、涨跌配色习惯、字体与中英文双语界面。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 3 分钟阅读',
    lead: 'Holdify 尊重不同地区的阅读习惯与视觉偏好，且所有展示层切换都不会改动原始账本分录的币种与数值。',
    sections: [
      {
        id: 'primary-secondary-currency',
        heading: '主展示币种与副币种切换',
        paragraphs: [
          '在设置中指定主结算币种（如 USD、CAD、EUR、CNY），并可选配一个副币种。启用副币种后，顶栏会出现快捷切换按钮，随时对比两种口径下的资产净值。',
          '切换展示币种会基于历史与实时汇率换算 KPI、曲线和表格，绝不改写原始交易记录。',
        ],
      },
      {
        id: 'gain-color-conventions',
        heading: '涨跌颜色习惯配置',
        paragraphs: [
          '支持「绿涨红跌」「红涨绿跌」及「红涨蓝跌」三种市场配色方案，设置后会同步生效于所有卡片、徽章和趋势图。',
        ],
      },
      {
        id: 'themes-and-typography',
        heading: '主题皮肤、字体与字号缩放',
        paragraphs: [
          '可在深色与暖纸浅色模式、多套预设主题、无衬线/衬线/等宽字体及四档字号之间切换。所有金额与比例始终使用等宽数字对齐，避免滚动时横向抖动。',
        ],
      },
      {
        id: 'bilingual-interface',
        heading: '完整中英文双语体验',
        paragraphs: [
          '主应用与帮助中心均提供完整的中英文对照。未登录页面会在本地记住语言选择，登录后则按账号独立保存。',
        ],
      },
    ],
  },
  {
    slug: 'recording-transactions',
    groupId: 'ledger-and-accounts',
    title: '录入交易与内部划转',
    description: '理清买入、卖出、内部划转、出入金与期初余额等分录类型的正确用法。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 5 分钟阅读',
    lead: '准确的投资分析源于清晰的分录类型。分清什么时候该记「划转」而不是「卖出再买入」，能避免制造虚假盈亏并保留真实的持有成本。',
    sections: [
      {
        id: 'buys-and-sells',
        heading: '买入、卖出与手续费核算',
        paragraphs: [
          '买入会增加持有份额并将成交金额与手续费计入成本池；卖出会扣减份额、按 WACC 或 FIFO 核销对应成本，并确认已实现盈亏。',
          '手续费支持与计价币种相同，也支持使用第三方资产（例如平台币）单独计费。',
        ],
      },
      {
        id: 'internal-transfers',
        heading: '使用划转在钱包与交易所间移动资产',
        paragraphs: [
          '当你把 ETH 从交易所提币到硬件钱包时，请记录从源账户到目标账户的「划转」（Transfer），切勿记成一笔卖出加一笔买入。',
          '内部划转会完整保留原有的持仓成本与购入历史，同时准确更新两端的托管余额。',
        ],
      },
      {
        id: 'deposits-and-withdrawals',
        heading: '法币或现金出入金',
        paragraphs: [
          '充值（Deposit）和提现（Withdraw）用于标记外部资金进出组合。时间加权收益率（TWR）会自动剔除外部资金流的影响，防止存钱被误算作投资收益。',
        ],
      },
      {
        id: 'opening-balances',
        heading: '历史流水缺失时使用期初余额',
        paragraphs: [
          '如果多年前的早期交易流水已经遗失，可通过「期初余额」（Opening Balance）在某个起始日锚定份额与已知成本。若原始成本不可考，请保留为未知状态，系统会明确提示。',
        ],
      },
    ],
  },
  {
    slug: 'cash-and-fx',
    groupId: 'ledger-and-accounts',
    title: '多币种现金与外汇损益',
    description: '追踪多币种现金余额、稳定币等价物以及汇率波动带来的收益拆解。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '即使空仓拿着 USD、CAD、EUR 或稳定币，汇率本身也在持续波动。Holdify 单独维护现金账本，并在资产详情页拆解资产本身回报与汇率贡献。',
    sections: [
      {
        id: 'cash-ledger-view',
        heading: '多币种现金追踪方式',
        paragraphs: [
          '现金页按币种与托管账户汇总所有现金余额及出入金流水。你可以在视图选项中决定是否将现金计入总资产口径。',
        ],
      },
      {
        id: 'historical-fx-rates',
        heading: '成交日历史汇率匹配',
        paragraphs: [
          '当你用美元以外的计价币种交易资产时，Holdify 会按交易发生时刻匹配历史汇率，把成本基础准确折算成你的主结算币种。',
        ],
      },
      {
        id: 'fx-decomposition',
        heading: '资产收益与汇率损益拆解',
        paragraphs: [
          '在资产详情页，你可以区分总收益中有多少来自标的资产涨跌、又有多少来自汇兑变化。',
        ],
      },
      {
        id: 'forex-formatting',
        heading: '外汇标价精度规则',
        paragraphs: [
          '外汇类别资产统一保留四位小数且不强行附加美元符号，遵循专业外汇报价规范。',
        ],
      },
    ],
  },
  {
    slug: 'derivatives-subledger',
    groupId: 'ledger-and-accounts',
    title: '隔离衍生品与合约子账本',
    description: '将永续合约、期货盈亏、保证金划转和资金费率与现货成本池完全隔离。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '把杠杆合约的盈亏混入现货持仓，会彻底污染现货的真实平均持仓成本。Holdify 为衍生品提供了严格隔离的子账本。',
    sections: [
      {
        id: 'why-isolated',
        heading: '为何现货与衍生品绝不共用成本池',
        paragraphs: [
          '假设你在冷钱包长期持有 1 BTC，同时在交易所开了 BTC 合约空单。合约上的平仓盈亏或资金费率，绝不应该改变现货 BTC 的持仓均价。',
          '「衍生品」页面独立统计合约已实现盈亏、手续费、资金费率与按合约维度的流水，完全不触碰现货成本池。',
        ],
      },
      {
        id: 'entry-types',
        heading: '支持的衍生品分录类型',
        paragraphs: [
          '子账本支持平仓盈亏、资金费率、保证金划转、币种兑换及手续费明细的独立审计记录。',
        ],
      },
      {
        id: 'overview-health-strip',
        heading: '在总览健康条中查看汇总',
        paragraphs: [
          '总览顶部的健康条会并列展示现货已实现收益与衍生品子账本汇总，既能看清全局盈亏，又保证现货 WACC/FIFO 纯净。',
        ],
      },
      {
        id: 'paginated-audit',
        heading: '合约表现与分页审计',
        paragraphs: [
          '在衍生品工作台可按合约代码、月份汇总与分页明细逐条追溯所有资金变动。',
        ],
      },
    ],
  },
  {
    slug: 'watchlist-and-markets',
    groupId: 'ledger-and-accounts',
    title: '自选列表与市场指标看板',
    description: '在不污染真实账本的前提下追踪关注标的与宏观市场情绪指标。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 3 分钟阅读',
    lead: '把还在研究阶段的标的放进自选列表，把市场指标留在「市场」看板，让你的真实持仓表保持绝对克制。',
    sections: [
      {
        id: 'following-assets',
        heading: '维护你的自选列表',
        paragraphs: [
          '在「自选」页添加股票、ETF 或加密资产，按 24 小时涨跌、7 日趋势与市值进行排序对比。',
        ],
      },
      {
        id: 'market-indicators',
        heading: '市场情绪与周期指标卡片',
        paragraphs: [
          '「市场」页展示实时加密恐惧与贪婪指数、ahr999 定投指数与 BTC 市占率，由后台定时任务温和拉取。',
        ],
      },
      {
        id: 'honest-placeholders',
        heading: '对尚未接入指标的诚实标注',
        paragraphs: [
          '尚未接入可靠数据源的规划指标会直接标为「规划中」，绝不展示硬编码假数据或过期占位数值。',
        ],
      },
      {
        id: 'asset-detail-drilldown',
        heading: '一键进入资产详情页',
        paragraphs: [
          '点击自选或持仓中的任意标的，即可查看价格走势、托管分布、成本池明细与逐笔交易溯源。',
        ],
      },
    ],
  },
  {
    slug: 'cost-basis',
    groupId: 'accounting',
    title: '成本核算：WACC 与 FIFO',
    description: '对比加权平均成本法与先进先出法，并查看每笔卖出的精确成本溯源。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 5 分钟阅读',
    lead: '部分卖出同一资产时，究竟卖掉了哪一部分成本？Holdify 严格按完整时间线计算 WACC 与 FIFO，杜绝模糊估算。',
    sections: [
      {
        id: 'wacc-explained',
        heading: '加权平均成本法（WACC）',
        paragraphs: [
          'WACC（默认策略）将历次买入合并为统一成本池，单位成本等于总池成本除以总持有份额。卖出时，核销成本等于卖出份额乘以当前平均单位成本。',
          '加权平均法符合加拿大等司法管辖区的税务口径，也契合常见的加密资产合并核算习惯。',
        ],
      },
      {
        id: 'fifo-explained',
        heading: '先进先出法（FIFO）',
        paragraphs: [
          '在 FIFO 策略下，每一笔买入都会形成带有独立日期与单价的成本批次（Lot）。发生卖出时，按时间顺序优先消耗最早尚未卖完的批次。',
          '因此，每笔历史买卖的时间先后都会精确影响已实现盈亏。',
        ],
      },
      {
        id: 'per-custody-vs-global',
        heading: '全局汇总池与分账户池',
        paragraphs: [
          '你可以按核算规则决定成本批次是在组合全局合并，还是按托管账户各自独立计算。切换策略后全站数值即时重算，不存在缓存残留。',
        ],
      },
      {
        id: 'transaction-provenance',
        heading: '使用交易溯源抽屉查看明细',
        paragraphs: [
          '点击「活动」或「资产详情」中的任意卖出记录，即可打开交易溯源抽屉，查看该笔卖出到底核销了哪几个批次或均价、手续费扣减及最终已实现盈亏。',
        ],
      },
      {
        id: 'unknown-cost-disclosure',
        heading: '部分份额成本未知时的处理',
        paragraphs: [
          '如果部分资产来自流水不全的早期导入，系统会单独标注「成本未知」份额与金额缺口，绝不把缺失成本当成 0 元而虚增收益。',
        ],
      },
    ],
  },
  {
    slug: 'corporate-actions',
    groupId: 'accounting',
    title: '分红、拆股与质押收益',
    description: '了解公司行动与内生收益如何影响持有份额、成本池以及 TWR 回报率。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '真实的投资组合不只是买入与卖出。股息分红、股票拆股与链上质押奖励属于资产内生回报，不会被错误当成外部资金存入。',
    sections: [
      {
        id: 'endogenous-events',
        heading: '为什么公司行动不计入外部资金流',
        paragraphs: [
          '从银行卡往账户转入 1000 美元，净值上涨是因为你追加了本金；而持仓股票派发的 100 美元股息或质押产出的代币，则是原有投资自己赚来的回报。',
          'Holdify 将分红、利息与质押奖励建模为内生收益（`ExternalFlow = 0`），让时间加权收益率真实反映这笔收入。',
        ],
      },
      {
        id: 'stock-splits',
        heading: '正拆股与合股处理',
        paragraphs: [
          '录入拆股事件后，系统按比例放大或缩小持有份额，并反向调整单位成本，保持总持仓成本不变，同时校准拆股日之前的历史价格快照以免曲线出现断崖。',
        ],
      },
      {
        id: 'staking-and-yield',
        heading: '质押奖励与利息收入',
        paragraphs: [
          '质押与奖励分录在增加持仓数量的同时，将对应收入独立归类于总览与资产详情的收入汇总中。',
        ],
      },
      {
        id: 'gifts-and-fees',
        heading: '纯手续费支出与赠与转出',
        paragraphs: [
          '链上纯 Gas 消耗（`fee_only`）和赠与转出（`gift_out`）会平滑扣减对应池份额，不会制造虚假的卖出收入。',
        ],
      },
    ],
  },
  {
    slug: 'performance-twr-xirr',
    groupId: 'accounting',
    title: '收益曲线、TWR 与 XIRR',
    description: '理解时间加权收益率、资金加权年化收益率、基准对比与 Portfolio Pulse。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '两个买了同一只标的的人，仅仅因为加仓时机不同，账面赚到的钱也会天差地别。Holdify 同时提供策略视角与资金视角。',
    sections: [
      {
        id: 'twr-meaning',
        heading: '时间加权收益率（TWR）',
        paragraphs: [
          'TWR 剔除了外部充值与提现时点对收益率的干扰，用来衡量组合配置策略本身的纯表现，适合与标普 500 或 BTC 等市场基准直接对比。',
        ],
      },
      {
        id: 'xirr-meaning',
        heading: '资金加权年化收益率（XIRR）',
        paragraphs: [
          'XIRR 将每次出入金的金额与日期纳入计算，回答你投入的真金白银实际上获得了怎样的年化复利。若遇到无法可靠定价的资产，XIRR 会停止输出失真数字。',
        ],
      },
      {
        id: 'interactive-value-chart',
        heading: '总值模式与收益率模式切换',
        paragraphs: [
          '总览与持仓页共用交互式图表，支持在「总资产净值」与「收益率 %」之间切换，叠加基准参考线并支持悬停滑动查看单日细节。',
        ],
      },
      {
        id: 'portfolio-pulse',
        heading: 'Portfolio Pulse 收益归因',
        paragraphs: [
          'Portfolio Pulse 总结所选时间段内真正拉动或拖累净值波动的核心资产贡献。',
        ],
      },
    ],
  },
  {
    slug: 'manual-prices-and-assets',
    groupId: 'accounting',
    title: '行情源与手动估值覆盖',
    description: '配置行情提供方、坦诚对待未定价持仓，以及在需要时手动设定估值。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '并非所有资产都有公开行情。私募份额、低流动性代币或冷门标的需要透明的缺口披露和按需手动定价能力。',
    sections: [
      {
        id: 'provider-chain',
        heading: '多资产类型的行情解析链路',
        paragraphs: [
          'Holdify 按加密资产、股票、ETF 与外汇严格区分命名空间，避免同名代码（例如加密代币与美股代码碰撞）拉错价格。',
          '后台定时拉取采用容错策略，单家源异常不会拖垮应用响应。',
        ],
      },
      {
        id: 'unpriced-handling',
        heading: '未定价持仓的诚实展示',
        paragraphs: [
          '当某个在持资产没有可靠市价时，其市值与未实现盈亏单元格会显示「—」，且不计入已定价盈亏总计，同时卡片会明确提示当前有几项未定价持仓。',
        ],
      },
      {
        id: 'manual-overrides',
        heading: '设置手动估值覆盖',
        paragraphs: [
          '在资产详情页或行情设置中，你可以为特定资产设置或撤销个人手动价格（界面会标出 `Manual` 徽章），立即更新估值而不影响原始交易流水。',
        ],
      },
      {
        id: 'custom-feeds-csv',
        heading: '自定义行情源与 CSV 历史价格导入',
        paragraphs: [
          '高级用户可在「设置 → 行情数据」中测试自定义 JSON 接口，或上传历史价格 CSV 补全资产估值曲线。',
        ],
      },
    ],
  },
  {
    slug: 'taxonomies-and-dust',
    groupId: 'accounting',
    title: '资产分类学与零碎灰尘过滤',
    description: '建立多维度自定义资产标签树，并一键隐藏不足 1 美元的残留碎币。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 3 分钟阅读',
    lead: '交易和跨链转账久了，账上难免留下几分钱的碎渣；与此同时，你也可能需要从行业、地域或投资逻辑多个角度观察资产分布。',
    sections: [
      {
        id: 'custom-taxonomies',
        heading: '六维自定义资产分类学',
        paragraphs: [
          '在「设置 → 分类管理」中建立多层级分类维度（如地域、板块、流动性、主题），把资产归类后即可做更精细的结构分析。',
        ],
      },
      {
        id: 'dust-toggle',
        heading: '持仓页默认隐藏不足 $1 灰尘持仓',
        paragraphs: [
          '持仓列表默认收起估值低于 1 美元的极小残留余额，保持主表清爽；需要核对全部零头时随时拨动开关即可显示。',
        ],
      },
      {
        id: 'taxonomy-export',
        heading: '导出分类配置',
        paragraphs: [
          '分类树与资产映射关系支持一键导出为 JSON，方便迁移或存档。',
        ],
      },
    ],
  },
  {
    slug: 'csv-imports',
    groupId: 'imports-reconcile',
    title: '竞品一键搬家与 CSV 导入',
    description: '支持 6 大组合软件与主流券商交易所账单文件头自动识别、暂存预览影响、幂等去重与整批一键回滚。',
    updatedAt: '2026 年 12 月更新',
    readingTime: '约 6 分钟阅读',
    lead: '把多年历史记录从旧软件或券商搬过来，绝不该靠手工重敲。Holdify 原生识别 6 大主流组合软件与多家券商交易所导出文件，采用「先暂存预览、确认再入账」的两阶段流程确保分录分毫不差。',
    sections: [
      {
        id: 'native-tracker-migration',
        heading: '6 大组合与税务软件一键直迁',
        paragraphs: [
          '在「设置 → 数据与备份」拖入 CSV、JSON 或 ZIP 导出包，对账向导会自动扫描文件头与归档目录匹配解析器：',
        ],
        bullets: [
          'Delta（.csv）—— 完整保留现货买卖、换币结算对冲腿、质押收益与跨账户划转。',
          'Wealthfolio（.csv 或整包 .zip）—— 自动联动归档内的 accounts.csv 还原 TFSA/RRSP/券商分户，保留 DRIP 分红再投资、拆股与预扣税。',
          'Ghostfolio（整包 .json 或 .csv）—— 自动还原托管分户映射、跳过草稿行，并将 CoinGecko 资产标识归一为标准代号。',
          'CoinStats（.csv）—— 自动按交易所建户，并将非美元计价的币币买单无损拆分为配对双腿 Swap。',
          'Yahoo Finance（.csv）—— 原生解析 YYYYMMDD 紧凑日期与负数量卖出，自动跳过无持仓的自选观察行，且绝不用当前市价冒充缺失的历史买入成本。',
          'Koinly（.csv）—— 直接承接已清洗好的跨所与 DEX 链上总账，继承 Swap 法币公允成本、跨钱包内部转账及链上授权 Gas 费。',
        ],
        note: '同时原生支持 IBKR 盈透证券（Activity CSV 与年度 ZIP）、Binance 币安（现货、充提与独立隔离合约流水）及 Newton 账单暂存导入。',
      },
      {
        id: 'staged-import-wizard',
        heading: '暂存预览与整批一键回滚',
        paragraphs: [
          '在多源暂存向导上传账单（上限 15 MiB，通用列映射向导上限 5 MB）后，系统会先展示新增记录、重复去重项及预计持仓与现金变动，确认无误后再写入正式账本。任何已入账批次后续均可一键整批回滚，绝不波及手工记录。',
        ],
      },
      {
        id: 'date-and-decimal-rules',
        heading: '显式日期顺序与小数分隔符',
        paragraphs: [
          '像 `04/05/2025`（4 月 5 日还是 5 月 4 日）以及欧式小数格式 `1.234,56` 从不靠猜测处理。你可以在映射面板中显式指定 `MDY`/`DMY`/`YMD` 与小数点格式。',
        ],
      },
      {
        id: 'asset-type-preservation',
        heading: '保留原始资产类型与完整名称',
        paragraphs: [
          '解析器保留来源表格中的资产类型（Crypto / Stock / Fund）和完整名称，防止同名代码被误归类到错误的市场。',
        ],
      },
      {
        id: 'idempotent-dedup',
        heading: '幂等去重，重复上传不产生脏数据',
        paragraphs: [
          '每条导入分录按 `(source, external_id)` 做幂等校验，重复上传时间交叉的对账单时会自动跳过已存在的记录。',
        ],
      },
    ],
  },
  {
    slug: 'reconciliation-and-checkpoints',
    groupId: 'imports-reconcile',
    title: '对账工作台与余额检查点',
    description: '把账本推导余额与真实券商对账单或链上钱包余额逐项核对。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '对账能让你 100% 确信软件算出来的数和账户里的真钱分毫不差。',
    sections: [
      {
        id: 'balance-checkpoints',
        heading: '登记余额检查点',
        paragraphs: [
          '在「检查点」标签页录入某时刻券商结单或区块浏览器上的真实余额，系统会将其与同一时刻的账本推导余额做对比并标出差额。',
        ],
      },
      {
        id: 'pending-review-queue',
        heading: '处理待审核对账条目',
        paragraphs: [
          '当导入流水出现未配对划转、未知手续费或成本异常时，条目会进入「待审核」队列，等待你手动归类或确认。',
        ],
      },
      {
        id: 'health-strip-alerts',
        heading: '总览上的对账提示',
        paragraphs: [
          '总览健康条会汇总尚未关闭的对账差异数量，提醒你及时排查遗漏流水。',
        ],
      },
      {
        id: 'accounting-rules-tab',
        heading: '配置自动归账规则',
        paragraphs: [
          '在核算规则页定义可复用的匹配规则，让后续定期导入中的手续费抵扣或质押流水自动归位。',
        ],
      },
    ],
  },
  {
    slug: 'ai-assistant-byok',
    groupId: 'imports-reconcile',
    title: 'AI 组合助手与数据权限控制',
    description: '接入你自己的 AI 模型密钥，精细控制 10 项数据访问权限并用 Cmd+K 随时呼出。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: 'Holdify 内置可选的自备密钥（BYOK）AI 组合助手，基于你的真实持仓与交易回答问题，且每一类数据访问权都由你开关控制。',
    sections: [
      {
        id: 'supported-providers',
        heading: '配置你自己的 AI 提供商',
        paragraphs: [
          '在「设置 → AI 提供商」中接入兼容厂商，一键测试连通性并拉取可用模型列表；未开启助手时不会向外发送任何上下文。',
        ],
      },
      {
        id: 'granular-data-flags',
        heading: '10 项细粒度数据访问开关',
        paragraphs: [
          '你可以分别勾选允许或禁止助手读取持仓、已实现盈亏、现金、自选列表或衍生品子账本等具体数据切片。',
        ],
      },
      {
        id: 'threads-and-cmd-k',
        heading: '多会话工作区与 Cmd+K 快捷入口',
        paragraphs: [
          '在 `/assistant` 页面可以管理多个历史对话线程并切换思考模式，也可以在全站任何页面按 `⌘K` 快速发起提问。',
        ],
      },
    ],
  },
  {
    slug: 'backups-and-leaving',
    groupId: 'ownership-security',
    title: '整包备份、导出与随时离开',
    description: '随时一键下载完整 JSON 备份或 CSV 流水，并自助彻底注销账号。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 3 分钟阅读',
    lead: '离开 Holdify 从来不需要发邮件求客服审批。你的数据第一天起就随时处于可带走状态。',
    sections: [
      {
        id: 'full-json-backup',
        heading: '下载完整 JSON 账本备份',
        paragraphs: [
          '在「设置 → 数据管理」中，随时下载包含全部组合、托管账户、交易记录、自选列表与偏好的完整 JSON 档案。',
        ],
      },
      {
        id: 'csv-transaction-export',
        heading: '导出标准化 CSV 交易流水',
        paragraphs: [
          '随时导出干净标准的交易 CSV 文件，用于电子表格复算、报税归档或迁移到其他工具。',
        ],
      },
      {
        id: 'self-serve-deletion',
        heading: '自助完成账号注销',
        paragraphs: [
          '在「设置 → 账号」中可以直接发起账号删除，无需人工工单审批。',
        ],
      },
    ],
  },
  {
    slug: 'security-and-auth',
    groupId: 'ownership-security',
    title: '通行密钥、两步验证与安全机制',
    description: '了解 Holdify 如何通过 WebAuthn Passkey、TOTP 动态口令、恢复码与闲置锁保护账本。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: '个人资产账本应当兼顾高强度身份保护与日常打开的流畅体验。',
    sections: [
      {
        id: 'passkeys-webauthn',
        heading: '使用 Passkey 通行密钥免密登录',
        paragraphs: [
          '在「设置 → 安全」绑定硬件密钥、Touch ID 或系统通行密钥后，可通过标准 WebAuthn 协议安全快速登录。',
        ],
      },
      {
        id: 'totp-and-recovery',
        heading: 'TOTP 验证器与一次性恢复码',
        paragraphs: [
          '启用两步验证后，除了动态验证码外，请务必把生成的一次性恢复码离线保存在安全位置。',
        ],
      },
      {
        id: 'session-and-idle-lock',
        heading: '内存令牌、安全审计日志与闲置锁定',
        paragraphs: [
          '访问令牌仅保存在内存中，配合 HttpOnly 刷新 Cookie、完整登录审计日志以及可选的应用闲置锁，避免离开桌面时信息外泄。',
        ],
      },
      {
        id: 'zero-credentials-and-pseudonymity',
        heading: '零资金凭证与假名化托管建议',
        paragraphs: [
          'Holdify 绝不通过 Plaid 连接银行，也不索要券商登录密码或交易所 API 密钥——系统内没有任何可划转外部资金的凭证。使用托管版时，我们官方推荐你用隐私别名邮箱（如 iCloud 隐藏邮件、SimpleLogin）注册，并将托管账户命名为代号，让云端账本与现实身份彻底脱钩。',
        ],
      },
    ],
  },
  {
    slug: 'self-hosting-and-faq',
    groupId: 'ownership-security',
    title: '自部署、CLI 与 MCP 工具',
    description: '在自有服务器按 AGPL-3.0 协议运行 Holdify，并通过命令行或 MCP 安全读写。',
    updatedAt: '2026 年 11 月更新',
    readingTime: '约 4 分钟阅读',
    lead: 'Holdify 同时支持省心的托管版内测，以及完全跑在自己服务器上的容器化自部署方案。',
    sections: [
      {
        id: 'docker-stack',
        heading: '自部署架构概览',
        paragraphs: [
          '整套自托管栈由 PostgreSQL 数据库、自动执行迁移的 FastAPI 后端和静态前端构成，支持标准容器编排启动。',
        ],
      },
      {
        id: 'cli-and-mcp',
        heading: '使用 holdify CLI 与 MCP 服务',
        paragraphs: [
          '配套命令行工具 `holdify` 可在终端查询持仓与导出数据，`holdify mcp` 则把只读分析与两步确认写入流程开放给本地 AI 助手。',
        ],
        note: 'MCP 写入操作强制实行服务端签发的 confirmation_token 预览再确认机制，绝不单步静默改数。',
      },
      {
        id: 'common-questions',
        heading: '常见问题解答',
        paragraphs: [
          '托管版目前采用人工审核邀请码以确保体验质量，源码计划于 2026 年第四季度按 AGPL-3.0 协议开放。遇到任何使用问题，欢迎随时联系我们。',
        ],
      },
    ],
  },
];

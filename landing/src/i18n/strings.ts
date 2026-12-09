/**
 * [INPUT]: standalone bilingual copy catalog for English (`en`) and Simplified Chinese (`zh`)
 * [OUTPUT]: exports `Locale` type and `strings` dictionary for home page, 6-tracker migration matrix, hosted trust disclosure, waitlist, and 404 route
 * [POS]: canonical landing-page copy source in landing/src/i18n/
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
export type Locale = 'en' | 'zh';

export const strings = {
  en: {
    title: 'Holdify — Your holdings belong to you, not your broker.',
    description: 'Holdify is a portfolio tracker for crypto and stocks. Your complete data is always one download away. Request an invite to the hosted beta.',
    langSwitch: { label: '中文', href: '/zh' },
    nav: { docs: 'Docs', docsHref: '/docs/', signIn: 'Sign in' },
    hero: {
      title: 'Your holdings belong to you, not your broker.',
      tag: 'Track crypto and stocks in one ledger. Your complete data is one download away, and closing your account is something you do yourself.',
      ctaPrimary: 'Request an invite',
      openSourceNote: 'Source release planned for Q4 2026 · AGPL-3.0',
    },
    points: [
      {
        caption: 'YOUR DATA',
        title: 'Leaving is never a negotiation',
        body: 'Download your entire ledger as a JSON backup, or your transactions as CSV — no request, no reason, no waiting. Close your account yourself when you want to. Available today, not on a roadmap.',
      },
      {
        caption: 'ACCOUNTING',
        title: 'Cost basis, actually correct',
        body: 'Choose WACC or FIFO. Every gain and loss is derived from your actual buys and sells — not a rounded guess. When a number can’t be determined, it says so instead of showing zero.',
      },
      {
        caption: 'COVERAGE',
        title: 'One ledger for everything',
        body: "Track BNB next to AAPL. No more reconciling three apps to know what you're actually worth.",
      },
    ],
    pointsShotCaption: '↳ Holdings — WACC/FIFO cost basis, computed per asset',
    migration: {
      caption: 'SWITCHING',
      title: 'Bring years of history in one upload',
      body: 'No re-typing five years of trades. Drop an export from six popular portfolio trackers or your broker and exchange statements: the import wizard auto-detects the format from file headers, previews projected position and cash deltas, deduplicates overlaps, and lets you revert any committed batch in one click.',
      cta: 'Read the import & reconciliation guide',
      appsHeading: '6 PORTFOLIO & TAX TRACKERS · AUTO-DETECTED',
      apps: [
        ['Delta', '.csv', 'Spot trades, quote settlements, staking & transfers'],
        ['Wealthfolio', '.csv · .zip', 'Full archive with TFSA/RRSP account mapping, DRIP & withholding tax'],
        ['Ghostfolio', '.json · .csv', 'Full backup with custody accounts, CoinGecko slugs & dividends'],
        ['CoinStats', '.csv', 'Exchange accounts & crypto-quoted pairs split into dual-leg swaps'],
        ['Yahoo Finance', '.csv', 'YYYYMMDD lots, negative-qty sells & automatic watchlist filtering'],
        ['Koinly', '.csv', 'Cleaned CEX + DEX ledger, fair-market-value swaps & network gas fees'],
      ],
      venuesLabel: 'DIRECT VENUES',
      venuesBody: 'IBKR (Activity CSV & Annual ZIP) · Binance (Spot, Funding & Isolated Futures) · Newton · Read-only BTC / EVM / Solana watch wallets · Custom CSV column mapper',
    },
    hosted: {
      caption: 'THE HOSTED BETA',
      title: 'Zero bank credentials, pseudonymous by design, and an open exit',
      body: 'We compute your ledger without ever connecting to your financial accounts, and we do not need your real-world identity. Because the server calculates WACC/FIFO cost pools, TWR/XIRR returns, and daily snapshots across devices, the hosted edition is not end-to-end encrypted — we will never use misleading “zero-knowledge” claims to dress that up. If local hardware is the only boundary you accept, that is what the AGPL-3.0 self-hosted release is built for.',
      entryWord: 'hosted',
      entryMeta: 'what this actually means',
      entryLines: [
        ['credentials', 'zero — no Plaid bank links, no brokerage passwords, no exchange API keys'],
        ['identity', 'privacy email aliases (iCloud, SimpleLogin), passkeys, and account nicknames welcome'],
        ['boundary', 'server computes cost basis & returns over TLS (not E2EE); admin tools have no portfolio view'],
        ['leaving', '1-click full JSON backup & CSV export; self-serve permanent account deletion'],
      ],
    },
    waitlist: {
      heading: 'Want the hosted beta?',
      sub: "We review requests by hand — drop your email and we'll send an invite code when yours comes up.",
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'What are you hoping to track? (optional)',
      submit: 'Request an invite',
      submitting: 'Sending…',
      success: "Thanks — we've got your request. Check your email for confirmation.",
      error: 'Something went wrong. Try again in a moment.',
      invalidEmail: 'Enter a valid email address.',
    },
    footer: {
      docs: 'Docs',
      privacy: 'Privacy',
      terms: 'Terms',
      github: 'GitHub',
      etymology: 'Hold what you own.',
    },
    notFound: {
      title: 'Page not found — Holdify',
      description: "This page doesn't exist.",
      eyebrow: 'Ledger · Entry not found',
      code: '404',
      message: "This entry doesn't exist in the ledger.",
      sub: "The page you're looking for has no record. Head back and we'll balance the books.",
      cta: 'Back to Holdify',
    },
  },
  zh: {
    title: 'Holdify — 你的持仓数据，只属于你，不属于券商。',
    description: 'Holdify 是一个加密货币与股票投资组合追踪工具。你的完整数据随时可以整包下载。欢迎申请托管版内测。',
    langSwitch: { label: 'EN', href: '/' },
    nav: { docs: '文档', docsHref: '/zh/docs/', signIn: '登录' },
    hero: {
      title: '你的持仓数据，只属于你，不属于券商。',
      tag: '一个账本同时管理加密货币和股票。完整数据随时可以整包下载，账号也由你自己注销。',
      ctaPrimary: '申请内测邀请',
      openSourceNote: '源码开放计划于 2026 Q4 · AGPL-3.0',
    },
    points: [
      {
        caption: '你的数据',
        title: '离开从来不需要谈判',
        body: '整个账本可以导出成 JSON 备份，交易记录可以导出成 CSV——不用申请、不用给理由、不用等。想走的时候账号自己注销。这些今天就能用，不在路线图上。',
      },
      {
        caption: '核算',
        title: '真实准确的成本核算',
        body: 'WACC 或 FIFO 任选，每一笔盈亏都从你真实的买卖记录中计算得出——不是估算。某个数字算不出来的时候，它会说算不出来，而不是给你一个 0。',
      },
      {
        caption: '覆盖',
        title: '一个账本，管理一切',
        body: 'BNB 和 AAPL 放在同一张表里，不用再打开三个 App 才能搞清楚自己到底值多少钱。',
      },
    ],
    pointsShotCaption: '↳ 持仓视图 —— 按资产计算的 WACC/FIFO 成本核算',
    migration: {
      caption: '无损迁入',
      title: '几年的历史老账，一次上传原样搬家',
      body: '不用把五年的交易重新手敲一遍。直接拖入 6 大主流组合软件或券商交易所账单，对账向导会通过文件头自动匹配解析器，先在暂存区预览持仓与现金变动、自动幂等去重，确认后再写入账本；任何已入账批次均可随时一键整批回滚。',
      cta: '查看导入与对账指南',
      appsHeading: '6 大组合与税务软件直迁 · 文件头自动识别',
      apps: [
        ['Delta', '.csv', '现货买卖、换币结算对冲腿、质押奖励与跨所划转'],
        ['Wealthfolio', '.csv · .zip', '支持整包归档，自动还原 TFSA/RRSP 分户、DRIP 再投资与预扣税'],
        ['Ghostfolio', '.json · .csv', '支持整包 JSON 备份、托管分户映射与 CoinGecko 代码归一'],
        ['CoinStats', '.csv', '自动拆解交易所分户，币币交易对无损转换为配对双腿 Swap'],
        ['Yahoo Finance', '.csv', '兼容 YYYYMMDD 批次与负数量卖出，自动过滤纯自选观察行'],
        ['Koinly', '.csv', '直接承接已洗净的跨所与 DEX 链上总账、Swap 公允成本及链上 Gas'],
      ],
      venuesLabel: '直连账单与链上',
      venuesBody: 'IBKR 盈透（Activity CSV / 年度 ZIP）· Binance 币安（现货 / 充提 / 隔离合约）· Newton · BTC / EVM / Solana 只读观察钱包 · 通用 CSV 字段映射',
    },
    hosted: {
      caption: '关于托管版',
      title: '零资金凭证，鼓励套马甲隐身，随时一键带走',
      body: '我们只替你算账：绝不连接银行或索要交易所密钥，也不需要知道现实中的你是谁。为了在服务端实时计算 WACC/FIFO 成本池、跨币种 TWR/XIRR 收益率与每日净值快照，托管版目前不是端到端加密（E2EE）——我们绝不用虚假的「零知识」话术粉饰这一点。如果你的安全边界要求数据只留在自家硬盘上，那正是即将开放的 AGPL-3.0 自部署版存在的意义。',
      entryWord: '托管版',
      entryMeta: '白纸黑字的真实边界',
      entryLines: [
        ['资金凭证', '零——不接 Plaid 银行账密，不索要券商密码或交易所 API 密钥'],
        ['身份脱钩', '支持并推荐使用隐私别名邮箱（iCloud、SimpleLogin）、通行密钥与账户代号'],
        ['技术边界', '服务端基于 TLS 传输计算成本与收益（非 E2EE）；管理后台无持仓查看接口'],
        ['随时离开', '一键自助导出完整 JSON 备份与交易 CSV；账号随时自助永久注销'],
      ],
    },
    waitlist: {
      heading: '想用托管版？',
      sub: '我们人工审核每一份申请——留下邮箱，轮到你时会收到邀请码。',
      emailPlaceholder: '你的邮箱',
      messagePlaceholder: '想用它追踪什么？（选填）',
      submit: '申请邀请',
      submitting: '提交中…',
      success: '已收到你的申请，确认邮件已发送到你的邮箱。',
      error: '提交失败，请稍后再试。',
      invalidEmail: '请输入有效的邮箱地址。',
    },
    footer: {
      docs: '文档',
      privacy: '隐私政策',
      terms: '服务条款',
      github: 'GitHub',
      etymology: '掌握你真正拥有的每一笔资产。',
    },
    notFound: {
      title: '页面不存在 — Holdify',
      description: '这个页面不存在。',
      eyebrow: '账本 · 无此分录',
      code: '404',
      message: '账本里没有这条分录。',
      sub: '你访问的页面不存在，返回首页继续记你的账。',
      cta: '返回 Holdify',
    },
  },
} as const satisfies Record<Locale, unknown>;

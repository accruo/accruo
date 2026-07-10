export type Locale = 'en' | 'zh';

export const strings = {
  en: {
    title: 'Accruo — Your holdings belong to you, not your broker.',
    description: "Accruo is a self-hostable portfolio tracker for crypto and stocks. Self-host it, or request an invite to the hosted beta.",
    langSwitch: { label: '中文', href: '/zh' },
    hero: {
      title: 'Your holdings belong to you, not your broker.',
      tag: 'Track crypto and stocks in one ledger — self-hosted, open source, or invite-only beta.',
      ctaPrimary: 'View on GitHub',
      ctaSecondary: 'Request an invite',
    },
    points: [
      {
        caption: 'SELF-HOST',
        title: 'No lock-in, ever',
        body: "AGPL-3.0. Self-host it, fork it, or export every transaction — whenever you want. What happened to Delta after eToro won't happen here.",
      },
      {
        caption: 'ACCOUNTING',
        title: 'Cost basis, actually correct',
        body: 'Choose WACC or FIFO. Every gain and loss is derived from your actual buys and sells — not a rounded guess.',
      },
      {
        caption: 'COVERAGE',
        title: 'One ledger for everything',
        body: "Track BNB next to AAPL. No more reconciling three apps to know what you're actually worth.",
      },
    ],
    pointsShotCaption: '↳ Portfolios — WACC/FIFO cost basis, computed per asset',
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
      privacy: 'Privacy',
      terms: 'Terms',
      github: 'GitHub',
    },
  },
  zh: {
    title: 'Accruo — 你的持仓数据，只属于你，不属于券商。',
    description: 'Accruo 是一个可自部署的加密货币与股票投资组合追踪工具。自己部署，或申请加入托管版内测。',
    langSwitch: { label: 'EN', href: '/' },
    hero: {
      title: '你的持仓数据，只属于你，不属于券商。',
      tag: '一个账本同时管理加密货币和股票——可自部署、开源，也可申请邀请制内测。',
      ctaPrimary: '查看 GitHub 源码',
      ctaSecondary: '申请内测邀请',
    },
    points: [
      {
        caption: '自部署',
        title: '永不被绑架',
        body: 'AGPL-3.0 开源协议，随时自部署、fork 或导出全部交易记录。Delta 被 eToro 收购后的遭遇，不会在这里重演。',
      },
      {
        caption: '核算',
        title: '真实准确的成本核算',
        body: 'WACC 或 FIFO 任选，每一笔盈亏都从你真实的买卖记录中计算得出——不是估算。',
      },
      {
        caption: '覆盖',
        title: '一个账本，管理一切',
        body: 'BNB 和 AAPL 放在同一张表里，不用再打开三个 App 才能搞清楚自己到底值多少钱。',
      },
    ],
    pointsShotCaption: '↳ Portfolios 视图 —— 按资产计算的 WACC/FIFO 成本核算',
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
      privacy: '隐私政策',
      terms: '服务条款',
      github: 'GitHub',
    },
  },
} as const satisfies Record<Locale, unknown>;

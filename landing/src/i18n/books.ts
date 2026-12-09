/**
 * [INPUT]: standalone bilingual copy catalog for /books/ (en) and /zh/books/ (zh)
 * [OUTPUT]: exports `booksStrings` for the Holdify Books companion product preview page
 * [POS]: Holdify Books marketing copy source in landing/src/i18n/
 */
import type { Locale } from './strings';

export const booksStrings = {
  en: {
    title: 'Holdify Books — Double-entry underneath, human-first on top.',
    description:
      'Holdify Books is the privacy-first personal ledger in the Holdify family. Built on SQLite and PostgreSQL with 512-bit decimal double-entry accounting, zero-friction capture, budgets, subscriptions, shared household splits, and lossless JSON / .bean export.',
    langSwitch: { label: '中文', href: '/zh/books/' },
    nav: {
      portfolio: 'Holdify',
      portfolioHref: '/',
      books: 'Books',
      booksHref: '/books/',
      docs: 'Docs',
      docsHref: '/docs/',
      signIn: 'Sign in',
    },
    hero: {
      eyebrow: 'HOLDIFY FAMILY · DOUBLE-ENTRY PERSONAL LEDGER',
      title: 'Double-entry precision underneath, zero-friction on top.',
      tag: 'Holdify Books is a calm, privacy-first personal ledger for daily spending, multi-currency accounts, budgets, savings goals, subscriptions, and shared household splits — powered by SQLite or PostgreSQL with 512-bit decimal double-entry accounting and lossless export whenever you want to leave.',
      ctaPrimary: 'Request early access',
      ctaSecondary: 'Explore Holdify Portfolio',
      statusNote: 'Companion product to Holdify · Private polish in progress',
    },
    specimen: {
      fileLabel: 'journal · holdify-books.sqlite3',
      modeTag: 'SQLITE · POSTGRESQL',
      entries: [
        {
          date: '2026-12-09',
          payee: 'Pilot Coffee Roasters',
          tag: 'Quick Capture',
          lines: [
            ['Expenses · Coffee', '+6.50 CAD'],
            ['Assets · Checking', '-6.50 CAD'],
          ],
        },
        {
          date: '2026-12-08',
          payee: 'Monthly Rent (50/50 split)',
          tag: 'Household',
          lines: [
            ['Expenses · Housing', '+1,075.00 CAD'],
            ['Receivables · Partner', '+1,075.00 CAD'],
            ['Assets · Checking', '-2,150.00 CAD'],
          ],
        },
        {
          date: '2026-12-05',
          payee: 'Payroll Deposit',
          tag: 'Statement',
          lines: [
            ['Assets · Checking', '+4,820.00 CAD'],
            ['Income · Salary', '-4,820.00 CAD'],
          ],
        },
      ],
      summary: [
        ['STORAGE', 'Local SQLite (WAL) or self-hosted PostgreSQL 16'],
        ['INVARIANT', '512-bit Decimal · zero-sum verified'],
        ['OPEN EXIT', '1-click JSON bundle & .bean escape hatch'],
      ],
    },
    points: [
      {
        caption: 'DOUBLE-ENTRY UNDERNEATH',
        title: 'Three-second capture, strict zero-sum math',
        body: 'Log daily spending via quick form, natural language, voice, receipt screenshots, or bank PDF, CSV, WeChat Pay & Alipay imports. Every entry balances across original currencies with 512-bit decimal precision and full drill-down.',
      },
      {
        caption: 'SQLITE & POSTGRESQL',
        title: 'Run on your own disk or self-host in Docker',
        body: 'Built on the same portable SQLite (WAL) and PostgreSQL 16 architecture as Holdify. Optional AI assistance includes local PII redaction and AES-256-GCM encrypted keys — zero bank-login custody or cloud lock-in.',
      },
      {
        caption: 'WORKBENCH & OPEN EXIT',
        title: 'Budgets, subscriptions, shared ledgers — always portable',
        body: 'Track credit card cycles, savings goals, recurring subscriptions, partner AA settlements, and scoped MCP automation — and export your full ledger anytime as an open JSON bundle or lossless .bean archive.',
      },
    ],
    family: {
      caption: 'THE HOLDIFY FAMILY',
      title: 'Two focused tools, one architecture of ownership',
      body: 'Investments and daily bookkeeping ask different questions. Holdify keeps them in two calm companions sharing the same SQLite/PostgreSQL foundation, CLI, and read-only portfolio net-worth mirror.',
      holdify: {
        name: 'Holdify',
        role: 'Investments & Multi-Asset Portfolio',
        desc: 'Stocks, ETFs, crypto, WACC/FIFO cost pools, corporate actions, TWR/XIRR performance, and read-only on-chain watch wallets.',
        cta: 'Visit Holdify',
        href: '/',
      },
      books: {
        name: 'Holdify Books',
        role: 'Daily Cashflow & Personal Ledger',
        desc: 'Checking & credit accounts, everyday spending, budgets, savings goals, recurring subscriptions, household splits, and read-only Holdify portfolio mirroring.',
        tag: 'In private polish',
      },
    },
    waitlist: {
      heading: 'Interested in Holdify Books?',
      sub: 'We are polishing the self-hosted and local-first experience before opening broader access. Leave your email and mention Books to join the early tester list.',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'What do you use today — spreadsheets, a budgeting app, or plain-text ledgers? (optional)',
      submit: 'Join early access',
      submitting: 'Sending…',
      success: "Thanks — you're on the Holdify Books early access list.",
      error: 'Something went wrong. Try again in a moment.',
      invalidEmail: 'Enter a valid email address.',
    },
    footer: {
      portfolio: 'Holdify',
      docs: 'Docs',
      privacy: 'Privacy',
      terms: 'Terms',
      github: 'GitHub',
      etymology: 'Hold what you own.',
    },
  },
  zh: {
    title: 'Holdify Books — 内核复式守恒，表面直觉零摩擦。',
    description:
      'Holdify Books 是 Holdify 家族的隐私优先个人账本。基于 SQLite / PostgreSQL 与 512 位复式记账内核，覆盖日常收支、预算与储蓄目标、周期订阅、家庭共享平账，并随时支持无损 JSON 与 .bean 导出。',
    langSwitch: { label: 'EN', href: '/books/' },
    nav: {
      portfolio: 'Holdify',
      portfolioHref: '/zh/',
      books: 'Books',
      booksHref: '/zh/books/',
      docs: '文档',
      docsHref: '/zh/docs/',
      signIn: '登录',
    },
    hero: {
      eyebrow: 'HOLDIFY 家族 · 复式个人账本',
      title: '内核复式守恒，\n表面直觉零摩擦。',
      tag: 'Holdify Books 是一款克制、隐私优先的日常个人账本，管理消费流水、多币种账户、预算与储蓄目标、周期订阅及家庭共享平账——底层基于 SQLite / PostgreSQL 与 512 位复式会计内核，绝不锁死数据，随时可无损导出 JSON 或 .bean 归档。',
      ctaPrimary: '预约抢先体验',
      ctaSecondary: '查看 Holdify 投资组合',
      statusNote: 'Holdify 家族伴生产品 · 内部精细打磨中',
    },
    specimen: {
      fileLabel: '复式内核 · holdify-books.sqlite3',
      modeTag: 'SQLITE · POSTGRESQL',
      entries: [
        {
          date: '2026-12-09',
          payee: 'Pilot Coffee Roasters',
          tag: '极速记账',
          lines: [
            ['支出 · 咖啡饮品', '+6.50 CAD'],
            ['资产 · 日常储蓄卡', '-6.50 CAD'],
          ],
        },
        {
          date: '2026-12-08',
          payee: '月度房租（伴侣 50/50 分摊）',
          tag: '家庭共享',
          lines: [
            ['支出 · 居住房租', '+1,075.00 CAD'],
            ['应收 · 伴侣待平账', '+1,075.00 CAD'],
            ['资产 · 日常储蓄卡', '-2,150.00 CAD'],
          ],
        },
        {
          date: '2026-12-05',
          payee: '工资入账',
          tag: '账单导入',
          lines: [
            ['资产 · 日常储蓄卡', '+4,820.00 CAD'],
            ['收入 · 薪资收入', '-4,820.00 CAD'],
          ],
        },
      ],
      summary: [
        ['存储引擎', '本机单文件 SQLite 或自托管 PostgreSQL 16'],
        ['会计守恒', '512 位高精度 Decimal · 借贷零误差'],
        ['开放退路', '一键无损导出 JSON 归档与 .bean 备份'],
      ],
    },
    points: [
      {
        caption: '内核复式守恒',
        title: '三秒直觉记账，底层严格借贷平衡',
        body: '支持表单、一句话自然语言与语音、发票截图，以及微信、支付宝、银行 CSV 与 PDF 账单导入。前台零会计术语负担，底层以 512 位高精度保留原币种金额并确保每一笔分录严丝合缝。',
      },
      {
        caption: '本地与托管双轨',
        title: '单文件 SQLite 本机运行，或 Docker 自托管',
        body: '沿用与 Holdify 一致的 SQLite (WAL) / PostgreSQL 16 双库可移植架构。可选 AI 助手自带本机敏感信息脱敏与 AES-256-GCM 密钥加密，零银行账密托管、零云端绑架。',
      },
      {
        caption: '完整工作台与开放退路',
        title: '预算、订阅与家庭共享齐备，数据随时可带走',
        body: '涵盖信用卡账期与可视化对账、预算与储蓄目标、任意周期订阅、家庭共享 AA 平账及受限 MCP 接入；任何时候都能导出完整 JSON 归档或纯 Python .bean 备份。',
      },
    ],
    family: {
      caption: 'HOLDIFY 产品家族',
      title: '两款专注的工具，同一套数据主权架构',
      body: '投资组合管理与日常个人记账关心的是不同维度。Holdify 拆分为两款克制、互补的伴生产品，共享 SQLite / PostgreSQL 架构、同一套 CLI，以及投资组合净值只读镜像。',
      holdify: {
        name: 'Holdify',
        role: '投资组合与多资产追踪',
        desc: '股票、ETF、加密货币、WACC/FIFO 精确成本池、拆股分红、TWR/XIRR 收益率与链上只读观察钱包。',
        cta: '访问 Holdify',
        href: '/zh/',
      },
      books: {
        name: 'Holdify Books',
        role: '日常收支与复式个人账本',
        desc: '银行卡与信用卡账户、日常消费、预算与储蓄目标、周期订阅、家庭共享平账，以及 Holdify 组合净值只读镜像。',
        tag: '内部打磨中',
      },
    },
    waitlist: {
      heading: '对 Holdify Books 感兴趣？',
      sub: '我们正在细致打磨本地优先与自托管体验，暂未公开发布。留下邮箱并备注 Books，开放早期体验时第一时间通知你。',
      emailPlaceholder: '你的邮箱',
      messagePlaceholder: '目前日常记账在用电子表格、记账 App 还是纯文本账本？（选填）',
      submit: '预约抢先体验',
      submitting: '提交中…',
      success: '已收到，已把你加入 Holdify Books 抢先体验名单。',
      error: '提交失败，请稍后再试。',
      invalidEmail: '请输入有效的邮箱地址。',
    },
    footer: {
      portfolio: 'Holdify',
      docs: '文档',
      privacy: '隐私政策',
      terms: '服务条款',
      github: 'GitHub',
      etymology: '掌握你真正拥有的每一笔资产。',
    },
  },
} as const satisfies Record<Locale, unknown>;

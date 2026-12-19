/**
 * [INPUT]: standalone bilingual copy catalog for /books/ (en) and /zh/books/ (zh)
 * [OUTPUT]: exports `booksStrings` for the full Holdify Books product landing page
 * [POS]: Holdify Books marketing copy source in landing/src/i18n/
 */
import type { Locale } from './strings';

export const booksStrings = {
  en: {
    title: 'Holdify Books — Double-entry underneath, zero-friction on top.',
    description:
      'Holdify Books is the privacy-first double-entry personal ledger in the Holdify family. Track daily spending, multi-currency accounts, credit cards, budgets, subscriptions, loans, and shared household splits — self-hosted on SQLite/PostgreSQL or hosted at books.holdify.app with lossless JSON and .bean export.',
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
      tag: 'Track everyday spending, multi-currency accounts, credit cards, budgets, subscriptions, and shared ledgers — backed by SQLite or PostgreSQL and lossless JSON & .bean export.',
      ctaPrimary: 'Request early access',
      ctaSecondary: 'Open books.holdify.app',
      statusNote: 'Hosted beta at books.holdify.app · AGPL-3.0 Docker self-hostable · Android app',
      overviewDarkAlt:
        'Holdify Books Overview (Jade Dark): monthly balance, spending pace, key accounts, and read-only Holdify portfolio mirror',
      overviewLightAlt:
        'Holdify Books Overview (Jade Light): monthly balance, spending pace, key accounts, and read-only Holdify portfolio mirror',
    },
    points: [
      {
        caption: 'DOUBLE-ENTRY UNDERNEATH',
        title: 'Three-second entry, strict zero-sum math',
        body: 'Log expenses by quick form, natural language, voice, receipt screenshots, or bank PDF, CSV, WeChat Pay & Alipay imports. Every entry balances in its original currency with 512-bit decimal precision and full drill-down.',
      },
      {
        caption: 'MODULAR BY LEDGER',
        title: 'Quiet four-page core, eight opt-in workspaces',
        body: 'New ledgers start calm with Overview, Accounts, Transactions, and Categories. Turn on Calendar, Credit Cards, Subscriptions, Bills, Loans & HELOC, Debts & IOUs, Budgets & Goals, or Physical Assets per ledger — nothing unused gets in your way.',
      },
      {
        caption: 'LOCAL-FIRST & OPEN EXIT',
        title: 'SQLite on your disk, or lossless .bean export',
        body: 'Runs on the same portable SQLite (WAL) and PostgreSQL 16 engine as Holdify. Self-host in one Docker command, or export your entire ledger anytime as a JSON bundle or pure-Python .bean archive — leaving is never a negotiation.',
      },
    ],
    pointsShotCaption:
      '↳ Accounts — multi-currency cash & credit balances, statement reconciliation, and read-only Holdify portfolio mirror',
    pointsShotDarkAlt:
      'Holdify Books Accounts (Jade Dark): net worth breakdown, expanded bank accounts, digital wallets, and credit card due reminders',
    pointsShotLightAlt:
      'Holdify Books Accounts (Jade Light): net worth breakdown, expanded bank accounts, digital wallets, and credit card due reminders',
    workflows: {
      caption: 'CAPTURE & WORKFLOWS',
      title: 'Every channel lands in one reviewable ledger',
      body: 'Whether you tap Q at your desk, dictate on mobile offline, forward a bank PDF, message a Telegram bot, or connect an AI agent over MCP, every incoming entry lands in a reviewable inbox first — deduplicated, reversible, and never silently mutating your books.',
      cta: 'Explore source & Docker setup on GitHub',
      ctaHref: 'https://github.com/holdifyapp/books',
      groupHead: '6 CAPTURE & WORKSPACE PILLARS · ZERO BANK LOGINS',
      items: [
        [
          'Quick Capture (Q)',
          'Form · NL · Voice',
          '3-second form, Chinese/English natural language, voice dictation, and receipt screenshot or invoice PDF drop — with offline PWA queue',
        ],
        [
          'Statements & Files',
          '.csv · .xlsx · .pdf',
          'WeChat Pay, Alipay, bank CSV, and clean-room local pypdf bank PDFs — staged deduplication with one-click batch undo',
        ],
        [
          'Telegram & Email',
          'Bot · IMAP TLS',
          'Pair a personal Telegram bot for /balance, /undo, and quick logging, or pull e-statements from an encrypted IMAP mailbox',
        ],
        [
          'AI & MCP Server',
          '/api/v1/mcp',
          'Scoped read-only and inbox-write tokens for Claude Desktop, Cursor, Codex, and iOS Shortcuts — plus an optional local-redacted Copilot',
        ],
        [
          'Modular Workspaces',
          '8 opt-in modules',
          'Cashflow calendar, card billing cycles, subscriptions with plan schedules, bills, mortgages/HELOC, counterparty IOUs, budgets, and physical assets',
        ],
        [
          'Native Clients',
          'PWA · Android',
          'Installable offline PWA plus native Kotlin & Jetpack Compose Android app with encrypted read-only offline ledger snapshots',
        ],
      ],
      footLabel: 'OPEN EXIT',
      footBody:
        '1-click holdify-books-bundle-v1.json full archive · Pure-Python lossless .bean (Beancount) export · Self-hosted Docker SQLite or PostgreSQL 16',
    },
    hosted: {
      caption: 'HOSTED & SELF-HOSTED',
      title: 'Zero bank credentials, local PII redaction, and honest boundaries',
      body: 'Books never asks for your bank login or Plaid link, and AI assistance stays off unless you configure a provider. When cloud extraction is enabled, sensitive details are redacted locally before anything leaves your machine, and stored API keys use AES-256-GCM encryption. Because the hosted edition at books.holdify.app computes multi-currency reports across devices on an isolated PostgreSQL 16 database, it is not end-to-end encrypted — we will never dress that up as “zero-knowledge”. If your own hardware is the only boundary you accept, the AGPL-3.0 Docker release runs identically on local SQLite.',
      entryWord: 'books.holdify.app',
      entryMeta: 'hosted beta & local-first boundaries',
      entryLines: [
        [
          'credentials',
          'zero — no Plaid bank links, no card passwords; PDF passwords stay in memory only',
        ],
        [
          'ai privacy',
          'optional and off by default; local PII redaction + outbound leak guard (422 block)',
        ],
        [
          'boundary',
          'hosted computes reports over TLS in isolated Postgres (not E2EE); Docker runs 100% locally',
        ],
        [
          'leaving',
          '1-click full JSON bundle & lossless .bean export; unified Holdify ID self-serve control',
        ],
      ],
    },
    family: {
      caption: 'THE HOLDIFY FAMILY',
      title: 'Two focused tools, one identity and ownership model',
      body: 'Investments and daily bookkeeping ask different questions. Holdify keeps them in two calm companions sharing one Holdify ID (OIDC + Passkeys), one CLI, a read-only portfolio NAV mirror, and cross-product funding bridges.',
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
        desc: 'Multi-currency accounts, everyday spending, credit cards, budgets, subscriptions, loans, household splits, and read-only Holdify portfolio mirroring.',
        tag: 'Hosted beta · AGPL-3.0',
      },
    },
    waitlist: {
      heading: 'Try Holdify Books',
      sub: 'Already have a Holdify ID invite? Sign in directly at books.holdify.app. Otherwise drop your email for hosted beta access — or self-host today with Docker.',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder:
        'What do you use today — spreadsheets, a budgeting app, or plain-text ledgers? (optional)',
      submit: 'Request early access',
      submitting: 'Sending…',
      success: "Thanks — you're on the Holdify Books early access list.",
      error: 'Something went wrong. Try again in a moment.',
      invalidEmail: 'Enter a valid email address.',
    },
    footer: {
      portfolio: 'Holdify',
      app: 'books.holdify.app',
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
      'Holdify Books 是 Holdify 家族的隐私优先复式个人账本。管理日常收支、多币种账户、信用卡、预算与存钱、周期订阅、贷款与家庭共享平账——支持本地 SQLite / Docker 自托管或托管版 books.holdify.app，随时无损导出 JSON 与 .bean。',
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
      tag: '管理日常收支、多币种账户、信用卡、预算与存钱、周期订阅及家庭共享账本——底层由 SQLite 或 PostgreSQL 与 512 位复式内核驱动，数据随时可无损导出 JSON 或 .bean。',
      ctaPrimary: '申请托管内测',
      ctaSecondary: '进入 books.holdify.app',
      statusNote: '托管内测已上线 books.holdify.app · AGPL-3.0 支持 Docker 自托管 · 原生 Android 客户端',
      overviewDarkAlt:
        'Holdify Books 总览（翠账深色）：月度结余、消费进度、核心账户与 Holdify 投资组合只读镜像',
      overviewLightAlt:
        'Holdify Books 总览（翠账浅色）：月度结余、消费进度、核心账户与 Holdify 投资组合只读镜像',
    },
    points: [
      {
        caption: '复式守恒内核',
        title: '三秒直觉记账，底层严格零误差',
        body: '支持快捷表单、自然语言与语音、发票截图，以及微信、支付宝、银行 CSV 与本地 pypdf 银行 PDF 账单导入。前台零会计术语负担，底层以 512 位 Decimal 保留原币种金额并支持任意汇总下钻。',
      },
      {
        caption: '按账本按需开启',
        title: '默认四页纯净底座，八大模块独立开关',
        body: '新建账本默认仅保留总览、账户、交易与分类四页；日历、信用卡、订阅、固定账单、贷款与 HELOC、按人借贷往来、预算与存钱目标、实物资产台账均可按账本独立开关，用不到的功能绝不占位。',
      },
      {
        caption: '本地主权与开放退路',
        title: '单文件 SQLite 自托管，随时带走 .bean 账本',
        body: '沿用与 Holdify 一致的 SQLite (WAL) / PostgreSQL 16 双库引擎，一条 Docker 命令即可部署在自家设备；任何时候都能一键导出完整 JSON 归档或纯 Python .bean 备份，离开从不需要谈判。',
      },
    ],
    pointsShotCaption:
      '↳ 账户工作台 —— 多币种银行卡与钱包、信用卡待还提醒、可视化对账，以及 Holdify 投资组合只读镜像',
    pointsShotDarkAlt:
      'Holdify Books 账户工作台（翠账深色）：净资产构成、展开的银行账户、数字钱包与信用卡待还提醒',
    pointsShotLightAlt:
      'Holdify Books 账户工作台（翠账浅色）：净资产构成、展开的银行账户、数字钱包与信用卡待还提醒',
    workflows: {
      caption: '零摩擦采集与工作流',
      title: '无论从哪记账，最终汇入同一本可核销总账',
      body: '无论是在桌面按 Q 速记、手机离线记账、拖入银行 PDF 账单、给 Telegram 机器人发消息，还是让 AI 通过 MCP 写入，所有外部记录都先进入可审核的收件箱——自动去重、预览分录、随时可撤，绝不静默弄脏账本。',
      cta: '查看源码与 Docker 自托管指南',
      ctaHref: 'https://github.com/holdifyapp/books',
      groupHead: '6 大采集渠道与模块能力 · 零银行账密托管',
      items: [
        [
          '极速采集（Q）',
          '表单 · 自然语言 · 语音',
          '三秒表单、中英自然语言与语音输入、发票截图与 PDF 拖拽识别；离线 PWA 自动排队，联网后无感同步',
        ],
        [
          '账单与文件导入',
          '.csv · .xlsx · .pdf',
          '原生解析微信支付、支付宝、银行 CSV 与本地 BSD pypdf 银行 PDF 账单，暂存区幂等去重且整批可回滚',
        ],
        [
          'Telegram 与邮箱',
          'Bot · IMAP TLS',
          '绑定个人机器人随时发消息记账、查余额或撤销，或直连加密 IMAP 邮箱自动拉取电子账单进收件箱',
        ],
        [
          'AI 与 MCP 协议',
          '/api/v1/mcp',
          '提供只读与收件箱写入受限令牌，直连 Claude Desktop、Cursor、Codex 与 iOS 快捷指令，另配本地脱敏问答助手',
        ],
        [
          '8 大按需模块',
          '按账本独立开关',
          '财务日历、信用卡账期提醒、周期订阅与升降档排期、固定账单、房贷/HELOC、按人借贷往来、预算存钱与实物资产',
        ],
        [
          '多端原生体验',
          'PWA · Android',
          '可安装到桌面的离线 PWA，外加 Kotlin + Jetpack Compose 原生 Android 客户端，支持加密只读离线快照',
        ],
      ],
      footLabel: '开放退路',
      footBody:
        '一键 holdify-books-bundle-v1.json 完整归档 · 纯 Python 无损 .bean（Beancount）逃生舱 · Docker SQLite / PostgreSQL 16 随时迁出',
    },
    hosted: {
      caption: '双轨部署与隐私边界',
      title: '零银行账密，AI 出站前本机脱敏，白纸黑字讲清边界',
      body: 'Holdify Books 绝不接入 Plaid 或索要你的银行密码，AI 辅助也默认关闭，不配任何模型照样完整使用。开启云端解析时，敏感信息会先在本机脱敏并通过出站泄漏拦截，API 密钥全程以 AES-256-GCM 加密存储。托管版 books.holdify.app 运行在独立 PostgreSQL 16 以便多端实时计算报表，因此不是端到端加密（E2EE）——我们绝不用虚假的「零知识」话术粉饰。如果你只接受数据留在自家硬盘，AGPL-3.0 Docker 自托管版可在本地 SQLite 完整运行。',
      entryWord: 'books.holdify.app',
      entryMeta: '托管版与自部署的真实边界',
      entryLines: [
        [
          '资金凭证',
          '零——不连网银、不索要银行卡密码；加密 PDF 账单密码仅在内存中解析，绝不落盘',
        ],
        [
          'AI 脱敏',
          '默认关闭、纯本地可用；云端解析前先经本机 PII 脱敏，检测到残留敏感词即 422 拦截',
        ],
        [
          '技术边界',
          '托管版经 TLS 在独立 Postgres 计算报表（非 E2EE）；Docker 版可 100% 离线运行于本机 SQLite',
        ],
        [
          '随时离开',
          '一键导出完整 JSON 归档或无损 .bean 复式账本；通过统一 Holdify ID 自助管理账号',
        ],
      ],
    },
    family: {
      caption: 'HOLDIFY 产品家族',
      title: '两款专注的工具，同一套身份与数据主权架构',
      body: '投资组合管理与日常个人记账关心的是不同维度。Holdify 拆分为两款克制、互补的伴生产品，共享统一 Holdify ID（OIDC + 通行密钥）、同一套 CLI、投资组合净值只读镜像，以及跨产品资金桥。',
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
        desc: '多币种银行卡与信用卡、日常消费、预算与存钱、周期订阅、贷款与借贷、家庭共享平账，以及 Holdify 组合净值只读镜像。',
        tag: '托管内测 · AGPL-3.0',
      },
    },
    waitlist: {
      heading: '开始使用 Holdify Books',
      sub: '已有 Holdify ID 内测资格？可直接登录 books.holdify.app。需要托管版内测邀请请留下邮箱，或直接通过 Docker 在本机自部署。',
      emailPlaceholder: '你的邮箱',
      messagePlaceholder: '目前日常记账在用电子表格、记账 App 还是纯文本账本？（选填）',
      submit: '申请托管内测',
      submitting: '提交中…',
      success: '已收到，已把你加入 Holdify Books 托管内测名单。',
      error: '提交失败，请稍后再试。',
      invalidEmail: '请输入有效的邮箱地址。',
    },
    footer: {
      portfolio: 'Holdify',
      app: 'books.holdify.app',
      docs: '文档',
      privacy: '隐私政策',
      terms: '服务条款',
      github: 'GitHub',
      etymology: '掌握你真正拥有的每一笔资产。',
    },
  },
} as const satisfies Record<Locale, unknown>;

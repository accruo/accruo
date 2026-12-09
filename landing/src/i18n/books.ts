/**
 * [INPUT]: standalone bilingual copy catalog for /books/ (en) and /zh/books/ (zh)
 * [OUTPUT]: exports `booksStrings` for the Holdify Books companion product preview page
 * [POS]: Holdify Books marketing copy source in landing/src/i18n/
 */
import type { Locale } from './strings';

export const booksStrings = {
  en: {
    title: 'Holdify Books — Local-first double-entry personal ledger.',
    description:
      'Holdify Books is the local-first double-entry personal ledger in the Holdify family. Plain-text files on your own disk for daily spending, accounts, cashflow reports, and recurring bills.',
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
      eyebrow: 'HOLDIFY FAMILY · LOCAL-FIRST DOUBLE-ENTRY LEDGER',
      title: 'Every dollar accounted for, on your own disk.',
      tag: 'Holdify Books is a calm, local-first double-entry personal ledger for daily spending, accounts, cashflow reports, recurring bills, and calendar reconciliation — stored in plain-text files you own forever.',
      ctaPrimary: 'Request early access',
      ctaSecondary: 'Explore Holdify Portfolio',
      statusNote: 'Companion product to Holdify · Private local-first preview',
    },
    specimen: {
      fileLabel: 'ledger / 2026-12.bean',
      modeTag: '127.0.0.1 · LOCAL ONLY',
      entries: [
        {
          date: '2026-12-09',
          payee: 'Pilot Coffee Roasters',
          lines: [
            ['Expenses:Food:Coffee', '6.50 CAD'],
            ['Assets:Checking:Main', '-6.50 CAD'],
          ],
        },
        {
          date: '2026-12-08',
          payee: 'Monthly Rent',
          lines: [
            ['Expenses:Housing:Rent', '2,150.00 CAD'],
            ['Assets:Checking:Main', '-2,150.00 CAD'],
          ],
        },
        {
          date: '2026-12-05',
          payee: 'Payroll Deposit',
          lines: [
            ['Assets:Checking:Main', '+4,820.00 CAD'],
            ['Income:Salary', '-4,820.00 CAD'],
          ],
        },
      ],
      summary: [
        ['FORMAT', 'Plain-text Beancount compatible'],
        ['BALANCE CHECK', 'Zero-sum verified · 0 drift'],
        ['BOUNDARY', 'Zero cloud upload required'],
      ],
    },
    points: [
      {
        caption: 'PLAIN-TEXT OWNERSHIP',
        title: 'Readable in any editor, diffable in Git',
        body: 'Your ledger lives as standard Beancount-compatible plain-text files on your own machine. Version it with Git, back it up anywhere, and never lose history to a closed database format.',
      },
      {
        caption: 'LOCAL-FIRST PRIVACY',
        title: 'Runs on localhost, stays on your hardware',
        body: 'Designed to run locally at 127.0.0.1 with strict write previews, atomic backups, and OS keychain storage for optional local-redacted AI assistance. Zero bank logins or cloud lock-in.',
      },
      {
        caption: 'COMPLETE WORKBENCH',
        title: 'Cashflow, calendar, subscriptions & reports',
        body: 'Net worth and income statements, multi-currency accounts, recurring bill schedules, and a dual-track financial calendar — all derived directly from immutable double-entry postings.',
      },
    ],
    family: {
      caption: 'THE HOLDIFY FAMILY',
      title: 'Two focused tools, one philosophy of data ownership',
      body: 'Investments and daily bookkeeping ask different questions. Instead of cramming both into a bloated screen, Holdify splits them into two calm companions that share the same CLI and accounting rigor.',
      holdify: {
        name: 'Holdify',
        role: 'Investments & Multi-Asset Portfolio',
        desc: 'Stocks, ETFs, crypto, WACC/FIFO cost pools, corporate actions, TWR/XIRR performance, and read-only on-chain watch wallets.',
        cta: 'Visit Holdify',
        href: '/',
      },
      books: {
        name: 'Holdify Books',
        role: 'Daily Cashflow & Double-Entry Ledger',
        desc: 'Checking & credit accounts, everyday expenses, budgets, recurring subscriptions, balance sheets, and plain-text Beancount files.',
        tag: 'In private polish',
      },
    },
    waitlist: {
      heading: 'Interested in Holdify Books?',
      sub: 'We are polishing the local-first desktop/web workflow before opening broader access. Leave your email and mention Books to join the early tester list.',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'Do you already use Beancount, spreadsheets, or a budgeting app? (optional)',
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
    title: 'Holdify Books — 本地优先的个人复式记账账本。',
    description:
      'Holdify Books 是 Holdify 家族的本地优先复式个人账本。以纯文本文件保存在你自己的硬盘上，管理日常收支、多币种账户、现金流报表与订阅账单。',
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
      eyebrow: 'HOLDIFY 家族 · 本地优先复式账本',
      title: '每一笔收支，都清晰落在你自己的硬盘上。',
      tag: 'Holdify Books 是一款克制、本地优先的个人复式记账工具，把日常消费、多币种账户、收支报表、订阅账单与财务日历全部以纯文本文件保存在你的设备上，永久归你所有。',
      ctaPrimary: '预约抢先体验',
      ctaSecondary: '查看 Holdify 投资组合',
      statusNote: 'Holdify 家族伴生产品 · 内部精细打磨中',
    },
    specimen: {
      fileLabel: 'ledger / 2026-12.bean',
      modeTag: '127.0.0.1 · 纯本机运行',
      entries: [
        {
          date: '2026-12-09',
          payee: 'Pilot Coffee Roasters',
          lines: [
            ['Expenses:Food:Coffee', '6.50 CAD'],
            ['Assets:Checking:Main', '-6.50 CAD'],
          ],
        },
        {
          date: '2026-12-08',
          payee: '月度房租',
          lines: [
            ['Expenses:Housing:Rent', '2,150.00 CAD'],
            ['Assets:Checking:Main', '-2,150.00 CAD'],
          ],
        },
        {
          date: '2026-12-05',
          payee: '工资入账',
          lines: [
            ['Assets:Checking:Main', '+4,820.00 CAD'],
            ['Income:Salary', '-4,820.00 CAD'],
          ],
        },
      ],
      summary: [
        ['存储格式', '兼容 Beancount 纯文本复式账本'],
        ['试算平衡', '借贷必相等 · 零误差校验'],
        ['隐私边界', '默认纯本机运行，无需上传云端'],
      ],
    },
    points: [
      {
        caption: '纯文本归属',
        title: '任意编辑器可读，Git 天然可追溯',
        body: '所有流水都以标准 Beancount 兼容的纯文本文件存放在你自己的目录里，可以随时用 Git 追踪历史与备份，永不被封闭数据库锁死。',
      },
      {
        caption: '本地优先隐私',
        title: '运行在 localhost，数据不离自家硬盘',
        body: '默认仅监听本机 127.0.0.1，写入前强制预览 Diff 并支持原子回滚；可选 AI 助手带本地脱敏闸门与系统钥匙串加密，零银行账密托管。',
      },
      {
        caption: '完整记账工作台',
        title: '收支报表、双轨日历与周期订阅一应俱全',
        body: '资产负债表、损益现金流、多币种账户、定期订阅日程与双轨财务日历，全部由不可变复式分录实时推导，每一笔数字都可溯源。',
      },
    ],
    family: {
      caption: 'HOLDIFY 产品家族',
      title: '两款专注的工具，同一套数据主权哲学',
      body: '投资组合管理与日常复式记账关心的是不同维度。Holdify 没有把它们硬塞进一个臃肿的界面，而是拆成两款克制、互补、共用同一套 CLI 的伴生工具。',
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
        desc: '银行卡与信用卡账户、日常花销、预算与周期订阅、资产负债报表及纯文本 Beancount 总账。',
        tag: '内部打磨中',
      },
    },
    waitlist: {
      heading: '对 Holdify Books 感兴趣？',
      sub: '我们正在细致打磨本机桌面与 Web 体验，暂未公开发布。留下邮箱并备注 Books，开放早期体验时第一时间通知你。',
      emailPlaceholder: '你的邮箱',
      messagePlaceholder: '目前在用 Beancount、电子表格还是其他记账 App？（选填）',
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

/**
 * [INPUT]: depends on DocGroupMeta and DocPage contracts from ./docs-types
 * [OUTPUT]: exports English Help Center navigation groups (`docGroupsEn`) and article corpus (`docsEn`)
 * [POS]: English documentation data source in landing/src/data/ paired 1:1 with docs-zh.ts
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import type { DocGroupMeta, DocPage } from './docs-types';

export const docGroupsEn: DocGroupMeta[] = [
  { id: 'getting-started', title: 'Getting Started' },
  { id: 'ledger-and-accounts', title: 'Ledger & Accounts' },
  { id: 'accounting', title: 'Accounting & Valuation' },
  { id: 'imports-reconcile', title: 'Imports & Reconciliation' },
  { id: 'ownership-security', title: 'Ownership & Self-Hosting' },
];

export const docsEn: DocPage[] = [
  {
    slug: 'getting-started',
    groupId: 'getting-started',
    title: 'Getting Started with Holdify',
    description: 'How Holdify models portfolios around an immutable transaction ledger and what to set up first.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Holdify is a portfolio tracker built for people who care where every cost-basis number comes from. Instead of editing holdings balances by hand, you record transactions and Holdify derives your positions, cost basis, and returns from the ledger.',
    sections: [
      {
        id: 'how-accruo-thinks',
        heading: 'How the ledger model works',
        paragraphs: [
          'Every balance you see in Overview or Holdings is computed directly from raw transactions. There is no hidden balance column that can drift out of sync with your trade history.',
          'When you add a buy, sell, deposit, transfer, or dividend, Holdify replays your history in chronological order so realized gains, unrealized P/L, and historical charts always agree.',
        ],
        bullets: [
          'Transactions are append-only facts: buys, sells, transfers, cash flows, and corporate actions.',
          'Positions are derived dynamically under your chosen cost-basis policy (WACC or FIFO).',
          'Missing market prices are surfaced honestly as unavailable rather than coerced to zero.',
        ],
      },
      {
        id: 'create-first-portfolio',
        heading: 'Creating your first portfolio',
        paragraphs: [
          'New accounts start with a default portfolio, and you can switch or create separate portfolios from the top-left Portfolio Switcher at any time. Many investors keep one unified portfolio across all assets and separate portfolios for retirement or experimental accounts.',
          'Your display currency and cost-basis preference are applied consistently across Overview, Holdings, Asset Detail, and performance history.',
        ],
      },
      {
        id: 'add-custody-accounts',
        heading: 'Setting up custody accounts',
        paragraphs: [
          'Before importing trades, add the exchanges, brokerages, or hardware wallets where your assets live under Accounts. Tracking custody alongside holdings lets you verify how much BTC sits on a hardware wallet versus an exchange.',
          'If you do not want to split by custody yet, you can still record trades under a general account and assign custody later.',
        ],
      },
      {
        id: 'first-transactions',
        heading: 'Recording or importing your first trades',
        paragraphs: [
          'You can enter trades one by one with the Add Transaction wizard, quickly seed current holdings, or stage a full brokerage/exchange CSV export through the Reconciliation workbench.',
          'For multi-year histories, importing your raw CSV exports keeps dates, fees, and quote currencies intact for accurate historical FX conversion.',
        ],
      },
      {
        id: 'verify-numbers',
        heading: 'Verifying your opening totals',
        paragraphs: [
          'After your initial import, check Overview and Holdings to confirm quantities, cash balances, and cost basis. Any asset lacking a live or historical price shows a neutral dash instead of a misleading -100% loss.',
          'Use the Reconcile page whenever you want to compare your derived ledger against a statement checkpoint from your broker or wallet.',
        ],
      },
    ],
  },
  {
    slug: 'accounts-and-portfolios',
    groupId: 'getting-started',
    title: 'Portfolios & Custody Accounts',
    description: 'Organize holdings by investment bucket while keeping track of which broker or wallet holds each unit.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Holdify separates logical portfolios (why you hold assets) from custody accounts (where assets physically live). Keeping those two dimensions distinct prevents double-counting when you move funds between venues.',
    sections: [
      {
        id: 'portfolios-vs-accounts',
        heading: 'Portfolios vs. custody accounts',
        paragraphs: [
          'A portfolio groups positions and performance for reporting—for example, Long-Term Core or Active Trading. A custody account represents an exchange, bank, brokerage, or self-custody wallet.',
          'Filtering Holdings by custody account shows the exact balances at a specific venue without altering your overall portfolio cost basis rules.',
        ],
      },
      {
        id: 'tax-treatment-and-metadata',
        heading: 'Account types and tax treatment',
        paragraphs: [
          'Each custody account can carry metadata describing whether it is a taxable brokerage, tax-advantaged account, exchange, or cold wallet. This helps explain why cost pools behave differently across accounts.',
          'Zero-balance accounts are tucked away by default on the Accounts directory so active venues stay easy to scan.',
        ],
      },
      {
        id: 'disabling-old-accounts',
        heading: 'Retiring unused accounts safely',
        paragraphs: [
          'If you close an exchange account, disable it inside the account editor instead of deleting its transaction history. Deleting ledger-backed accounts is blocked automatically so historical performance and realized P/L never break.',
        ],
        note: 'Accounts with zero transactions can be removed cleanly at any time.',
      },
      {
        id: 'scoping-views',
        heading: 'Scoping Holdings and Asset Detail',
        paragraphs: [
          'The hierarchical scope bar in Holdings lets you drill down by asset class and custody account. Clicking an account card jumps straight to Holdings filtered for that venue.',
        ],
      },
    ],
  },
  {
    slug: 'display-currency-and-themes',
    groupId: 'getting-started',
    title: 'Display Currency, Themes & Locale',
    description: 'Configure primary/secondary display currencies, market color conventions, fonts, and EN/ZH localization.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '3 min read',
    lead: 'Holdify respects regional market conventions and personal readability preferences without mutating your underlying ledger currency.',
    sections: [
      {
        id: 'primary-secondary-currency',
        heading: 'Primary and secondary display currencies',
        paragraphs: [
          'Set your primary reporting currency (such as USD, CAD, EUR, or CNY) and an optional secondary currency in Settings. Once a secondary currency is configured, a quick toggle appears in the top bar for instant comparison.',
          'Changing display currency converts KPIs, chart values, and position totals using historical and live FX rates without modifying original trade records.',
        ],
      },
      {
        id: 'gain-color-conventions',
        heading: 'Gain and loss color conventions',
        paragraphs: [
          'Depending on where you trade, green can mean positive returns or negative returns. Settings supports Green Up / Red Down, Red Up / Green Down, and Red Up / Blue Down across every badge, KPI card, and chart.',
        ],
      },
      {
        id: 'themes-and-typography',
        heading: 'Themes, fonts, and text scale',
        paragraphs: [
          'Switch between dark and paper-light modes, curated theme presets, sans/serif/mono font roles, and four root text sizes. Financial amounts always keep tabular numerals so columns remain vertically aligned.',
        ],
      },
      {
        id: 'bilingual-interface',
        heading: 'English and Simplified Chinese support',
        paragraphs: [
          'Both the web application and this Help Center maintain full English and Simplified Chinese parity. Anonymous pages remember your chosen language locally, while signed-in sessions keep your preference per user.',
        ],
      },
    ],
  },
  {
    slug: 'recording-transactions',
    groupId: 'ledger-and-accounts',
    title: 'Recording Transactions & Transfers',
    description: 'Understand buys, sells, internal transfers, deposits, withdrawals, and opening balances.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '5 min read',
    lead: 'Accurate portfolio analytics start with clean transaction types. Knowing when to log a transfer versus a deposit or trade prevents phantom gains and broken cost pools.',
    sections: [
      {
        id: 'buys-and-sells',
        heading: 'Buys, sells, and fee treatment',
        paragraphs: [
          'A Buy adds units to your position and increases your cost basis by the execution value plus transaction fees. A Sell disposes of units, reduces cost basis according to WACC or FIFO, and locks in realized profit or loss.',
          'Fees can be entered in the trade quote currency or a separate fee asset (such as paying trading fees in BNB).',
        ],
      },
      {
        id: 'internal-transfers',
        heading: 'Moving assets between wallets with Transfers',
        paragraphs: [
          'When you withdraw ETH from an exchange to cold storage, record a Transfer from the source custody account to the destination custody account—never a Sell followed by a Buy.',
          'Transfers preserve your original cost basis and holding period while updating where the units are custodied.',
        ],
      },
      {
        id: 'deposits-and-withdrawals',
        heading: 'Cash deposits, withdrawals, and external flows',
        paragraphs: [
          'Deposits and withdrawals track capital entering or leaving your portfolio. Time-Weighted Return (TWR) neutralizes external cash flows so adding fresh savings does not look like investment profit.',
        ],
      },
      {
        id: 'opening-balances',
        heading: 'Using Opening Balance when history is partial',
        paragraphs: [
          'If old exchange records are lost, an Opening Balance entry anchors starting units and known cost at a cutover date. When original acquisition cost is unknown, leave it undisclosed so Holdify flags unknown-cost units explicitly.',
        ],
      },
    ],
  },
  {
    slug: 'cash-and-fx',
    groupId: 'ledger-and-accounts',
    title: 'Cash Balances & FX Conversion',
    description: 'Track multi-currency cash, stablecoin equivalents, and foreign exchange profit or loss.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Holding cash across USD, CAD, EUR, or stablecoins introduces FX movement even when you are not buying stocks or crypto. Holdify tracks cash balances separately and decomposes FX impact cleanly.',
    sections: [
      {
        id: 'cash-ledger-view',
        heading: 'How multi-currency cash is tracked',
        paragraphs: [
          'The Cash view summarizes cash balances per currency and custody account alongside deposits, withdrawals, and trade settlements. You can choose whether cash counts toward total portfolio value on Overview.',
        ],
      },
      {
        id: 'historical-fx-rates',
        heading: 'Historical trade-date FX rates',
        paragraphs: [
          'When you trade an asset priced in EUR while reporting in USD, Holdify pairs the trade timestamp with historical FX rates so your cost basis in reporting currency reflects what you actually paid at that moment.',
        ],
      },
      {
        id: 'fx-decomposition',
        heading: 'Asset return vs. FX return',
        paragraphs: [
          'On Asset Detail, total return can be inspected alongside FX contribution so you can see whether gains came from the asset itself appreciating or your home currency weakening.',
        ],
      },
      {
        id: 'forex-formatting',
        heading: 'Forex precision rules',
        paragraphs: [
          'Forex pairs format to four decimal places without injecting misleading dollar signs, matching standard FX quoting precision.',
        ],
      },
    ],
  },
  {
    slug: 'derivatives-subledger',
    groupId: 'ledger-and-accounts',
    title: 'Isolated Derivatives & Futures',
    description: 'Keep perpetuals, futures, margin transfers, and funding fees separate from spot cost pools.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Mixing leveraged futures P/L into spot coin holdings corrupts spot average buy prices. Holdify isolates derivatives into a dedicated sub-ledger.',
    sections: [
      {
        id: 'why-isolated',
        heading: 'Why spot and derivatives never share cost pools',
        paragraphs: [
          'Suppose you hold 1 BTC in cold storage and short BTC perpetuals on an exchange. Realized P/L or funding payments on the contract should never alter the cost basis of your spot BTC.',
          'The Derivatives page maintains its own realized P/L, fee, funding, and contract breakdown completely separated from spot holdings.',
        ],
      },
      {
        id: 'entry-types',
        heading: 'Derivatives entry types',
        paragraphs: [
          'The sub-ledger records contract fills, realized P/L settlements, funding payments, margin transfers, and coin swaps in dedicated audit rows.',
        ],
      },
      {
        id: 'overview-health-strip',
        heading: 'Visibility on Overview',
        paragraphs: [
          'Overview summarizes your spot realized income alongside isolated derivatives totals in the health strip so you see the full picture without polluting spot WACC or FIFO.',
        ],
      },
      {
        id: 'paginated-audit',
        heading: 'Auditing contracts and monthly P/L',
        paragraphs: [
          'Filter by contract symbol or inspect monthly performance rollups and paginated entry logs directly on the Derivatives workbench.',
        ],
      },
    ],
  },
  {
    slug: 'watchlist-and-markets',
    groupId: 'ledger-and-accounts',
    title: 'Watchlist & Market Indicators',
    description: 'Monitor followed assets alongside live market sentiment and valuation indicators.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '3 min read',
    lead: 'Track assets you are researching alongside the holdings you already own without cluttering your actual ledger.',
    sections: [
      {
        id: 'following-assets',
        heading: 'Building a clean watchlist',
        paragraphs: [
          'Follow stocks, ETFs, or crypto assets on the Watchlist page to compare 24h change, 7d trend, and market capitalization in one sortable table.',
        ],
      },
      {
        id: 'market-indicators',
        heading: 'Market sentiment and cycle tiles',
        paragraphs: [
          'The Markets page displays live Crypto Fear & Greed, ahr999 accumulation index, and BTC dominance metrics refreshed on a soft schedule.',
        ],
      },
      {
        id: 'honest-placeholders',
        heading: 'Honest handling of planned indicators',
        paragraphs: [
          'Indicators without a verified live feed are clearly labeled as planned instead of showing fabricated numbers or stale mock values.',
        ],
      },
      {
        id: 'asset-detail-drilldown',
        heading: 'Jumping straight to Asset Detail',
        paragraphs: [
          'Selecting any row in Watchlist or Holdings opens its Asset Detail view with price history, custody breakdown, cost pools, and transaction provenance.',
        ],
      },
    ],
  },
  {
    slug: 'cost-basis',
    groupId: 'accounting',
    title: 'Cost Basis: WACC & FIFO',
    description: 'Compare Weighted Average Cost and First-In First-Out accounting and inspect per-lot provenance.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '5 min read',
    lead: 'Your realized gain on a partial sale depends on which units you are considered to have sold. Holdify calculates both WACC and FIFO deterministically from your full transaction timeline.',
    sections: [
      {
        id: 'wacc-explained',
        heading: 'Weighted Average Cost (WACC)',
        paragraphs: [
          'Under WACC (the default policy), every purchase blends into a single average unit cost: total pool cost divided by total units held. When you sell, the cost relieved equals units sold multiplied by the current average cost.',
          'WACC is standard in jurisdictions such as Canada and aligns naturally with pooled crypto accounting.',
        ],
      },
      {
        id: 'fifo-explained',
        heading: 'First-In, First-Out (FIFO)',
        paragraphs: [
          'Under FIFO, each buy creates an ordered tax lot with its own date and unit cost. When you sell, units are consumed strictly from the oldest remaining lot first.',
          'This makes realized P/L sensitive to the chronological order of every purchase and partial sale.',
        ],
      },
      {
        id: 'per-custody-vs-global',
        heading: 'Global vs. per-account cost pools',
        paragraphs: [
          'Depending on your accounting policy, lots can pool globally across accounts or remain isolated per custody venue. Changing policy triggers a clean recalculation across your ledger—no stale cached positions.',
        ],
      },
      {
        id: 'transaction-provenance',
        heading: 'Inspecting Transaction Provenance',
        paragraphs: [
          'Click any sale or disposal in Activities or Asset Detail to open the Transaction Provenance Drawer. It shows the exact lots or average cost consumed, fee adjustment, and resulting realized gain.',
        ],
      },
      {
        id: 'unknown-cost-disclosure',
        heading: 'When original cost is missing',
        paragraphs: [
          'If units arrived without a recorded acquisition cost (for instance from an incomplete exchange export), Holdify flags the unknown-cost slice explicitly instead of assuming zero cost and inflating gains.',
        ],
      },
    ],
  },
  {
    slug: 'corporate-actions',
    groupId: 'accounting',
    title: 'Dividends, Splits & Staking',
    description: 'How corporate actions and endogenous yield affect holdings, cost basis, and TWR.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Real portfolios do more than buy and sell. Dividends, stock splits, and staking rewards stay endogenous to the investment rather than looking like external cash deposits.',
    sections: [
      {
        id: 'endogenous-events',
        heading: 'Why corporate actions have zero external flow',
        paragraphs: [
          'If you deposit $1,000 from your bank, your portfolio grows because you added cash—not because your investments outperformed. By contrast, a $100 dividend or staking reward was earned by the assets you already held.',
          'Holdify treats dividends, interest, and staking as endogenous income (`ExternalFlow = 0`) so Time-Weighted Return credits those earnings properly.',
        ],
      },
      {
        id: 'stock-splits',
        heading: 'Stock splits and reverse splits',
        paragraphs: [
          'Recording a split scales unit counts and adjusts per-lot unit cost inversely so total cost basis remains unchanged. Historical price snapshots before the split date are aligned accordingly so charts stay smooth.',
        ],
      },
      {
        id: 'staking-and-yield',
        heading: 'Staking rewards and interest',
        paragraphs: [
          'Staking and reward entries increase your held quantity while tracking income separately on Overview and Asset Detail.',
        ],
      },
      {
        id: 'gifts-and-fees',
        heading: 'Fee-only and gift-out events',
        paragraphs: [
          'Network gas fees (`fee_only`) and outgoing gifts (`gift_out`) relieve units and adjust pools cleanly without fabricating phantom sales revenue.',
        ],
      },
    ],
  },
  {
    slug: 'performance-twr-xirr',
    groupId: 'accounting',
    title: 'Performance Charts, TWR & XIRR',
    description: 'Understand Time-Weighted Return, money-weighted XIRR, benchmarks, and Portfolio Pulse.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Two investors holding the exact same stock can experience different dollar returns depending on when they added cash. Holdify gives you both perspectives.',
    sections: [
      {
        id: 'twr-meaning',
        heading: 'Time-Weighted Return (TWR)',
        paragraphs: [
          'TWR measures how well your portfolio strategy performed independently of when you deposited or withdrew funds. That makes it ideal for comparing against market benchmarks like the S&P 500 or BTC.',
        ],
      },
      {
        id: 'xirr-meaning',
        heading: 'Money-Weighted Return (XIRR)',
        paragraphs: [
          'XIRR accounts for the size and timing of your external cash flows—answering how your personal capital compounded over time. When an asset cannot be priced reliably, XIRR refuses to show distorted figures.',
        ],
      },
      {
        id: 'interactive-value-chart',
        heading: 'Switching between Value and Return %',
        paragraphs: [
          'Overview and Holdings share an interactive chart that toggles between net portfolio Value and Return % with optional benchmark overlays and tactile pointer scrubbing.',
        ],
      },
      {
        id: 'portfolio-pulse',
        heading: 'Portfolio Pulse drivers',
        paragraphs: [
          'Portfolio Pulse explains what actually moved your portfolio over the selected window—breaking down top contributors and detractors.',
        ],
      },
    ],
  },
  {
    slug: 'manual-prices-and-assets',
    groupId: 'accounting',
    title: 'Market Data & Manual Price Overrides',
    description: 'Configure market data feeds, handle unpriced assets honestly, and set manual valuations.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Not every asset trades on Yahoo Finance or CoinGecko. Private equity, illiquid tokens, or niche ETFs need clear handling so one missing quote never breaks your entire net worth.',
    sections: [
      {
        id: 'provider-chain',
        heading: 'How market quotes are resolved',
        paragraphs: [
          'Holdify maintains distinct asset types (crypto, stock, ETF, forex) so ticker collisions—such as a crypto ticker matching an unrelated equity symbol—do not corrupt valuations.',
          'Quotes refresh on background schedules and fail softly without blocking the UI.',
        ],
      },
      {
        id: 'unpriced-handling',
        heading: 'How unpriced positions are handled',
        paragraphs: [
          'When an open position has no reliable market price, Holdify renders a clean dash (`—`) for worth and unrealized P/L and excludes it from priced-position P/L totals, displaying an explicit unpriced-count notice instead of pretending the asset is worth zero.',
        ],
      },
      {
        id: 'manual-overrides',
        heading: 'Setting a manual price override',
        paragraphs: [
          'From Asset Detail or Market Data settings, you can set or clear a per-user manual price override (`Manual` badge). Manual prices immediately update Holdings and Overview while preserving your raw transaction ledger.',
        ],
      },
      {
        id: 'custom-feeds-csv',
        heading: 'Custom market providers & CSV price history',
        paragraphs: [
          'Power users can test custom JSON feeds or upload historical price CSVs in Settings -> Market Data to backfill clean valuation curves.',
        ],
      },
    ],
  },
  {
    slug: 'taxonomies-and-dust',
    groupId: 'accounting',
    title: 'Asset Taxonomies & Dust Filtering',
    description: 'Classify holdings across custom dimensions and hide sub-$1 leftover dust balances.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '3 min read',
    lead: 'Large portfolios accumulate tiny leftover balances after transfers and swaps, as well as assets spanning multiple themes.',
    sections: [
      {
        id: 'custom-taxonomies',
        heading: 'Six-dimension asset taxonomies',
        paragraphs: [
          'Under Settings -> Taxonomies, define hierarchical categories across custom dimensions—such as Geography, Sector, Thesis, or Liquidity—and assign assets for structured allocation reporting.',
        ],
      },
      {
        id: 'dust-toggle',
        heading: 'Sub-$1 dust toggle on Holdings',
        paragraphs: [
          'Holdings hides tiny open balances worth less than $1 by default so your main table stays scannable. Flip the dust toggle anytime to reveal every microscopic remainder.',
        ],
      },
      {
        id: 'taxonomy-export',
        heading: 'Exporting taxonomy structures',
        paragraphs: [
          'Your taxonomy definitions and assignments can be exported as clean JSON alongside your ledger backups.',
        ],
      },
    ],
  },
  {
    slug: 'csv-imports',
    groupId: 'imports-reconcile',
    title: 'One-Step Migration & CSV Imports',
    description: 'Migrate directly from six portfolio trackers or stage broker and exchange statements with preview, dedup, and 1-click batch revert.',
    updatedAt: 'Updated Dec 2026',
    readingTime: '6 min read',
    lead: 'Moving multi-year history from another portfolio app, broker, or exchange should not require re-typing trades. Holdify auto-detects native export files from six trackers and major venues, staging every row for balance-impact preview before touching your ledger.',
    sections: [
      {
        id: 'native-tracker-migration',
        heading: 'Direct migration from 6 portfolio & tax trackers',
        paragraphs: [
          'Drop a CSV, JSON, or ZIP export into Settings -> Data. The import wizard inspects file headers (and ZIP directories) to select the right parser automatically:',
        ],
        bullets: [
          'Delta (.csv) — spot buys/sells, quote-settlement counter-legs, staking rewards, and transfers.',
          'Wealthfolio (.csv or full .zip export) — restores TFSA/RRSP/brokerage accounts from accounts.csv alongside DRIP, splits, cash flows, and withholding taxes.',
          'Ghostfolio (.json backup or .csv) — preserves custody account mappings, filters drafts, and normalizes CoinGecko slugs to canonical tickers.',
          'CoinStats (.csv) — maps exchange custody accounts and splits non-USD crypto pairs into paired dual-leg swaps.',
          'Yahoo Finance (.csv) — parses YYYYMMDD trade dates and negative-quantity sells while skipping watchlist-only rows without fabricating cost basis from current prices.',
          'Koinly (.csv) — ingests cleaned CEX + DEX histories, inheriting fair-market-value swap cost basis, cross-wallet internal transfers, and gas-only approval fees.',
        ],
        note: 'Direct broker and exchange statements from IBKR (Activity CSV & Annual ZIP), Binance (Spot, Deposits, Withdrawals, and isolated Futures), and Newton are natively staged as well.',
      },
      {
        id: 'staged-import-wizard',
        heading: 'How staged preview and 1-click revert work',
        paragraphs: [
          'Upload a statement (up to 15 MiB in the staged wizard, or 5 MB in the custom column mapper). Holdify previews parsed rows, flags duplicates or ambiguities, and displays projected position and cash deltas before writing a single ledger row. Any committed batch can be reverted cleanly later without affecting manual entries.',
        ],
      },
      {
        id: 'date-and-decimal-rules',
        heading: 'Explicit date order and decimal separators',
        paragraphs: [
          'Ambiguous dates like `04/05/2025` (April 5 vs. May 4) and regional decimals (`1.234,56`) are never guessed silently. Choose your CSV date order (`MDY`, `DMY`, `YMD`) and decimal separator explicitly in the mapping drawer.',
        ],
      },
      {
        id: 'asset-type-preservation',
        heading: 'Preserving asset types and full names',
        paragraphs: [
          'Importers retain source asset classification (Crypto vs. Stock vs. Fund) and full display names so tickers like `SOL` or `STX` map to the intended asset without cross-market collisions.',
        ],
      },
      {
        id: 'idempotent-dedup',
        heading: 'Idempotent re-imports without duplicates',
        paragraphs: [
          'Every imported row carries `(source, external_id)` provenance. Re-uploading overlapping monthly statements safely skips trades you already committed.',
        ],
      },
    ],
  },
  {
    slug: 'reconciliation-and-checkpoints',
    groupId: 'imports-reconcile',
    title: 'Reconciliation & Balance Checkpoints',
    description: 'Detect gaps between derived ledger totals and real broker or on-chain balances.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Reconciliation is how you gain 100% confidence that your portfolio numbers match reality down to the last decimal.',
    sections: [
      {
        id: 'balance-checkpoints',
        heading: 'Recording balance checkpoints',
        paragraphs: [
          'Enter a real-world balance snapshot from a broker statement or wallet explorer on the Checkpoints tab. Holdify compares that ground-truth checkpoint against your computed custody balance as of the same timestamp.',
        ],
      },
      {
        id: 'pending-review-queue',
        heading: 'Resolving pending review items',
        paragraphs: [
          'When an import produces a transfer pairing question, unknown fee, or cost discrepancy, it waits in Pending Review where you can approve, classify, or dismiss it explicitly.',
        ],
      },
      {
        id: 'health-strip-alerts',
        heading: 'Audit status on Overview',
        paragraphs: [
          'The Overview health strip surfaces open reconciliation gaps at a glance so you know immediately if an account needs attention.',
        ],
      },
      {
        id: 'accounting-rules-tab',
        heading: 'Automating recurring import rules',
        paragraphs: [
          'Define reusable accounting rules on the Reconcile workbench to classify recurring dust sweeps, staking labels, or fee conversions automatically.',
        ],
      },
    ],
  },
  {
    slug: 'ai-assistant-byok',
    groupId: 'imports-reconcile',
    title: 'AI Portfolio Assistant (BYOK)',
    description: 'Connect your own AI provider keys, control granular data flags, and ask questions via Cmd+K.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Holdify includes an optional bring-your-own-key AI assistant workspace that answers questions grounded in your actual holdings and transactions—under permissions you control.',
    sections: [
      {
        id: 'supported-providers',
        heading: 'Supported AI providers',
        paragraphs: [
          'Connect up to six provider types in Settings -> AI Providers, test live connectivity, and pick discovered models without sending keys anywhere when the assistant is disabled.',
        ],
      },
      {
        id: 'granular-data-flags',
        heading: 'Ten granular data-access flags',
        paragraphs: [
          'Control exactly which slices of context the assistant may read—such as holdings, realized gains, cash balances, watchlist, or derivatives—using explicit per-flag toggles.',
        ],
      },
      {
        id: 'threads-and-cmd-k',
        heading: 'Persistent threads and Ask · Cmd+K',
        paragraphs: [
          'Open `/assistant` for full multi-thread conversations with optional reasoning mode, or jump in from anywhere in the app using the `⌘K` command palette.',
        ],
      },
    ],
  },
  {
    slug: 'backups-and-leaving',
    groupId: 'ownership-security',
    title: 'Backups, Exports & Leaving Anytime',
    description: 'Download full JSON backups or transaction CSVs in one click and close your account without friction.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '3 min read',
    lead: 'Leaving Holdify never requires filing a support ticket or explaining why. Your ledger belongs to you from day one.',
    sections: [
      {
        id: 'full-json-backup',
        heading: 'Full JSON ledger backup',
        paragraphs: [
          'Under Settings -> Data, download a complete JSON archive containing your portfolios, custody accounts, transactions, watchlist, and configuration.',
        ],
      },
      {
        id: 'csv-transaction-export',
        heading: 'Clean CSV transaction exports',
        paragraphs: [
          'Export normalized CSV files of your transactions at any time for spreadsheets, tax software, or archival storage.',
        ],
      },
      {
        id: 'self-serve-deletion',
        heading: 'Self-serve account deletion',
        paragraphs: [
          'You can delete your account directly inside Settings -> Account without contacting support. Backups age out according to the Privacy Policy retention window.',
        ],
      },
    ],
  },
  {
    slug: 'security-and-auth',
    groupId: 'ownership-security',
    title: 'Passkeys, 2FA & Account Security',
    description: 'How Holdify protects sessions with WebAuthn passkeys, TOTP 2FA, recovery codes, and idle locks.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Financial ledgers deserve strong authentication defaults without getting in your way every time you open a tab.',
    sections: [
      {
        id: 'passkeys-webauthn',
        heading: 'Passwordless sign-in with Passkeys',
        paragraphs: [
          'Register hardware keys, Touch ID, or platform passkeys under Settings -> Security so you can sign in rapidly using WebAuthn without relying on passwords alone.',
        ],
      },
      {
        id: 'totp-and-recovery',
        heading: 'Authenticator 2FA and recovery codes',
        paragraphs: [
          'Enable TOTP two-factor authentication using any standard authenticator app and store your one-time recovery codes safely offline.',
        ],
      },
      {
        id: 'session-and-idle-lock',
        heading: 'In-memory tokens, audit logs & idle lock',
        paragraphs: [
          'Access tokens stay in memory rather than exposed in readable storage, paired with HTTP-only refresh cookies, login security logs, and an optional screen idle lock.',
        ],
      },
      {
        id: 'zero-credentials-and-pseudonymity',
        heading: 'Zero financial credentials & pseudonymous use',
        paragraphs: [
          'Holdify never connects to banks via Plaid or Yodlee and never asks for brokerage passwords or exchange API keys — nothing stored in the app can move your funds. On the hosted edition, we encourage registering with a privacy email alias (iCloud Hide My Email, SimpleLogin) and naming custody accounts with nicknames so your ledger stays unlinked from your real-world identity.',
        ],
      },
    ],
  },
  {
    slug: 'self-hosting-and-faq',
    groupId: 'ownership-security',
    title: 'Self-Hosting, CLI & MCP Server',
    description: 'Run Holdify on your own server under AGPL-3.0 and interact safely via the CLI or MCP tools.',
    updatedAt: 'Updated Nov 2026',
    readingTime: '4 min read',
    lead: 'Holdify is designed both for managed beta convenience and full self-hosting on your own infrastructure.',
    sections: [
      {
        id: 'docker-stack',
        heading: 'Self-hosted architecture overview',
        paragraphs: [
          'The self-hostable stack runs PostgreSQL, a FastAPI backend with automatic migrations, and a static web frontend—packaged for straightforward container deployment.',
        ],
      },
      {
        id: 'cli-and-mcp',
        heading: 'Using the holdify CLI and MCP server',
        paragraphs: [
          'The companion `holdify` CLI lets you query holdings and export data from your terminal, while `holdify mcp` exposes read-only and two-step confirmed ledger workflows to AI agents.',
        ],
        note: 'Write operations via MCP always require a server-issued confirmation token before mutating data.',
      },
      {
        id: 'common-questions',
        heading: 'Frequently asked questions',
        paragraphs: [
          'Hosted beta invitations are reviewed manually to keep support quality high while preparing for the Q4 2026 public AGPL-3.0 source release. Reach out anytime if you run into edge cases.',
        ],
      },
    ],
  },
];

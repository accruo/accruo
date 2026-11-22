import { docGroupsEn, docsEn } from './docs-en';
import { docGroupsZh, docsZh } from './docs-zh';
import type {
  DocGroupMeta,
  DocLinkTarget,
  DocNavGroup,
  DocPage,
  DocsUiStrings,
  Locale,
} from './docs-types';

export const FIRST_DOC_SLUG = 'getting-started';

export const docsUiStrings: Record<Locale, DocsUiStrings> = {
  en: {
    siteBrand: 'Accruo',
    homeLabel: 'Home',
    homeHref: '/',
    docsTitleSuffix: 'Accruo Docs',
    docsEyebrow: 'Help Center',
    searchPlaceholder: 'Filter guides…',
    searchLabel: 'Filter documentation pages',
    searchShortcutHint: '/',
    searchEmpty: 'No matching guides.',
    sidebarAriaLabel: 'Documentation pages',
    scrollUpLabel: 'Scroll page list up',
    scrollDownLabel: 'Scroll page list down',
    outlineTitle: 'On this page',
    outlineAriaLabel: 'On this page',
    stillNeedHelpTitle: 'Still need help?',
    stillNeedHelpBody:
      'If a balance looks off or something in your ledger is unclear, reach out directly and include what you expected to see.',
    helpChannels: [
      {
        label: 'Email support',
        detail: 'support@accruo.dev',
        href: 'mailto:support@accruo.dev',
      },
      {
        label: 'GitHub Issues',
        detail: 'accruo/accruo',
        href: 'https://github.com/accruo/accruo/issues',
        external: true,
      },
    ],
    prevLabel: 'Previous',
    nextLabel: 'Next',
    mobilePagesButton: 'Pages',
    mobileOutlinePrefix: 'Section',
    mobilePagesTitle: 'All guides',
    mobileOutlineTitle: 'On this page',
    closeLabel: 'Close',
    navDocs: 'Docs',
    navSignIn: 'Sign in',
    langSwitchLabel: '中文',
    footerDocs: 'Docs',
    footerPrivacy: 'Privacy',
    footerTerms: 'Terms',
    footerGithub: 'GitHub',
    footerEtymology: 'accruō — Latin, first person: “I accrue.”',
  },
  zh: {
    siteBrand: 'Accruo',
    homeLabel: '首页',
    homeHref: '/zh/',
    docsTitleSuffix: 'Accruo 帮助中心',
    docsEyebrow: '帮助中心',
    searchPlaceholder: '筛选文档…',
    searchLabel: '筛选帮助中心文档',
    searchShortcutHint: '/',
    searchEmpty: '没有匹配的文档。',
    sidebarAriaLabel: '文档列表',
    scrollUpLabel: '向上滚动文档列表',
    scrollDownLabel: '向下滚动文档列表',
    outlineTitle: '本页目录',
    outlineAriaLabel: '本页目录',
    stillNeedHelpTitle: '还需要帮助？',
    stillNeedHelpBody:
      '如果某个持仓金额对不上、或某项核算规则让你有疑问，可以通过以下真实渠道直接联系我们。',
    helpChannels: [
      {
        label: '邮件支持',
        detail: 'support@accruo.dev',
        href: 'mailto:support@accruo.dev',
      },
      {
        label: 'GitHub 社区与反馈',
        detail: 'accruo/accruo',
        href: 'https://github.com/accruo/accruo/issues',
        external: true,
      },
    ],
    prevLabel: '上一篇',
    nextLabel: '下一篇',
    mobilePagesButton: '文档列表',
    mobileOutlinePrefix: '当前章节',
    mobileOutlineTitle: '本页目录',
    mobilePagesTitle: '全部文档',
    closeLabel: '关闭',
    navDocs: '文档',
    navSignIn: '登录',
    langSwitchLabel: 'EN',
    footerDocs: '文档',
    footerPrivacy: '隐私政策',
    footerTerms: '服务条款',
    footerGithub: 'GitHub',
    footerEtymology: 'accruō —— 拉丁语第一人称：「我累积」。',
  },
};

export function docHref(lang: Locale, slug: string): string {
  const prefix = lang === 'zh' ? '/zh/docs' : '/docs';
  return slug === FIRST_DOC_SLUG ? `${prefix}/` : `${prefix}/${slug}/`;
}

export function getAllDocs(lang: Locale): DocPage[] {
  return lang === 'zh' ? docsZh : docsEn;
}

export function getDocBySlug(lang: Locale, slug: string): DocPage {
  const list = getAllDocs(lang);
  return list.find((doc) => doc.slug === slug) ?? list[0];
}

export function getDocGroups(lang: Locale): DocNavGroup[] {
  const groups: DocGroupMeta[] = lang === 'zh' ? docGroupsZh : docGroupsEn;
  const list = getAllDocs(lang);
  return groups.map((group) => ({
    id: group.id,
    title: group.title,
    items: list
      .filter((doc) => doc.groupId === group.id)
      .map((doc) => ({
        slug: doc.slug,
        title: doc.title,
        href: docHref(lang, doc.slug),
      })),
  }));
}

export function getPrevNext(
  lang: Locale,
  slug: string,
): { prev: DocLinkTarget | null; next: DocLinkTarget | null } {
  const list = getAllDocs(lang);
  const idx = list.findIndex((doc) => doc.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  const ui = docsUiStrings[lang];
  const prev: DocLinkTarget =
    idx === 0
      ? { title: ui.homeLabel, href: ui.homeHref }
      : { title: list[idx - 1].title, href: docHref(lang, list[idx - 1].slug) };

  const next: DocLinkTarget | null =
    idx < list.length - 1
      ? { title: list[idx + 1].title, href: docHref(lang, list[idx + 1].slug) }
      : null;

  return { prev, next };
}

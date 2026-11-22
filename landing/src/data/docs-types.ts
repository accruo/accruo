export type Locale = 'en' | 'zh';

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface DocPage {
  slug: string;
  groupId: string;
  title: string;
  description: string;
  updatedAt: string;
  readingTime: string;
  lead: string;
  sections: DocSection[];
}

export interface DocGroupMeta {
  id: string;
  title: string;
}

export interface DocNavItem {
  slug: string;
  title: string;
  href: string;
}

export interface DocNavGroup {
  id: string;
  title: string;
  items: DocNavItem[];
}

export interface DocLinkTarget {
  title: string;
  href: string;
}

export interface DocsUiStrings {
  siteBrand: string;
  homeLabel: string;
  homeHref: string;
  docsTitleSuffix: string;
  docsEyebrow: string;
  searchPlaceholder: string;
  searchLabel: string;
  searchShortcutHint: string;
  searchEmpty: string;
  sidebarAriaLabel: string;
  scrollUpLabel: string;
  scrollDownLabel: string;
  outlineTitle: string;
  outlineAriaLabel: string;
  stillNeedHelpTitle: string;
  stillNeedHelpBody: string;
  helpChannels: {
    label: string;
    detail: string;
    href: string;
    external?: boolean;
  }[];
  prevLabel: string;
  nextLabel: string;
  mobilePagesButton: string;
  mobileOutlinePrefix: string;
  mobilePagesTitle: string;
  mobileOutlineTitle: string;
  closeLabel: string;
  navDocs: string;
  navSignIn: string;
  langSwitchLabel: string;
  footerDocs: string;
  footerPrivacy: string;
  footerTerms: string;
  footerGithub: string;
  footerEtymology: string;
}

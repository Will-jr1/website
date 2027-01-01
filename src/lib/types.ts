export type Lang = 'pt' | 'en';

export interface SocialLink {
  id: 'dribbble' | 'behance' | 'github' | 'linkedin' | string;
  label: string;
  url: string;
}

export interface SiteLocaleStrings {
  langCode: string;
  locale: string;
  skipToContent: string;
  preloaderLabel: string;
  nav: {
    mainAriaLabel: string;
    socialAriaLabel: string;
    home: string;
    about: string;
    contact: string;
    back: string;
    backToHome: string;
  };
  footer: {
    ctaLabel: string;
    revealPhrase: string;
  };
  lightbox: {
    dialogLabel: string;
    closeLabel: string;
    hint: string;
  };
  defaultSeo: {
    title: string;
    description: string;
  };
}

export interface SiteSettings {
  brandName: string;
  siteUrl: string;
  email: string;
  whatsappUrl: string;
  location: { pt: string; en: string };
  socialLinks: SocialLink[];
  pt: SiteLocaleStrings;
  en: SiteLocaleStrings;
}

export interface ProjectPill {
  strong: string;
  text: string;
}

export interface ProjectCard {
  slug: string;
  year: string;
  shortTitle: string;
  company: string;
  heroCompany: string;
  heroTitle: string;
  description: string;
  image: string;
  pills: ProjectPill[];
  ctaLabel: string;
}

export interface CapabilityItem {
  num: string;
  tag: string;
  titleHtml: string;
  description: string;
  deliverables: string[];
}

export interface ApproachItem {
  num: string;
  title: string;
  description: string;
}

export interface StackItem {
  iconKey: string;
  name: string;
  role: string;
}

export interface TimelineRow {
  period: string;
  context: string;
  scope: string;
}

export interface HomeData {
  language: Lang;
  seo: { title: string; description: string };
  hero: {
    srTitle: string;
    taglineWords: { text: string; bold: boolean }[];
    aboutLetter: string;
    aboutText: string;
    scrollHint: string;
  };
  projects: {
    title: string;
    subtitle: string;
    cards: ProjectCard[];
  };
  capabilities: {
    title: string;
    subtitle: string;
    items: CapabilityItem[];
  };
  approach: {
    title: string;
    subtitle: string;
    leadStrong: string;
    leadMuted: string;
    items: ApproachItem[];
    footerNote: string;
    ctaLabel: string;
    ctaUrl: string;
  };
  stack: {
    title: string;
    subtitle: string;
    items: StackItem[];
  };
  timeline: {
    title: string;
    subtitle: string;
    rows: TimelineRow[];
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface CareerJob {
  year: string;
  company: string;
  role: string;
  details: string;
}

export interface CareerColumn {
  step: string;
  title: string;
  jobs: CareerJob[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface AboutData {
  language: Lang;
  seo: { title: string; description: string };
  hero: {
    titleLines: string[];
    leftTag: string;
    rightTag: string;
  };
  profile: {
    indexLabel: string;
    sectionLabel: string;
    lead: string;
    paragraphs: string[];
  };
  trajectory: {
    indexLabel: string;
    sectionLabel: string;
    columns: CareerColumn[];
  };
  portraitSkills: {
    indexLabel: string;
    sectionLabel: string;
    portraitSrc: string;
    portraitAlt: string;
    portraitCaption: string;
    skills: string[];
    interestTitle: string;
    tags: string[];
  };
  tools: {
    title: string;
    subtitle: string;
    items: StackItem[];
  };
  calligraphy: {
    indexLabel: string;
    sectionLabel: string;
    lead: string;
    description: string;
    images: GalleryImage[];
  };
}

export interface CaseBlock {
  _type:
    | 'splitSection'
    | 'dualGrid'
    | 'metricsSection'
    | 'beforeAfterSection'
    | 'decisionLogSection'
    | 'gallerySection'
    | 'richTextSection';
  [key: string]: any;
}

export interface CaseStudy {
  slug: string;
  language: Lang;
  order: number;
  published: boolean;
  layoutType: 'standard' | 'custom';
  accentColor?: string;
  seo: {
    title: string;
    description: string;
    ogImage?: string;
    ogImageAlt?: string;
  };
  card: ProjectCard;
  hero: {
    titleLines: string[];
    tags: string[];
    fontSizeCss?: string;
  };
  brief: {
    mainLabel: string;
    leadHtml: string;
    paragraphsHtml: string[];
    sideLabel: string;
    sideHtml: string;
  };
  meta: { label: string; valueHtml: string }[];
  sections?: CaseBlock[];
  bodyHtml?: string;
  customCss?: string;
  customJs?: string;
}

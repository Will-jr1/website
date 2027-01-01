import siteFallback from '@/data/site.json';
import homeFallback from '@/data/home.json';
import aboutFallback from '@/data/about.json';
import casesFallback from '@/data/cases.json';
import { sanityClient, isSanityConfigured, resolveImageUrl } from './sanity';
import type { SiteSettings, HomeData, AboutData, CaseStudy, Lang } from './types';

const queryCache = new Map<string, Promise<unknown>>();

async function safeQuery<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!isSanityConfigured() || !sanityClient) return null;
  const cacheKey = `${query}::${JSON.stringify(params)}`;
  if (queryCache.has(cacheKey)) {
    return queryCache.get(cacheKey) as Promise<T | null>;
  }
  const req = sanityClient
    .fetch<T>(query, params)
    .catch((err: Error) => {
      console.warn('[Sanity] Query failed, using local fallback:', err.message);
      queryCache.delete(cacheKey);
      return null;
    });
  queryCache.set(cacheKey, req);
  return req;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const fallback = siteFallback as SiteSettings;
  const remote = await safeQuery<Partial<SiteSettings>>(`*[_type == "siteSettings"][0]`);
  if (!remote) return fallback;

  return {
    ...fallback,
    ...remote,
    location: { ...fallback.location, ...(remote.location || {}) },
    socialLinks: remote.socialLinks?.length ? remote.socialLinks : fallback.socialLinks,
    pt: {
      ...fallback.pt,
      ...(remote.pt || {}),
      nav: { ...fallback.pt.nav, ...(remote.pt?.nav || {}) },
      footer: { ...fallback.pt.footer, ...(remote.pt?.footer || {}) },
      lightbox: { ...fallback.pt.lightbox, ...(remote.pt?.lightbox || {}) },
      defaultSeo: { ...fallback.pt.defaultSeo, ...(remote.pt?.defaultSeo || {}) },
    },
    en: {
      ...fallback.en,
      ...(remote.en || {}),
      nav: { ...fallback.en.nav, ...(remote.en?.nav || {}) },
      footer: { ...fallback.en.footer, ...(remote.en?.footer || {}) },
      lightbox: { ...fallback.en.lightbox, ...(remote.en?.lightbox || {}) },
      defaultSeo: { ...fallback.en.defaultSeo, ...(remote.en?.defaultSeo || {}) },
    },
  };
}

export async function getCases(lang: Lang): Promise<CaseStudy[]> {
  const fallback = (casesFallback as CaseStudy[])
    .filter((c) => c.language === lang && c.published !== false)
    .sort((a, b) => a.order - b.order);

  const remote = await safeQuery<any[]>(
    `*[_type == "caseStudy" && language == $lang && published != false] | order(order asc)`,
    { lang }
  );

  if (!remote || remote.length === 0) return fallback;

  return remote.map((doc) => {
    const slug = typeof doc.slug === 'string' ? doc.slug : doc.slug?.current || '';
    const localMatch = fallback.find((f) => f.slug === slug);
    const cardImage = resolveImageUrl(doc.card?.image || doc.card?.imageUrl, localMatch?.card?.image || '');
    const ogImage = resolveImageUrl(doc.seo?.ogImage || doc.seo?.ogImageUrl, localMatch?.seo?.ogImage || cardImage);

    return {
      slug,
      language: lang,
      order: doc.order ?? localMatch?.order ?? 99,
      published: doc.published !== false,
      layoutType: doc.layoutType || localMatch?.layoutType || 'standard',
      accentColor: doc.accentColor || localMatch?.accentColor || '',
      seo: {
        title: doc.seo?.title || doc.title || localMatch?.seo?.title || slug,
        description: doc.seo?.description || localMatch?.seo?.description || '',
        ogImage,
        ogImageAlt: doc.seo?.ogImageAlt || localMatch?.seo?.ogImageAlt || doc.title || '',
      },
      card: {
        slug,
        year: doc.card?.year || localMatch?.card?.year || '',
        shortTitle: doc.card?.shortTitle || doc.title || localMatch?.card?.shortTitle || slug,
        company: doc.card?.company || localMatch?.card?.company || '',
        heroCompany: doc.card?.heroCompany || localMatch?.card?.heroCompany || '',
        heroTitle: doc.card?.heroTitle || doc.title || localMatch?.card?.heroTitle || slug,
        description: doc.card?.description || localMatch?.card?.description || '',
        image: cardImage,
        pills: doc.card?.pills?.length ? doc.card.pills : localMatch?.card?.pills || [],
        ctaLabel: doc.card?.ctaLabel || localMatch?.card?.ctaLabel || (lang === 'pt' ? 'Ver projeto' : 'View project'),
      },
      hero: {
        titleLines: doc.hero?.titleLines?.length ? doc.hero.titleLines : localMatch?.hero?.titleLines || [doc.title || slug],
        tags: doc.hero?.tags?.length ? doc.hero.tags : localMatch?.hero?.tags || [],
        fontSizeCss: doc.hero?.fontSizeCss || localMatch?.hero?.fontSizeCss || '',
      },
      brief: {
        mainLabel: doc.brief?.mainLabel || localMatch?.brief?.mainLabel || '',
        leadHtml: doc.brief?.leadHtml || localMatch?.brief?.leadHtml || '',
        paragraphsHtml: doc.brief?.paragraphsHtml?.length ? doc.brief.paragraphsHtml : localMatch?.brief?.paragraphsHtml || [],
        sideLabel: doc.brief?.sideLabel || localMatch?.brief?.sideLabel || '',
        sideHtml: doc.brief?.sideHtml || localMatch?.brief?.sideHtml || '',
      },
      meta: doc.meta?.length ? doc.meta : localMatch?.meta || [],
      sections: doc.sections || [],
      bodyHtml: doc.bodyHtml ?? localMatch?.bodyHtml ?? '',
      customCss: doc.customCss ?? localMatch?.customCss ?? '',
      customJs: doc.customJs ?? localMatch?.customJs ?? '',
    };
  });
}

export async function getCaseBySlug(slug: string, lang: Lang): Promise<CaseStudy | undefined> {
  const cases = await getCases(lang);
  return cases.find((c) => c.slug === slug);
}

export async function getHomeData(lang: Lang): Promise<HomeData> {
  const fallback = (homeFallback as Record<Lang, HomeData>)[lang];
  const [remote, cases] = await Promise.all([
    safeQuery<any>(`*[_type == "homePage" && language == $lang][0]`, { lang }),
    getCases(lang),
  ]);

  const syncedCards = cases.map((c) => c.card);

  if (!remote) {
    return {
      ...fallback,
      projects: {
        ...fallback.projects,
        cards: syncedCards.length ? syncedCards : fallback.projects.cards,
      },
    };
  }

  return {
    language: lang,
    seo: {
      title: remote.seo?.title || fallback.seo.title,
      description: remote.seo?.description || fallback.seo.description,
    },
    hero: {
      srTitle: remote.hero?.srTitle || fallback.hero.srTitle,
      taglineWords: remote.hero?.taglineWords?.length ? remote.hero.taglineWords : fallback.hero.taglineWords,
      aboutLetter: remote.hero?.aboutLetter || fallback.hero.aboutLetter,
      aboutText: remote.hero?.aboutText || fallback.hero.aboutText,
      scrollHint: remote.hero?.scrollHint || fallback.hero.scrollHint,
    },
    projects: {
      title: remote.projects?.title || fallback.projects.title,
      subtitle: remote.projects?.subtitle || fallback.projects.subtitle,
      cards: syncedCards.length ? syncedCards : fallback.projects.cards,
    },
    capabilities: {
      title: remote.capabilities?.title || fallback.capabilities.title,
      subtitle: remote.capabilities?.subtitle || fallback.capabilities.subtitle,
      items: remote.capabilities?.items?.length ? remote.capabilities.items : fallback.capabilities.items,
    },
    approach: {
      title: remote.approach?.title || fallback.approach.title,
      subtitle: remote.approach?.subtitle || fallback.approach.subtitle,
      leadStrong: remote.approach?.leadStrong || fallback.approach.leadStrong,
      leadMuted: remote.approach?.leadMuted || fallback.approach.leadMuted,
      items: remote.approach?.items?.length ? remote.approach.items : fallback.approach.items,
      footerNote: remote.approach?.footerNote || fallback.approach.footerNote,
      ctaLabel: remote.approach?.ctaLabel || fallback.approach.ctaLabel,
      ctaUrl: remote.approach?.ctaUrl || fallback.approach.ctaUrl,
    },
    stack: {
      title: remote.stack?.title || fallback.stack.title,
      subtitle: remote.stack?.subtitle || fallback.stack.subtitle,
      items: remote.stack?.items?.length ? remote.stack.items : fallback.stack.items,
    },
    timeline: {
      title: remote.timeline?.title || fallback.timeline.title,
      subtitle: remote.timeline?.subtitle || fallback.timeline.subtitle,
      rows: remote.timeline?.rows?.length ? remote.timeline.rows : fallback.timeline.rows,
      ctaLabel: remote.timeline?.ctaLabel || fallback.timeline.ctaLabel,
      ctaHref: remote.timeline?.ctaHref || fallback.timeline.ctaHref,
    },
  };
}

export async function getAboutData(lang: Lang): Promise<AboutData> {
  const fallback = (aboutFallback as Record<Lang, AboutData>)[lang];
  const remote = await safeQuery<any>(`*[_type == "aboutPage" && language == $lang][0]`, { lang });
  if (!remote) return fallback;

  return {
    language: lang,
    seo: {
      title: remote.seo?.title || fallback.seo.title,
      description: remote.seo?.description || fallback.seo.description,
    },
    hero: {
      titleLines: remote.hero?.titleLines?.length ? remote.hero.titleLines : fallback.hero.titleLines,
      leftTag: remote.hero?.leftTag || fallback.hero.leftTag,
      rightTag: remote.hero?.rightTag || fallback.hero.rightTag,
    },
    profile: {
      indexLabel: remote.profile?.indexLabel || fallback.profile.indexLabel,
      sectionLabel: remote.profile?.sectionLabel || fallback.profile.sectionLabel,
      lead: remote.profile?.lead || fallback.profile.lead,
      paragraphs: remote.profile?.paragraphs?.length ? remote.profile.paragraphs : fallback.profile.paragraphs,
    },
    trajectory: {
      indexLabel: remote.trajectory?.indexLabel || fallback.trajectory.indexLabel,
      sectionLabel: remote.trajectory?.sectionLabel || fallback.trajectory.sectionLabel,
      columns: remote.trajectory?.columns?.length ? remote.trajectory.columns : fallback.trajectory.columns,
    },
    portraitSkills: {
      indexLabel: remote.portraitSkills?.indexLabel || fallback.portraitSkills.indexLabel,
      sectionLabel: remote.portraitSkills?.sectionLabel || fallback.portraitSkills.sectionLabel,
      portraitSrc: resolveImageUrl(
        remote.portraitSkills?.portraitImage || remote.portraitSkills?.portraitSrc,
        fallback.portraitSkills.portraitSrc
      ),
      portraitAlt: remote.portraitSkills?.portraitAlt || fallback.portraitSkills.portraitAlt,
      portraitCaption: remote.portraitSkills?.portraitCaption || fallback.portraitSkills.portraitCaption,
      skills: remote.portraitSkills?.skills?.length ? remote.portraitSkills.skills : fallback.portraitSkills.skills,
      interestTitle: remote.portraitSkills?.interestTitle || fallback.portraitSkills.interestTitle,
      tags: remote.portraitSkills?.tags?.length ? remote.portraitSkills.tags : fallback.portraitSkills.tags,
    },
    tools: {
      title: remote.tools?.title || fallback.tools.title,
      subtitle: remote.tools?.subtitle || fallback.tools.subtitle,
      items: remote.tools?.items?.length ? remote.tools.items : fallback.tools.items,
    },
    calligraphy: {
      indexLabel: remote.calligraphy?.indexLabel || fallback.calligraphy.indexLabel,
      sectionLabel: remote.calligraphy?.sectionLabel || fallback.calligraphy.sectionLabel,
      lead: remote.calligraphy?.lead || fallback.calligraphy.lead,
      description: remote.calligraphy?.description || fallback.calligraphy.description,
      images: remote.calligraphy?.images?.length
        ? remote.calligraphy.images.map((img: any, i: number) => ({
            src: resolveImageUrl(img.image || img.src, fallback.calligraphy.images[i]?.src || ''),
            alt: img.alt || fallback.calligraphy.images[i]?.alt || '',
          }))
        : fallback.calligraphy.images,
    },
  };
}

#!/usr/bin/env node
/**
 * Importa todo o conteúdo atual do site (src/data/*.json) para o Sanity CMS.
 * Idempotente: usa IDs determinísticos (createOrReplace), então rodar novamente atualiza sem duplicar.
 *
 * Uso:
 *   1. Preencha .env com PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET e SANITY_API_WRITE_TOKEN
 *   2. Rode: npm run sanity:seed
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

// Carrega .env automaticamente (sem precisar de dependências extras)
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === 'your-project-id') {
  console.error('❌ Defina PUBLIC_SANITY_PROJECT_ID no arquivo .env antes de rodar o seed.');
  process.exit(1);
}
if (!token) {
  console.error('❌ Defina SANITY_API_WRITE_TOKEN (com permissão Editor) no arquivo .env.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
});

function withKeys(arr = []) {
  return arr.map((item, idx) => {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      const next = { _key: item._key || `k${idx}`, ...item };
      for (const [k, v] of Object.entries(next)) {
        if (Array.isArray(v)) next[k] = withKeys(v);
      }
      return next;
    }
    return item;
  });
}

const dataDir = path.resolve(process.cwd(), 'src/data');
const site = JSON.parse(fs.readFileSync(path.join(dataDir, 'site.json'), 'utf8'));
const home = JSON.parse(fs.readFileSync(path.join(dataDir, 'home.json'), 'utf8'));
const about = JSON.parse(fs.readFileSync(path.join(dataDir, 'about.json'), 'utf8'));
const cases = JSON.parse(fs.readFileSync(path.join(dataDir, 'cases.json'), 'utf8'));

const docs = [];

// 1. Site Settings
docs.push({
  _id: 'siteSettings',
  _type: 'siteSettings',
  ...site,
  socialLinks: withKeys(site.socialLinks),
});

// 2. Home Pages (PT & EN)
for (const lang of ['pt', 'en']) {
  const h = home[lang];
  docs.push({
    _id: `homePage-${lang}`,
    _type: 'homePage',
    language: lang,
    seo: h.seo,
    hero: {
      ...h.hero,
      taglineWords: withKeys(h.hero.taglineWords),
    },
    projects: {
      title: h.projects.title,
      subtitle: h.projects.subtitle,
    },
    capabilities: {
      ...h.capabilities,
      items: withKeys(h.capabilities.items),
    },
    approach: {
      ...h.approach,
      items: withKeys(h.approach.items),
    },
    stack: {
      ...h.stack,
      items: withKeys(h.stack.items),
    },
    timeline: {
      ...h.timeline,
      rows: withKeys(h.timeline.rows),
    },
  });
}

// 3. About Pages (PT & EN)
for (const lang of ['pt', 'en']) {
  const a = about[lang];
  docs.push({
    _id: `aboutPage-${lang}`,
    _type: 'aboutPage',
    language: lang,
    seo: a.seo,
    hero: a.hero,
    profile: a.profile,
    trajectory: {
      ...a.trajectory,
      columns: withKeys(a.trajectory.columns),
    },
    portraitSkills: a.portraitSkills,
    tools: {
      ...a.tools,
      items: withKeys(a.tools.items),
    },
    calligraphy: {
      ...a.calligraphy,
      images: withKeys(a.calligraphy.images),
    },
  });
}

// 4. Case Studies (14 docs: 7 PT + 7 EN)
for (const c of cases) {
  docs.push({
    _id: `caseStudy-${c.language}-${c.slug}`,
    _type: 'caseStudy',
    title: c.card?.heroTitle || c.seo?.title || c.slug,
    slug: { _type: 'slug', current: c.slug },
    language: c.language,
    order: c.order,
    published: c.published !== false,
    layoutType: c.layoutType || 'standard',
    accentColor: c.accentColor || '',
    seo: {
      title: c.seo?.title || '',
      description: c.seo?.description || '',
      ogImageUrl: c.seo?.ogImage || '',
      ogImageAlt: c.seo?.ogImageAlt || '',
    },
    card: {
      year: c.card?.year || '',
      shortTitle: c.card?.shortTitle || '',
      company: c.card?.company || '',
      heroCompany: c.card?.heroCompany || '',
      heroTitle: c.card?.heroTitle || '',
      description: c.card?.description || '',
      imageUrl: c.card?.image || '',
      pills: withKeys(c.card?.pills || []),
      ctaLabel: c.card?.ctaLabel || '',
    },
    hero: c.hero,
    brief: c.brief,
    meta: withKeys(c.meta || []),
    sections: withKeys(c.sections || []),
    bodyHtml: c.bodyHtml || '',
    customCss: c.customCss || '',
    customJs: c.customJs || '',
  });
}

console.log(`🚀 Enviando ${docs.length} documentos para Sanity (${projectId}/${dataset})...`);

const tx = client.transaction();
for (const doc of docs) {
  tx.createOrReplace(doc);
}
await tx.commit();

console.log(`✅ Pronto! ${docs.length} documentos importados no Sanity com sucesso.`);
console.log('   Agora abra o Studio com: npm run studio:dev');

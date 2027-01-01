import { defineField, defineType } from 'sanity';

const stackIconChoices = [
  { title: 'Figma', value: 'figma' },
  { title: 'Illustrator', value: 'illustrator' },
  { title: 'Photoshop', value: 'photoshop' },
  { title: 'Motion / After Effects', value: 'motion' },
  { title: 'FigJam', value: 'figjam' },
  { title: 'Claude Code / AI', value: 'claude' },
  { title: 'Terminal / Código', value: 'terminal' },
  { title: 'Figma Make', value: 'figma-make' },
];

export const homePage = defineType({
  name: 'homePage',
  title: 'Home',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero & Intro', default: true },
    { name: 'sections', title: 'Seções' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'language',
      title: 'Idioma',
      type: 'string',
      options: { list: [{ title: 'Português', value: 'pt' }, { title: 'English', value: 'en' }] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({ name: 'title', title: 'Meta Title', type: 'string' }),
        defineField({ name: 'description', title: 'Meta Description', type: 'text', rows: 3 }),
      ],
    }),
    defineField({
      name: 'hero',
      title: 'Hero & Apresentação',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'srTitle', title: 'H1 semântico (leitores de tela / SEO)', type: 'string' }),
        defineField({
          name: 'taglineWords',
          title: 'Palavras da tagline',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'text', title: 'Palavra', type: 'string' }),
                defineField({ name: 'bold', title: 'Negrito?', type: 'boolean', initialValue: false }),
              ],
            },
          ],
        }),
        defineField({ name: 'aboutLetter', title: 'Capitular decorativa (1 letra)', type: 'string' }),
        defineField({ name: 'aboutText', title: 'Restante do texto de abertura', type: 'text', rows: 4 }),
        defineField({ name: 'scrollHint', title: 'Texto do indicador de scroll', type: 'string' }),
      ],
    }),
    defineField({
      name: 'projects',
      title: 'Cabeçalho de Projetos (os cards vêm automaticamente dos Cases)',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'title', title: 'Título da seção', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo em itálico', type: 'string' }),
      ],
    }),
    defineField({
      name: 'capabilities',
      title: 'O que eu construo (Capabilities)',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'title', title: 'Título', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'num', title: 'Código (ex: 01 / CORE)', type: 'string' }),
                defineField({ name: 'tag', title: 'Tag', type: 'string' }),
                defineField({ name: 'titleHtml', title: 'Título (aceita <em>itálico</em>)', type: 'string' }),
                defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 3 }),
                defineField({ name: 'deliverables', title: 'Entregáveis (pills)', type: 'array', of: [{ type: 'string' }] }),
              ],
              preview: { select: { title: 'titleHtml', subtitle: 'num' } },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'approach',
      title: 'Como penso e trabalho',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'title', title: 'Título', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
        defineField({ name: 'leadStrong', title: 'Frase principal (branco)', type: 'string' }),
        defineField({ name: 'leadMuted', title: 'Complemento da frase (suave)', type: 'text', rows: 2 }),
        defineField({
          name: 'items',
          title: 'Pilares',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'num', title: 'Número (ex: 01)', type: 'string' }),
                defineField({ name: 'title', title: 'Título', type: 'string' }),
                defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 3 }),
              ],
              preview: { select: { title: 'title', subtitle: 'num' } },
            },
          ],
        }),
        defineField({ name: 'footerNote', title: 'Nota inferior', type: 'string' }),
        defineField({ name: 'ctaLabel', title: 'Texto do botão GitHub', type: 'string' }),
        defineField({ name: 'ctaUrl', title: 'URL do botão GitHub', type: 'url' }),
      ],
    }),
    defineField({
      name: 'stack',
      title: 'Stack & Ferramentas',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'title', title: 'Título', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Ferramentas',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'iconKey', title: 'Ícone', type: 'string', options: { list: stackIconChoices } }),
                defineField({ name: 'name', title: 'Nome', type: 'string' }),
                defineField({ name: 'role', title: 'Como uso', type: 'string' }),
              ],
              preview: { select: { title: 'name', subtitle: 'role' } },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'timeline',
      title: 'Bagagem & Escopo (Resumo da Trajetória)',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'title', title: 'Título', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
        defineField({
          name: 'rows',
          title: 'Linhas da trajetória',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'period', title: 'Período', type: 'string' }),
                defineField({ name: 'context', title: 'Empresa · Cargo', type: 'string' }),
                defineField({ name: 'scope', title: 'Escopo', type: 'text', rows: 2 }),
              ],
              preview: { select: { title: 'context', subtitle: 'period' } },
            },
          ],
        }),
        defineField({ name: 'ctaLabel', title: 'Texto do link para o Sobre', type: 'string' }),
        defineField({ name: 'ctaHref', title: 'Rota do link (ex: /sobre ou /en/about)', type: 'string' }),
      ],
    }),
  ],
  preview: {
    select: { lang: 'language', title: 'seo.title' },
    prepare: ({ lang, title }) => ({
      title: `Home (${(lang || '').toUpperCase()})`,
      subtitle: title,
    }),
  },
});

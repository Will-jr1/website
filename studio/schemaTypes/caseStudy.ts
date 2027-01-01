import { defineField, defineType } from 'sanity';

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card na Home', default: true },
    { name: 'hero', title: 'Hero & Ficha' },
    { name: 'content', title: 'Conteúdo (Blocos)' },
    { name: 'seo', title: 'SEO' },
    { name: 'advanced', title: 'Avançado (HTML/CSS/JS)' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Título interno',
      type: 'string',
      validation: (r) => r.required(),
      group: 'card',
    }),
    defineField({
      name: 'slug',
      title: 'Slug da URL (ex: 4bio)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
      group: 'card',
    }),
    defineField({
      name: 'language',
      title: 'Idioma',
      type: 'string',
      options: { list: [{ title: 'Português', value: 'pt' }, { title: 'English', value: 'en' }] },
      validation: (r) => r.required(),
      group: 'card',
    }),
    defineField({
      name: 'order',
      title: 'Ordem na Home',
      type: 'number',
      initialValue: 10,
      group: 'card',
    }),
    defineField({
      name: 'published',
      title: 'Publicado?',
      type: 'boolean',
      initialValue: true,
      group: 'card',
    }),
    defineField({
      name: 'accentColor',
      title: 'Cor de destaque opcional (hex, ex: #E3B04B)',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'layoutType',
      title: 'Tipo de layout',
      type: 'string',
      initialValue: 'standard',
      options: {
        list: [
          { title: 'Padrão (case.css — recomendado para novos cases)', value: 'standard' },
          { title: 'Customizado (layout 100% próprio via HTML/CSS)', value: 'custom' },
        ],
      },
      group: 'advanced',
    }),
    defineField({
      name: 'card',
      title: 'Preview no Accordion da Home',
      type: 'object',
      group: 'card',
      fields: [
        defineField({ name: 'year', title: 'Ano / Período', type: 'string' }),
        defineField({ name: 'shortTitle', title: 'Título curto (linha fechada)', type: 'string' }),
        defineField({ name: 'company', title: 'Empresa / Cliente', type: 'string' }),
        defineField({ name: 'heroCompany', title: 'Subtítulo empresa · ano', type: 'string' }),
        defineField({ name: 'heroTitle', title: 'Título grande (card aberto)', type: 'string' }),
        defineField({ name: 'description', title: 'Resumo do card', type: 'text', rows: 3 }),
        defineField({ name: 'image', title: 'Imagem de fundo (upload ou caminho)', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'imageUrl', title: 'Ou caminho local (ex: /imgs/solfacil.webp)', type: 'string' }),
        defineField({
          name: 'pills',
          title: 'Pills de impacto (3 destaques)',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'strong', title: 'Destaque (negrito)', type: 'string' }),
                defineField({ name: 'text', title: 'Complemento', type: 'string' }),
              ],
              preview: { select: { title: 'strong', subtitle: 'text' } },
            },
          ],
        }),
        defineField({ name: 'ctaLabel', title: 'Texto do botão (ex: Ver projeto)', type: 'string' }),
      ],
    }),
    defineField({
      name: 'hero',
      title: 'Hero da Página',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'titleLines', title: 'Linhas do título H1', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'tags', title: 'Tags / Pills do escopo', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'fontSizeCss', title: 'Tamanho custom (--hero-fs, opcional)', type: 'string' }),
      ],
    }),
    defineField({
      name: 'brief',
      title: 'Briefing & Contexto',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'mainLabel', title: 'Label principal', type: 'string' }),
        defineField({ name: 'leadHtml', title: 'Lead (aceita <strong>)', type: 'text', rows: 3 }),
        defineField({ name: 'paragraphsHtml', title: 'Parágrafos extras', type: 'array', of: [{ type: 'text', rows: 3 }] }),
        defineField({ name: 'sideLabel', title: 'Label da coluna lateral', type: 'string' }),
        defineField({ name: 'sideHtml', title: 'Conteúdo da coluna lateral', type: 'text', rows: 4 }),
      ],
    }),
    defineField({
      name: 'meta',
      title: 'Ficha Técnica (4 células)',
      type: 'array',
      group: 'hero',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Rótulo', type: 'string' }),
            defineField({ name: 'valueHtml', title: 'Valor (aceita <strong>)', type: 'string' }),
          ],
          preview: { select: { title: 'label', subtitle: 'valueHtml' } },
        },
      ],
    }),
    defineField({
      name: 'sections',
      title: 'Blocos do Case (Editor Visual)',
      description: 'Use estes blocos para criar novos cases ou adicionar seções sem escrever HTML.',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          name: 'splitSection',
          title: 'Seção Dividida (Texto + Mídia)',
          fields: [
            defineField({ name: 'indexLabel', title: 'Número (ex: 01)', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Subtítulo itálico', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string' }),
            defineField({ name: 'paragraphs', title: 'Parágrafos', type: 'array', of: [{ type: 'text', rows: 4 }] }),
            defineField({ name: 'calloutLabel', title: 'Destaque numérico — label', type: 'string' }),
            defineField({ name: 'calloutValue', title: 'Destaque numérico — valor', type: 'string' }),
            defineField({ name: 'reverse', title: 'Inverter colunas (mídia à esquerda)?', type: 'boolean', initialValue: false }),
            defineField({
              name: 'media',
              title: 'Imagens',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'image', title: 'Imagem', type: 'image', options: { hotspot: true } }),
                    defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
                    defineField({ name: 'tag', title: 'Tag (ex: FIG 01)', type: 'string' }),
                    defineField({ name: 'caption', title: 'Legenda', type: 'string' }),
                  ],
                },
              ],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'indexLabel' } },
        },
        {
          type: 'object',
          name: 'dualGrid',
          title: 'Grid 2 Colunas',
          fields: [
            defineField({
              name: 'cells',
              title: 'Colunas',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'indexLabel', title: 'Número', type: 'string' }),
                    defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
                    defineField({ name: 'title', title: 'Título', type: 'string' }),
                    defineField({ name: 'paragraphs', title: 'Parágrafos', type: 'array', of: [{ type: 'text', rows: 3 }] }),
                    defineField({ name: 'image', title: 'Imagem', type: 'image', options: { hotspot: true } }),
                    defineField({ name: 'imageAlt', title: 'Alt da imagem', type: 'string' }),
                    defineField({ name: 'caption', title: 'Legenda', type: 'string' }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: 'Grid 2 Colunas' }) },
        },
        {
          type: 'object',
          name: 'metricsSection',
          title: 'Impacto & Métricas',
          fields: [
            defineField({ name: 'indexLabel', title: 'Número', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string' }),
            defineField({ name: 'lead', title: 'Manchete de impacto', type: 'string' }),
            defineField({
              name: 'stats',
              title: 'Indicadores',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'tag', title: 'Tag', type: 'string' }),
                    defineField({ name: 'value', title: 'Métrica (ex: -50% Lead Time)', type: 'string' }),
                    defineField({ name: 'description', title: 'Descrição', type: 'text', rows: 2 }),
                  ],
                },
              ],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'lead' } },
        },
        {
          type: 'object',
          name: 'beforeAfterSection',
          title: 'Tabela Antes / Depois',
          fields: [
            defineField({ name: 'title', title: 'Título acessível', type: 'string' }),
            defineField({ name: 'colTopic', title: 'Coluna 1', type: 'string', initialValue: 'Frente' }),
            defineField({ name: 'colBefore', title: 'Coluna 2', type: 'string', initialValue: 'Antes' }),
            defineField({ name: 'colAfter', title: 'Coluna 3', type: 'string', initialValue: 'Depois' }),
            defineField({
              name: 'rows',
              title: 'Linhas',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'topic', title: 'Tópico', type: 'string' }),
                    defineField({ name: 'before', title: 'Antes', type: 'text', rows: 2 }),
                    defineField({ name: 'badge', title: 'Badge (opcional)', type: 'string' }),
                    defineField({ name: 'after', title: 'Depois', type: 'text', rows: 2 }),
                  ],
                },
              ],
            }),
          ],
          preview: { select: { title: 'title' } },
        },
        {
          type: 'object',
          name: 'decisionLogSection',
          title: 'Decisões & Trade-offs',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string' }),
            defineField({ name: 'lead', title: 'Resumo', type: 'text', rows: 2 }),
            defineField({
              name: 'items',
              title: 'Decisões',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'number', title: 'Número (ex: 01)', type: 'string' }),
                    defineField({ name: 'title', title: 'Decisão', type: 'string' }),
                    defineField({ name: 'description', title: 'Contexto', type: 'text', rows: 3 }),
                    defineField({ name: 'tradeoffLabel', title: 'Label do custo', type: 'string', initialValue: 'Trade-off' }),
                    defineField({ name: 'tradeoff', title: 'Custo / Trade-off', type: 'text', rows: 2 }),
                  ],
                },
              ],
            }),
          ],
          preview: { select: { title: 'title' } },
        },
        {
          type: 'object',
          name: 'gallerySection',
          title: 'Galeria de Imagens',
          fields: [
            defineField({
              name: 'images',
              title: 'Imagens',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({ name: 'image', title: 'Imagem', type: 'image', options: { hotspot: true } }),
                    defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
                    defineField({ name: 'caption', title: 'Legenda', type: 'string' }),
                  ],
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: 'Galeria de Imagens' }) },
        },
        {
          type: 'object',
          name: 'richTextSection',
          title: 'Bloco de Texto',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string' }),
            defineField({ name: 'paragraphs', title: 'Parágrafos', type: 'array', of: [{ type: 'text', rows: 4 }] }),
          ],
          preview: { select: { title: 'title' } },
        },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Compartilhamento',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({ name: 'title', title: 'Meta Title', type: 'string' }),
        defineField({ name: 'description', title: 'Meta Description', type: 'text', rows: 3 }),
        defineField({ name: 'ogImage', title: 'Imagem Open Graph', type: 'image' }),
        defineField({ name: 'ogImageUrl', title: 'Ou URL/caminho local da imagem OG', type: 'string' }),
        defineField({ name: 'ogImageAlt', title: 'Alt da imagem OG', type: 'string' }),
      ],
    }),
    defineField({
      name: 'bodyHtml',
      title: 'HTML customizado (cases migrados)',
      description: 'Opcional. Usado pelos cases interativos existentes com carrosséis e diagramas sob medida.',
      type: 'text',
      rows: 10,
      group: 'advanced',
    }),
    defineField({
      name: 'customCss',
      title: 'CSS específico do case (opcional)',
      type: 'text',
      rows: 6,
      group: 'advanced',
    }),
    defineField({
      name: 'customJs',
      title: 'JS específico do case (opcional)',
      type: 'text',
      rows: 6,
      group: 'advanced',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      lang: 'language',
      order: 'order',
      company: 'card.company',
      media: 'card.image',
    },
    prepare: ({ title, lang, order, company, media }) => ({
      title: `${order ? `#${order} · ` : ''}${title || 'Sem título'}`,
      subtitle: `${(lang || '').toUpperCase()}${company ? ` · ${company}` : ''}`,
      media,
    }),
  },
});

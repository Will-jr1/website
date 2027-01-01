import { defineField, defineType } from 'sanity';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Sobre / About',
  type: 'document',
  groups: [
    { name: 'profile', title: 'Hero & Perfil', default: true },
    { name: 'trajectory', title: 'Trajetória' },
    { name: 'skills', title: 'Foto, Skills & Tools' },
    { name: 'calligraphy', title: 'Caligrafia' },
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
      title: 'Hero',
      type: 'object',
      group: 'profile',
      fields: [
        defineField({ name: 'titleLines', title: 'Linhas do título H1', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'leftTag', title: 'Tag esquerda', type: 'string' }),
        defineField({ name: 'rightTag', title: 'Tag direita', type: 'string' }),
      ],
    }),
    defineField({
      name: 'profile',
      title: 'Perfil',
      type: 'object',
      group: 'profile',
      fields: [
        defineField({ name: 'indexLabel', title: 'Índice (ex: (1))', type: 'string' }),
        defineField({ name: 'sectionLabel', title: 'Rótulo da seção', type: 'string' }),
        defineField({ name: 'lead', title: 'Frase de destaque', type: 'string' }),
        defineField({ name: 'paragraphs', title: 'Parágrafos', type: 'array', of: [{ type: 'text', rows: 4 }] }),
      ],
    }),
    defineField({
      name: 'trajectory',
      title: 'Trajetória Profissional',
      type: 'object',
      group: 'trajectory',
      fields: [
        defineField({ name: 'indexLabel', title: 'Índice', type: 'string' }),
        defineField({ name: 'sectionLabel', title: 'Rótulo da seção', type: 'string' }),
        defineField({
          name: 'columns',
          title: 'Fases da Carreira (4 colunas)',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'step', title: 'Período (ex: 01 / 2011 — 2014)', type: 'string' }),
                defineField({ name: 'title', title: 'Título da fase', type: 'string' }),
                defineField({
                  name: 'jobs',
                  title: 'Experiências',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        defineField({ name: 'year', title: 'Ano', type: 'string' }),
                        defineField({ name: 'company', title: 'Empresa', type: 'string' }),
                        defineField({ name: 'role', title: 'Cargo', type: 'string' }),
                        defineField({ name: 'details', title: 'Detalhes (card expansível)', type: 'text', rows: 4 }),
                      ],
                      preview: { select: { title: 'company', subtitle: 'role' } },
                    },
                  ],
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'step' } },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'portraitSkills',
      title: 'Retrato & Especialidades',
      type: 'object',
      group: 'skills',
      fields: [
        defineField({ name: 'indexLabel', title: 'Índice', type: 'string' }),
        defineField({ name: 'sectionLabel', title: 'Rótulo da seção', type: 'string' }),
        defineField({ name: 'portraitImage', title: 'Foto de retrato (upload no Sanity)', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'portraitSrc', title: 'Ou caminho/URL da foto (fallback)', type: 'string' }),
        defineField({ name: 'portraitAlt', title: 'Texto alternativo da foto', type: 'string' }),
        defineField({ name: 'portraitCaption', title: 'Legenda da foto', type: 'string' }),
        defineField({ name: 'skills', title: 'Lista de especialidades', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'interestTitle', title: 'Título das áreas de interesse', type: 'string' }),
        defineField({ name: 'tags', title: 'Tags de interesse', type: 'array', of: [{ type: 'string' }] }),
      ],
    }),
    defineField({
      name: 'tools',
      title: 'Ferramentas',
      type: 'object',
      group: 'skills',
      fields: [
        defineField({ name: 'title', title: 'Título', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtítulo', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Lista de ferramentas',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'iconKey', title: 'Ícone', type: 'string' }),
                defineField({ name: 'name', title: 'Nome', type: 'string' }),
                defineField({ name: 'role', title: 'Descrição', type: 'string' }),
              ],
              preview: { select: { title: 'name', subtitle: 'role' } },
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'calligraphy',
      title: 'Caligrafia & Off-screen',
      type: 'object',
      group: 'calligraphy',
      fields: [
        defineField({ name: 'indexLabel', title: 'Índice', type: 'string' }),
        defineField({ name: 'sectionLabel', title: 'Rótulo da seção', type: 'string' }),
        defineField({ name: 'lead', title: 'Frase principal', type: 'string' }),
        defineField({ name: 'description', title: 'Texto descritivo', type: 'text', rows: 4 }),
        defineField({
          name: 'images',
          title: 'Galeria de Caligrafias',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'image', title: 'Imagem (upload)', type: 'image', options: { hotspot: true } }),
                defineField({ name: 'src', title: 'Ou caminho local (ex: /Caligrafias/...)', type: 'string' }),
                defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
              ],
              preview: { select: { title: 'alt', subtitle: 'src', media: 'image' } },
            },
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { lang: 'language', title: 'seo.title' },
    prepare: ({ lang, title }) => ({
      title: `Sobre / About (${(lang || '').toUpperCase()})`,
      subtitle: title,
    }),
  },
});

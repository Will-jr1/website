import { defineField, defineType } from 'sanity';

const localeStringsFields = [
  defineField({ name: 'langCode', title: 'Código HTML lang', type: 'string' }),
  defineField({ name: 'locale', title: 'Open Graph locale', type: 'string' }),
  defineField({ name: 'skipToContent', title: 'Texto skip-link (acessibilidade)', type: 'string' }),
  defineField({ name: 'preloaderLabel', title: 'Texto do preloader', type: 'string' }),
  defineField({
    name: 'nav',
    title: 'Navegação',
    type: 'object',
    fields: [
      defineField({ name: 'mainAriaLabel', title: 'ARIA label do menu', type: 'string' }),
      defineField({ name: 'socialAriaLabel', title: 'ARIA label redes sociais', type: 'string' }),
      defineField({ name: 'home', title: 'Label Home', type: 'string' }),
      defineField({ name: 'about', title: 'Label Sobre', type: 'string' }),
      defineField({ name: 'contact', title: 'Label Contato', type: 'string' }),
      defineField({ name: 'back', title: 'Label Voltar', type: 'string' }),
      defineField({ name: 'backToHome', title: 'ARIA label Voltar para Home', type: 'string' }),
    ],
  }),
  defineField({
    name: 'footer',
    title: 'Rodapé',
    type: 'object',
    fields: [
      defineField({ name: 'ctaLabel', title: 'Chamada CTA (ex: DÊ UM OI)', type: 'string' }),
      defineField({ name: 'revealPhrase', title: 'Frase gigante animada no rodapé', type: 'string' }),
    ],
  }),
  defineField({
    name: 'lightbox',
    title: 'Lightbox de imagens',
    type: 'object',
    fields: [
      defineField({ name: 'dialogLabel', title: 'ARIA label do modal', type: 'string' }),
      defineField({ name: 'closeLabel', title: 'ARIA label do botão fechar', type: 'string' }),
      defineField({ name: 'hint', title: 'Dica inferior (ESC)', type: 'string' }),
    ],
  }),
  defineField({
    name: 'defaultSeo',
    title: 'SEO padrão',
    type: 'object',
    fields: [
      defineField({ name: 'title', title: 'Título padrão', type: 'string' }),
      defineField({ name: 'description', title: 'Descrição padrão', type: 'text', rows: 3 }),
    ],
  }),
];

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configurações Globais',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', title: 'Nome / Marca', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'siteUrl', title: 'URL do site', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'email', title: 'E-mail de contato', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'whatsappUrl', title: 'Link do WhatsApp / Contato', type: 'url' }),
    defineField({
      name: 'location',
      title: 'Localização',
      type: 'object',
      fields: [
        defineField({ name: 'pt', title: 'Português', type: 'string' }),
        defineField({ name: 'en', title: 'English', type: 'string' }),
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Redes Sociais',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'id',
              title: 'Ícone',
              type: 'string',
              options: { list: ['dribbble', 'behance', 'github', 'linkedin'] },
            }),
            defineField({ name: 'label', title: 'Nome', type: 'string' }),
            defineField({ name: 'url', title: 'URL', type: 'url' }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),
    defineField({
      name: 'pt',
      title: 'Textos Globais (Português)',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: localeStringsFields,
    }),
    defineField({
      name: 'en',
      title: 'Global Copy (English)',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: localeStringsFields,
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Configurações Globais do Site' }),
  },
});

import type { StructureResolver } from 'sanity/structure';

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Conteúdo do Site')
    .items([
      S.listItem()
        .title('Configurações Globais')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Configurações Globais')
        ),
      S.divider(),
      S.listItem()
        .title('Home (PT)')
        .id('homePage-pt')
        .child(
          S.document()
            .schemaType('homePage')
            .documentId('homePage-pt')
            .title('Home — Português')
        ),
      S.listItem()
        .title('Home (EN)')
        .id('homePage-en')
        .child(
          S.document()
            .schemaType('homePage')
            .documentId('homePage-en')
            .title('Home — English')
        ),
      S.divider(),
      S.listItem()
        .title('Sobre (PT)')
        .id('aboutPage-pt')
        .child(
          S.document()
            .schemaType('aboutPage')
            .documentId('aboutPage-pt')
            .title('Sobre — Português')
        ),
      S.listItem()
        .title('About (EN)')
        .id('aboutPage-en')
        .child(
          S.document()
            .schemaType('aboutPage')
            .documentId('aboutPage-en')
            .title('About — English')
        ),
      S.divider(),
      S.listItem()
        .title('Cases — Português')
        .child(
          S.documentList()
            .title('Cases — Português')
            .filter('_type == "caseStudy" && language == "pt"')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.listItem()
        .title('Cases — English')
        .child(
          S.documentList()
            .title('Cases — English')
            .filter('_type == "caseStudy" && language == "en"')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
    ]);

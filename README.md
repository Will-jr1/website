# Will Jr. — Brand · Systems · Ops

Portfólio bilíngue (**PT-BR / EN**) construído com **Astro** (HTML estático semântico, SEO completo e performance máxima) + **Sanity CMS** para edição de textos, imagens, trajetória e cases sem mexer em código.

## Destaques técnicos

- **Semântica HTML5 & Acessibilidade**: landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dl>`, `<footer>`), skip link para teclado, hierarquia correta de headings (`h1`–`h3`), `aria-expanded` / `aria-current`, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `Article`) e `hreflang` PT/EN.
- **SEO & URLs limpas**: sitemap automático (`sitemap-index.xml`), `robots.txt`, Open Graph/Twitter Cards e redirecionamentos 301 das URLs antigas `.html` (compatíveis com Vercel e Cloudflare Pages).
- **Fallback local automático**: o site já roda e faz build completo usando `src/data/*.json` mesmo antes de conectar o Sanity. Assim que `PUBLIC_SANITY_PROJECT_ID` estiver no `.env`, o Astro passa a buscar os dados direto do Sanity no build.
- **Sanity Studio pronto (`/studio`)**: painel organizado por idioma com editor visual em blocos para criar novos cases sem escrever HTML — novos cases publicados no Sanity aparecem automaticamente na Home e ganham rota própria (`/[slug]` e `/en/[slug]`).

---

## Estrutura do projeto

```text
├── public/                 # Ativos estáticos (imagens, vídeos, cursores, case.css/js, _redirects)
├── scripts/
│   └── seed-sanity.mjs     # Importa todo o conteúdo atual do site para o Sanity em 1 comando
├── src/
│   ├── components/         # Nav, Footer, Lightbox, Preloader, StackSection, CaseBlocks, Views
│   ├── data/               # Fallback local estruturado (site, home, about, cases em PT e EN)
│   ├── layouts/            # BaseLayout.astro (SEO, Open Graph, hreflang, JSON-LD)
│   ├── lib/                # Cliente Sanity + loader com fallback automático
│   ├── pages/              # Rotas PT (/, /sobre, /[slug]) e EN (/en/, /en/about, /en/[slug])
│   └── styles/             # CSS modular (global, home, about)
└── studio/                 # Sanity Studio v3 com schemas e estrutura de menu personalizada
```

---

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:4321` (PT) e `http://localhost:4321/en/` (EN).

---

## Como ativar a edição pelo Sanity (3 passos)

### Passo 1 — Criar o projeto no Sanity (grátis)
1. Acesse [sanity.io/manage](https://www.sanity.io/manage) e clique em **Create project** (dataset `production`).
2. Copie o **Project ID** gerado.
3. Em **API → Tokens**, crie um token com permissão **Editor** (só será usado no Passo 2 para importar o conteúdo atual).
4. Em **API → CORS Origins**, adicione `http://localhost:3333` e o domínio do seu site (`https://willjr.com`) marcando *Allow credentials*.

### Passo 2 — Configurar o `.env` e importar o conteúdo atual
```bash
cp .env.example .env
cp studio/.env.example studio/.env
```
Preencha `PUBLIC_SANITY_PROJECT_ID` e `SANITY_API_WRITE_TOKEN` no `.env` (e `SANITY_STUDIO_PROJECT_ID` em `studio/.env`).

Depois importe todas as 19 páginas/documentos atuais de uma só vez:
```bash
npm run sanity:seed
```

### Passo 3 — Abrir e publicar o Sanity Studio
```bash
cd studio && npm install && cd ..
npm run studio:dev
```
O editor abrirá em `http://localhost:3333`. Quando quiser hospedar o painel online gratuitamente no Sanity (para editar de qualquer lugar, até pelo celular):
```bash
npm run studio:deploy
```

---

## Subir no GitHub e fazer deploy

```bash
git add .
git commit -m "feat: portfolio semantico em Astro + Sanity CMS"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main
```

### Deploy recomendado (Vercel ou Cloudflare Pages)
1. Conecte o repositório na **Vercel** ou **Cloudflare Pages**.
2. Build command: `npm run build` · Output directory: `dist`.
3. Adicione as variáveis de ambiente `PUBLIC_SANITY_PROJECT_ID` e `PUBLIC_SANITY_DATASET=production`.
4. *(Opcional — publicação automática)*: crie um **Deploy Hook** na Vercel/Cloudflare e cole a URL em **Sanity → API → Webhooks**. Assim, toda vez que você clicar em **Publish** no Sanity Studio, o site atualiza sozinho em ~30 segundos.

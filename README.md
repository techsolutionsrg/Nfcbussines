# NFC Bussines — site e catálogo digital

Site institucional e catálogo da **NFC Bussines**: placas NFC personalizadas (Google, WhatsApp, Instagram, PIX e Wi-Fi), kits oficiais com preço fechado, itens personalizados sob consulta e fechamento de pedidos **exclusivamente pelo WhatsApp** — sem gateway de pagamento e sem checkout no site.

## Stack

- **React 19** + **TypeScript** (modo estrito) + **Vite**
- **React Router** com `BrowserRouter` (rotas SPA + fallback `404.html` para GitHub Pages)
- **CSS Modules** por componente + tokens globais em CSS Variables
- Fontes self-hosted (`@fontsource-variable/sora` e `@fontsource-variable/manrope`)
- Ícones `lucide-react` e `react-icons`
- SEO com `title`/`description`/Open Graph dinâmicos por rota, JSON-LD (`Organization`, `Product`, `BreadcrumbList`, `FAQPage`) e HTML semântico

## Como rodar

Requisitos: **Node.js 22+** (veja `.nvmrc`) e npm.

```bash
npm install        # instala as dependências
npm run dev        # ambiente de desenvolvimento (http://localhost:5173/)
npm run build      # checagem de tipos + build de produção em dist/
npm run preview    # serve o build (http://localhost:4173/)
npm run typecheck  # apenas a checagem de tipos (tsc --noEmit)
```

> O site é publicado no domínio próprio **`https://www.nfcbussines.com.br/`** (GitHub Pages do repositório `techsolutionsrg/Nfcbussines`, com `public/CNAME`). Por isso `vite.config.ts` usa `base: '/'`. O build também gera `dist/404.html` (fallback SPA) e `dist/sitemap.xml` (gerado a partir de `PRODUCTS`).

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Home (hero, vídeo, carrossel 3D, parceiros, recursos, produtos, personalizados, combos, display, avaliações Google, micro-informações, casos de uso, FAQ e CTA final) |
| `/produtos` | Catálogo com busca, filtros por categoria, ordenação e **montador de kits** (`#montar-kit`) |
| `/produto/:slug` | Detalhe do produto (galeria, variantes, quantidade, observação, adicionar à sacola, especificações e relacionados) |
| `/para-empresas` | Soluções para empresas, processo e formulário de proposta que abre o WhatsApp |
| `/login` | Área de login/cadastro **demonstrativa** (100% no navegador) |
| `*` | Página 404 amigável |

## Estrutura de pastas

```
.
├─ .github/workflows/deploy.yml   # build + deploy automático no GitHub Pages
├─ img/                           # imagens locais do catálogo (manifesto tipado)
├─ public/                        # favicon, og-cover.jpg, site.webmanifest, .nojekyll
├─ src/
│  ├─ components/
│  │  ├─ cart/                    # CartDrawer (sacola lateral)
│  │  ├─ catalog/                 # ProductCard, ComboSelector (montador de kits)
│  │  ├─ home/                    # seções da home (hero, vídeo, carrossel, combos, FAQ...)
│  │  ├─ layout/                  # Header, Footer, FloatingWhatsApp, Seo
│  │  └─ ui/                      # SmartImage, Reveal, SectionHeading, Logo, BrandIcon...
│  ├─ config/site.ts              # WhatsApp, vídeo, links sociais, crédito
│  ├─ context/CartContext.tsx     # carrinho (Context + localStorage)
│  ├─ data/                       # catálogo, manifesto de imagens, features, FAQ, conteúdo
│  ├─ hooks/                      # useFocusTrap, useLockBodyScroll, useParallax, usePrefersReducedMotion
│  ├─ lib/                        # formatadores, texto e geração de links/mensagens do WhatsApp
│  ├─ pages/                      # Home, Produtos, Detalhe, Empresas, Login, 404
│  ├─ styles/global.css           # tokens, reset, utilitários e classes globais
│  ├─ App.tsx                     # rotas, layout e ScrollManager
│  └─ main.tsx                    # entrada (fontes, CartProvider, BrowserRouter)
├─ index.html
└─ vite.config.ts                 # base, plugin SPA (404.html)
```

## Estilos: CSS Modules + tokens

- **Tokens globais** em `src/styles/global.css` (`:root`): cores, tipografia, espaçamento, raios, sombras, durações e curvas de animação. Paleta: fundo `#1c232e`, acento/CTAs `#ff6a00`, superfícies em ardósia/grafite, texto branco suave e cinzas com contraste AA.
- **CSS Modules** (`*.module.css`) por componente: escopo local, sem colisão de classes e sem dependências extras de CSS-in-JS.
- Utilitários globais pontuais: `.container`, `.btn`, `.eyebrow`, `.textAccent`, `.sr-only` e `.section` (em `global.css`).
- **Mobile-first** (360px+ sem overflow horizontal) com breakpoints em `min-width`.
- **Movimento**: animações de entrada por viewport (`Reveal` com `IntersectionObserver`), parallax leve no hero, carrossel 3D, marquee de marcas parceiras (pausa em hover/focus e botão de pausa) e carrossel automático de micro-informações. Tudo respeita `prefers-reduced-motion`.

## Imagens (`img/`)

O Vite processa as imagens via `import.meta.glob` e um **manifesto tipado** em `src/data/imageManifest.ts`. Se um arquivo faltar, o `SmartImage` exibe um fallback SVG seguro — o layout não quebra.

Checklist de arquivos esperados em `img/`:

- [x] `logo_nfcbussines.jpg` — logotipo (header/rodapé)
- [x] `placas_combo_whats_insta_pix_google.jpg` — combo das placas (cards de kit e personalizados)
- [x] `placa_google.jpg` — Placa Google (e variantes azul/preto)
- [x] `placa_whatsapp.jpg` — Placa WhatsApp
- [x] `placa_instagram.jpg` — Placa Instagram
- [x] `placa_pix.jpg` — Placa PIX
- [x] `placa_wifi.jpg` — Placa Wi-Fi

> Observação: `img/placa_google` e `img/placas_combo_whats_insta_pix_google` (sem extensão) são os arquivos originais recebidos; o manifesto usa as cópias `.jpg`. Você pode manter os dois ou remover os originais sem extensão — o site só referencia os `.jpg`.
>
> Todas as imagens são renderizadas com `loading="lazy"` (exceto o logotipo e a imagem principal do hero, com carregamento prioritário), `alt` descritivo e dimensões definidas para evitar deslocamento de layout.

Imagens de marca fora de `img/`: `public/og-cover.jpg` (1200×630), `public/favicon.svg` e `public/site.webmanifest`.

## Catálogo e preços oficiais

Catálogo em `src/data/products.ts` (43 itens):

| Item | Preço | Combinações |
| --- | --- | --- |
| Kit 2 placas | R$ 59,90 | 10 |
| Kit 3 placas | R$ 79,90 | 20 |
| Kit 4 placas | R$ 109,90 | 5 |
| Kit 5 placas (Completo) | R$ 129,90 | 1 |
| Placas avulsas (5 modelos) | **Sob consulta** | — |
| Personalizados (display de resina e cartão NFC) | **Sob consulta** | — |

- Especificação técnica padrão dos kits: *Cartão NFC 10x10 cm, acrílico premium reforçado, tecnologia NFC integrada sem toque e sem contato, aproximação de até 5 cm.*
- O **montador de kits** (`ComboSelector`, em `/produtos#montar-kit` e na seção de combos da home) resolve qualquer combinação exata pelo tamanho do kit e pelas placas escolhidas. Os slugs dos kits seguem `buildKitSlug` (ex.: `kit-3-google-azul-google-preto-whatsapp`).
- Itens **sob consulta** entram na sacola como orçamento (`price: null`), não somam no subtotal e geram um aviso de que serão orçados pela equipe.

## Carrinho e fechamento pelo WhatsApp

- Estado do carrinho em **React Context** (`src/context/CartContext.tsx`) com persistência em `localStorage` (chave `nfc-bussines-cart-v1`). Ao recarregar, os itens são reidratados com nome/preço atuais do catálogo.
- Ações: adicionar (do card, do detalhe ou do montador), alterar quantidade, remover item, limpar sacola com confirmação, subtotal e observação por item/pedido.
- **Sem gateway de pagamento.** O botão **“Finalizar pedido no WhatsApp”** abre `https://wa.me/5551995913358?text=...` com a mensagem pré-preenchida contendo itens, quantidades, modelos/cores (variantes), personalizações/observações e subtotal. Itens sob consulta entram com “Valor unitário: Sob consulta”.
- Botão flutuante **“Fale Conosco”** fixo no canto inferior direito em todas as páginas.

### Roteiro de teste — carrinho → WhatsApp

1. Rode `npm run build && npm run preview` e abra `http://localhost:4173/` (ou `http://localhost:5173/` com `npm run dev`).
2. Vá em **Produtos**, desça até **Monte seu kit**, escolha por exemplo **Kit 2** e marque **Google + WhatsApp**; confira o resultado “Kit 2 placas — Google + WhatsApp · R$ 59,90” e clique em **Adicionar à sacola**.
3. Na sacola lateral, aumente a quantidade para **2** e digite uma observação no campo de observação do item (ex.: “Enviar placa Google na cor preta”). O subtotal deve ir para **R$ 119,80**.
4. Abra `/produto/placa-google` (item **Sob consulta**), escolha a cor **Preto** e clique em **Adicionar orçamento à sacola**. A sacola passa a mostrar 2 linhas, o aviso “1 item sob consulta será orçado…” e o subtotal continua **R$ 119,80** (o item sob consulta não soma).
5. Digite uma observação geral do pedido (opcional) e confira o link **“Finalizar pedido no WhatsApp”**: ele deve apontar para `https://wa.me/5551995913358?text=...` com itens, quantidades, variante, observação e subtotal codificados na mensagem.
6. Recarregue a página e reabra a sacola: itens, quantidades, observações e subtotal devem persistir.
7. Clique no botão: o WhatsApp abre com a mensagem pronta para envio. (Nada é enviado sem o clique final do usuário.)

## Login demonstrativo

`/login` é uma **simulação 100% no navegador** para fins de interface:

- Contas e sessão ficam em `localStorage`/`sessionStorage` (`nfc-bussines-users-v1`, `nfc-bussines-session-v1`).
- A senha é guardada como um digest FNV demonstrativo (não é segurança real; **não use senha real**).
- Login: qualquer e-mail válido + senha com 6+ caracteres entra. Cadastro: nome, e-mail válido, senha com letra + número, indicador de força e confirmação.
- “Esqueci minha senha” abre o WhatsApp da empresa.

## SEO

- `index.html` com metatags padrão, Open Graph/Twitter e JSON-LD `Organization`, `WebSite` e `OnlineStore`.
- Componente `Seo` atualiza `title`, `description`, `canonical` e OG por rota. JSON-LD por página: `FAQPage` e `WebSite` (home), `CollectionPage` + `ItemList` (produtos), `Product` + `Offer` + `BreadcrumbList` (detalhe do produto) e `Service` (empresas).
- Palavras-chave foco: `placa google`, `placa whatsapp`, `placa instagram`, `placa PIX`, `Tecnologia NFC`.
- `public/robots.txt` (estático, aponta para o sitemap) e `sitemap.xml` (gerado no build com páginas principais + todos os produtos).

## Deploy no GitHub Pages

Arquivos já configurados:

- `vite.config.ts`: `base: '/'`, plugin `pagesOutputs` que copia `dist/index.html` para `dist/404.html` (o GitHub Pages não reescreve rotas SPA; o `404.html` carrega a aplicação e o `BrowserRouter` resolve o caminho) e gera `dist/sitemap.xml` com as páginas principais e todos os produtos do catálogo.
- `public/CNAME`: mantém o domínio próprio `www.nfcbussines.com.br` no artefato publicado.
- `public/.nojekyll`, `public/robots.txt`, `public/favicon.svg`, `public/og-cover.jpg` e `public/site.webmanifest`.
- `.github/workflows/deploy.yml`: em cada `push` na branch `main` (ou execução manual), instala dependências, roda `npm run build` e publica `dist/` no Pages.

Configuração no GitHub (uma vez):

1. Em **Settings → Pages → Build and deployment**, escolha **Source: GitHub Actions**.
2. Em **Settings → Pages → Custom domain**, mantenha `www.nfcbussines.com.br` (o `public/CNAME` preserva o domínio a cada deploy).
3. Faça `push` na `main` (ou rode o workflow **Deploy no GitHub Pages** manualmente em **Actions**).
4. O site fica em `https://www.nfcbussines.com.br/`.

> Se o domínio mudar, ajuste `public/CNAME`, `SITE_URL` em `src/config/site.ts`, as URLs em `index.html` e `public/robots.txt`.

## Configuração central

`src/config/site.ts` concentra:

- `WHATSAPP_NUMBER = '5551995913358'` e `WHATSAPP_DISPLAY = '(51) 9591-3358'` (DDI 55 + DDD 51 + número)
- `VIDEO_SHORT` — YouTube Shorts `xnipqJf5xL4` (embed via `youtube-nocookie.com`, poster/fallback local e link externo)
- `SOCIAL_LINKS` — Instagram oficial (`@orbynfcbusiness`)
- `DESIGN_CREDIT = 'Design criado por Alisson X'` (exibido no rodapé)

## Pendências antes de publicar

- Revisar textos institucionais que mencionem prazos ou condições específicas.
- Conferir no GitHub Pages se o domínio `www.nfcbussines.com.br` está com HTTPS ativo e o DNS apontando para o Pages.

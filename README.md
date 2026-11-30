# Portfólio — Caio Marinho

Site estático em [Astro](https://astro.build), em inglês (`/`) e português (`/pt/`).

## Comandos

| Comando           | Ação                                       |
| :---------------- | :----------------------------------------- |
| `npm install`     | Instala as dependências                    |
| `npm run dev`     | Servidor local em `localhost:4321`         |
| `npm run build`   | Gera o site em `./dist/`                   |
| `npm run preview` | Abre o build local antes de publicar       |

Node 22.23.4 ou mais novo (`.node-version` aponta para o 24).

## Estrutura

- `src/pages/[...lang]/` — rotas (home, about, cases). Uma única página gera EN e PT.
- `src/i18n/` — textos: `index.ts` (compartilhados), `about.ts`, `praieros.ts` (um arquivo por case).
- `src/styles/tokens.css` — espelho das variáveis do Figma (mantenha os dois iguais).
- `src/components/`, `src/layouts/` — header, hero, footer, transição de página, layout de case.
- `public/` — imagens dos cases, ícones, fontes, `robots.txt` e `_headers` (cache do Cloudflare).

## Publicar no Cloudflare (Workers)

No painel, crie um Worker chamado `caiomarinho-portfolio` conectado a este repositório (a configuração está em `wrangler.jsonc`).

- Branch de produção: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- A versão do Node vem do `.node-version`

## Pendências antes de publicar

- Links do app Praieros (`liveUrl` em `src/pages/[...lang]/projects/praieros.astro`).
- Definir `site` no `astro.config.mjs` com o domínio final (ativa `hreflang` e URLs absolutas).

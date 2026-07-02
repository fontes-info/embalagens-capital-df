# Capital Embalagens — Site institucional

Landing page da **Capital Atacadista de Embalagens**, atacadista de embalagens que atende Brasília-DF e entorno há mais de 20 anos.

> Os dados abaixo foram extraídos das referências em [`./prints/`](./prints/) (logo da marca e perfil do Instagram).

## A empresa

| | |
|---|---|
| **Nome** | Capital Atacadista de Embalagens |
| **Segmento** | Atacado de embalagens, descartáveis e papéis |
| **Atuação** | Brasília-DF e entorno, há mais de 20 anos |
| **Endereço** | ADE Conjunto 1, Lote 4 — Brasília-DF, CEP 72314-701 |
| **Telefones** | (61) 3041-2626 · (61) 3358-2626 · (61) 3032-6262 |
| **Instagram** | [@capitalembalagens_](https://www.instagram.com/capitalembalagens_) |

**Identidade visual**: logo em verde e amarelo com a silhueta da Catedral de Brasília sobre um círculo amarelo; "CAPITAL" em verde itálico e "ATACADISTA DE EMBALAGENS" em preto. A logo está em [`public/logo-capital-embalagens.jpeg`](./public/logo-capital-embalagens.jpeg) e os tokens de cor da marca em [`app/globals.css`](./app/globals.css) (`--color-brand`, `--color-accent`).

## O site

Landing page única (mock) em `app/page.tsx` com as seções: telefones, cabeçalho, hero, produtos, diferenciais, contato e rodapé. Os textos de produtos e diferenciais são conteúdo ilustrativo baseado no perfil do Instagram — ajustar com a empresa antes de publicar.

## Stack

- [Next.js 16 (App Router)](https://nextjs.org) + React 19 + TypeScript
- Tailwind CSS v4 (tema via `@theme` em `app/globals.css`, sem `tailwind.config.*`)

## Desenvolvimento

```bash
npm run dev    # servidor de desenvolvimento em http://localhost:3000
npm run build  # build de produção
npm start      # serve o build de produção
npm run lint   # ESLint
```

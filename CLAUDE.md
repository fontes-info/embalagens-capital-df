# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## O projeto

Site institucional da **Capital Embalagens** (Capital Atacadista de Embalagens), atacadista de embalagens que atende Brasília-DF e entorno há mais de 20 anos. As referências visuais da marca estão em `./prints/` (logo e perfil do Instagram) — consulte-as antes de trabalhar em UI.

### Identidade e dados da empresa (fonte: `./prints/`)

- **Marca**: logo verde e amarelo com a silhueta da Catedral de Brasília sobre um círculo amarelo; "CAPITAL" em verde itálico, "ATACADISTA DE EMBALAGENS" em preto. Paleta: verde, amarelo, preto sobre fundo claro.
- **Slogan/posicionamento**: "Há mais de 20 anos no mercado atendendo Brasília e entorno".
- **Telefones**: (61) 3041-2626, (61) 3358-2626, (61) 3032-6262.
- **Endereço**: ADE Conjunto 1, Lote 4, Brasília-DF, CEP 72314-701.
- **Instagram**: @capitalembalagens_
- **Produtos**: embalagens em geral (guardanapos/papéis, potes plásticos, descartáveis).

O conteúdo do site deve ser em **português do Brasil** (`lang="pt-BR"` no layout).

## Comandos

- `npm run dev` — servidor de desenvolvimento (http://localhost:3000)
- `npm run build` — build de produção
- `npm start` — serve o build de produção
- `npm run lint` — ESLint (flat config em `eslint.config.mjs`)

Não há testes configurados.

## Stack e arquitetura

- **Next.js 16.2.10 (App Router)** + React 19 + TypeScript. ATENÇÃO: esta versão do Next.js tem breaking changes em relação ao seu conhecimento de treino — leia a documentação em `node_modules/next/dist/docs/` antes de escrever código.
- **Tailwind CSS v4** via `@tailwindcss/postcss`: não existe `tailwind.config.*`; a configuração de tema é feita em CSS com `@theme` em `app/globals.css` (tokens como `--color-background` mapeados a partir de variáveis em `:root`). Dark mode via `prefers-color-scheme`.
- Todo o código da aplicação vive em `app/` (`layout.tsx` com fontes Geist via `next/font/google`, `page.tsx`, `globals.css`). Alias de import: `@/*` aponta para a raiz do repositório (`tsconfig.json`).
- Assets estáticos em `public/` (ainda contém apenas os SVGs padrão do create-next-app; substituir pela identidade da Capital Embalagens conforme o site for construído).

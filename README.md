# Markdown Notes PWA – Frontend (Next + IndexedDB)

## Visão Geral
Editor de Markdown local‑first com salvamento em IndexedDB e exportação/importação de `.md`.

## Funcionalidades
- Edição e preview Markdown
- Salvamento automático (IndexedDB)
- Importar/Exportar arquivos `.md`

## Tecnologias Utilizadas
- Next.js 14
- marked
- idb‑keyval

## Pré-requisitos
Node.js 18+ e pnpm

## Como Executar
Clone o repositório:
```bash
git clone https://github.com/seu-usuario/markdown-notes-pwa.git
cd markdown-notes-pwa
```

Instale as dependências:
```bash
pnpm install
```

Execute em modo de desenvolvimento:
```bash
pnpm dev
```

Acesse no navegador:
```text
http://localhost:5180
```

## Scripts Disponíveis
- `pnpm dev` – Inicia Next
- `pnpm build` / `pnpm start`

## Estrutura do Projeto
```
app/
  page.tsx
next.config.mjs
package.json
tsconfig.json
```

## Habilidades Demonstradas
Aplicações local‑first, PWA‑ready, UX de edição de conteúdo.

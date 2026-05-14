# Ilha 3D Studio

Landing page do **Ilha 3D Studio** (impressão 3D, protótipos e peças personalizadas). Projeto em **React + TypeScript** com **Vite** e estilização via **Tailwind CSS**.

---

## Funcionalidades

- Página única com seções:
  - **Hero** (mensagem principal e chamadas para ação)
  - **Portfólio** (cards com categoria e imagem)
  - **Serviços** (cards informativos)
  - **CTA** (WhatsApp e Instagram)
  - **Footer**
- Layout responsivo com utilitários do Tailwind.
- Conteúdo exibido a partir de arrays no `src/App.tsx`.

---

## Stack / Tecnologias

- **Vite** (build e dev server)
- **React**
- **TypeScript**
- **Tailwind CSS** (`@tailwindcss/vite`)

---

## Como rodar o projeto

### Requisitos

- Node.js (versão compatível com Vite/TypeScript do projeto)
- npm

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse normalmente em: `http://localhost:5173/`.

### Build (produção)

```bash
npm run build
```

### Preview da build

```bash
npm run preview
```

---

## Scripts disponíveis

- `dev` — inicia o servidor de desenvolvimento
- `build` — roda `tsc -b` e depois `vite build`
- `lint` — executa ESLint
- `preview` — preview da build gerada

---

## Estrutura do projeto

- `index.html` — ponto de entrada do Vite
- `src/main.tsx` — renderiza o React e carrega `index.css`
- `src/App.tsx` — componente principal (landing page)
- `src/index.css` — base de estilos (Tailwind + ajustes globais)
- `vite.config.ts` — configura plugins (React e Tailwind)
- `public/` — assets estáticos (ex.: ícones)

---

## Personalização rápida

### Portfólio (cards)

Os cards do portfólio estão definidos em `src/App.tsx` na variável `products`.

Cada item possui:
- `title`
- `category`
- `image` (URL)

> Observação: as imagens atualmente usam URLs externas (Unsplash). Para usar imagens locais, basta trocar o `image` por imports/paths dentro de `src/assets/`.

### Textos e seções

- Hero, serviços, CTA e footer também estão no `src/App.tsx`.

---

## Licença

Projeto sem licença específica definida no repositório.


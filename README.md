# Portfólio — Gustavo Henrique

Meu portfólio profissional: quem sou, o que faço em infraestrutura de TI, os projetos que desenvolvi e meus repositórios públicos do GitHub (atualizados automaticamente).

**Site:** https://portfolio-flax-rho-zp9eogrpht.vercel.app/
**Cópia no GitHub Pages:** https://guhnsilva.github.io/portfolio/

## Tecnologias

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS v4
- Fundo com nebulosa e parallax feito à mão (camadas movidas por rolagem e mouse, respeitando `prefers-reduced-motion`)
- API pública do GitHub para listar os repositórios

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Como é publicado

- **Vercel:** deploy automático a cada push na `main`. A lista de repositórios se renova a cada hora.
- **GitHub Pages:** o workflow `.github/workflows/pages.yml` gera uma versão estática (`GITHUB_PAGES=true`) a cada push e uma vez por dia.

## Onde editar o conteúdo

Os textos (nome, cargo, resumo, habilidades, infraestrutura e projetos em destaque) ficam no topo de `app/page.tsx`. O usuário do GitHub usado para listar repositórios fica em `app/lib/github.ts`.

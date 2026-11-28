# 🌐 Portfolio · Adam Gabriel

Portfólio pessoal com projetos, currículo, certificados e uma biblioteca de componentes (`/lab`).

## ✨ Seções e rotas

| Rota | Conteúdo |
|---|---|
| `/` | Hero, projetos (`#lab`), stack (`#core`) e terminal de contato (`#terminal`) |
| `/sobre` | Quem sou e o que me move |
| `/curriculo` | Formação, competências e experiência |
| `/certificados` | Certificados agrupados por instituição |
| `/lab` | Biblioteca de componentes: botões, cards, inputs, modais, loaders e badges |

Os projetos exibidos na seção **Projetos** estão em `src/app/sections/Lab.tsx`, com dados reais dos repositórios do GitHub.

## 🧰 Stack

- Next.js 16 (App Router) com React 19 e TypeScript
- Tailwind CSS 4
- Framer Motion e GSAP para animações
- Three.js com React Three Fiber / Drei
- Lucide e react-icons

## 📁 Estrutura

```
src/
├── app/
│   ├── sections/        # Hero, Lab, Core, Terminal, Preloader
│   ├── components/      # Navbar, CustomCursor, MagneticButton
│   ├── sobre/           # página Sobre
│   ├── curriculo/       # página Currículo
│   ├── certificados/    # página Certificados
│   └── lab/             # biblioteca de componentes
├── components/          # ui (Cyber*) e lab
└── data/certificates.ts # lista de certificados
public/
└── certificados/        # PDFs e imagens dos certificados
```

## ▶️ Como rodar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm start
pnpm lint
```

## 📜 Certificados

Os certificados da DIO não estão neste repositório: ficam no projeto [portfolio-dio](https://github.com/AdamGabriel1/portfolio-dio).

Para adicionar um certificado, coloque o arquivo em `public/certificados/` e acrescente uma entrada em `src/data/certificates.ts`.

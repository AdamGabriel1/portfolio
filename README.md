# Portfólio — Adam Gabriel Garcia de Souza

Portfólio pessoal estático (HTML + CSS + JS puros, sem build), com foco em
design visual, animações e motion. Consolida o conteúdo dos três projetos
originais (`portfolio-completo`, `portfolio-dio` e `portfolio`) em um único site.

## Como visualizar localmente

Abra o `index.html` direto no navegador, ou sirva a pasta (recomendado):

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

Atenção: a seção **Certificados** carrega `dados/certificacoes.json` via `fetch`,
que não funciona abrindo o arquivo direto (`file://`). Nesse caso a seção mostra
um aviso; o resto do site funciona normalmente.

## Como publicar no GitHub Pages (branch `main`, pasta `/`)

1. Crie um repositório público no GitHub (ex.: `portfolio`).
2. Envie todos os arquivos desta pasta para a branch `main`
   (`git add . && git commit -m "portfólio" && git push`).
3. No repositório, vá em **Settings → Pages**.
4. Em **Build and deployment**, selecione **Source: Deploy from a branch**,
   **Branch: `main`**, **Folder: `/(root)`** e salve.
5. Espere ~1 minuto: o site estará em `https://SEU-USUARIO.github.io/portfolio/`.

O arquivo `.nojekyll` na raiz já evita o processamento Jekyll.

## Placeholders a preencher

| Onde | Placeholder |
|------|-------------|
| Seção "Sobre mim", card `$ whoami` | `[ADICIONE SUA LOCALIZAÇÃO — CIDADE/UF]` |

Observações (não são placeholders, mas convêm saber):
- Os cards da seção **Blog** apontam para a página inicial do blog
  (`https://adamgabriel1.github.io/blog/`). Se quiser linkar cada post
  diretamente, substitua o `href` de cada card pela URL do post.
- O cargo exibido ("Desenvolvedor full stack") é a auto-descrição usada nos
  projetos originais; ajuste se quiser um título mais específico.

## Bibliotecas usadas

| Biblioteca | Versão | CDN | Por quê |
|------------|--------|-----|---------|
| GSAP | 3.12.5 | cdnjs.cloudflare.com | Timeline de entrada do hero, reveals com stagger via ScrollTrigger, parallax. Uma única lib cobre toda a orquestração de motion com 60 fps. |

Tudo o mais (canvas de ruído, cursor, tilt magnético, texto decodificador,
tema claro/escuro, menu, scroll spy, barra de progresso) é JavaScript puro,
sem dependências — se o CDN falhar, o site continua funcionando com fallback
em IntersectionObserver + CSS.

## Estrutura

```
index.html            — markup semântico (pt-BR)
css/style.css         — design tokens em variáveis, tema claro/escuro, responsivo
js/main.js            — interações, com respeito a prefers-reduced-motion
js/certificados.js    — catálogo de certificados: busca, filtro por origem, paginação
dados/certificacoes.json — 635 certificados (DIO, Cursos, Escola), sem CPF;
                        os PDFs não são copiados, cada item linka para a URL
                        hospedada no portfolio-completo
.nojekyll             — desativa Jekyll (GitHub Pages)
```

## Acessibilidade e performance

- Contraste verificado nos dois temas, foco visível em teclado, skip link,
  landmarks e hierarquia de cabeçalhos corretas.
- Todas as animações são desligadas com `prefers-reduced-motion: reduce`.
- Sem imagens pesadas: o fundo é canvas 2D de baixa resolução (upscaled) e
  ornamentos são CSS — zero requests de imagem, zero build.

# Design system — Adam Gabriel (portfolio-2026)

Sistema visual usado no portfólio, no blog e no microsite da pesquisa (projeto-nix-showcase).
HTML, CSS e JS puros, sem build. A fonte da verdade é esta pasta.

## Princípios

1. **Tema escuro é o padrão.** O claro existe como opção (`data-theme="light"`).
2. **Um acento por contexto.** Roxo elétrico (`--electric`) para ações e destaques; ciano
   (`--cyan-text`) para rótulos, links e textos de apoio técnico.
3. **Tipografia técnica.** Space Grotesk para texto; JetBrains Mono para rótulos, datas,
   tags, código e metadados.
4. **Movimento com moderação, sempre opcional.** Respeita `prefers-reduced-motion`.
5. **Acessível por padrão.** Foco visível, alvos de 44 px, contraste verificado nos dois temas.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `tokens.css` | Cores, sombras, raios, fontes, espaçamento, layout e tema claro |
| `components.css` | Base, cabeçalho, botões, cards, tags, seções, texto corrido, tabelas, rodapé |
| `index.html` | Página de prévia com todos os componentes (abra por um servidor local) |

## Tokens

| Grupo | Token | Tema escuro | Uso |
|---|---|---|---|
| Fundo | `--bg` / `--bg-alt` | `#0a0812` / `#0e0b1a` | Página / faixa alternada |
| Superfície | `--surface` / `--surface-solid` | 3,5% branco / `#141021` | Cards / elementos opacos |
| Borda | `--border` | 9% branco | Divisórias e contornos |
| Texto | `--text` / `--muted` | `#eae6f7` / `#a49cc4` | Corpo / texto de apoio |
| Acento | `--electric` / `--cyan` | `#8b5cf6` / `#00f0ff` | Ações / destaques |
| Texto ciano | `--cyan-text` | `#00f0ff` | Rótulos e links (escuro); `#00758a` no claro |
| Gradiente | `--gradient` | roxo → ciano | Botão primário, barra, marca |
| Raios | `--radius` / `--radius-sm` | 16px / 10px | Cards / elementos menores |
| Fontes | `--font-display` / `--font-mono` | Space Grotesk / JetBrains Mono | Texto / rótulos |
| Espaço | `--space-1` … `--space-24` | 0,25 rem … 6 rem | Escala base 4 px |
| Layout | `--container` / `--content` / `--header-h` | 1120 px / 760 px / 64 px | Largura de página / leitura / cabeçalho |

Regra: componentes usam **somente tokens**. Nada de cor fixa no componente. Para uma cor
nova, adicione o token em `tokens.css` nos dois temas.

## Componentes

- **Cabeçalho** `.site-header` + `.brand` (com `.logo`) + `.nav-links` + `.icon-btn` (tema).
- **Botões** `.btn` com `.btn-primary` (gradiente) ou `.btn-ghost` (contorno).
- **Chips** `.chip-link` para links de rede e contato.
- **Seções** `.section` (+ `.section-alt`), `.section-head` com `.eyebrow`, `h2`, `.section-sub`.
- **Cards** `.card` com `h3`, `p` e `.card-links`.
- **Tags** `.tag`, `.tag-featured` (ciano), `.badge-destaque`, e `.stack-list` para tecnologias.
- **Texto corrido** `.prose` (títulos, listas, citação, código, tabela com `.table-wrap`).
- **Rodapé** `.site-footer`.
- **Acessibilidade** `.skip-link`, foco `:focus-visible`, movimento reduzido.

## Como usar em um projeto

1. Copie `tokens.css` e `components.css` para a pasta `css/` do projeto (cópias idênticas).
2. No `<head>`, carregue as fontes e os dois arquivos, nesta ordem:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="css/tokens.css" />
<link rel="stylesheet" href="css/components.css" />
<link rel="stylesheet" href="css/styles.css" />  <!-- só o que é específico do site -->
```

3. Para o tema, use o mesmo script do portfólio: aplica `data-theme` salvo em
   `localStorage` antes do primeiro paint (padrão: escuro).
4. Em `styles.css`, escreva apenas o específico do site (layouts, gráficos, galerias),
   sempre com tokens.

## Não faça

- Não redefina tokens dentro de um site; se um valor não serve, mude o token aqui.
- Não use cor fixa em texto: use `--muted`, `--text` ou `--cyan-text`.
- Não remova o foco visível nem o `prefers-reduced-motion`.
- Não use `--cyan` como cor de texto no tema claro (contraste baixo): use `--cyan-text`.

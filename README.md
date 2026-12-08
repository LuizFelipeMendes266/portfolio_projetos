# Portfólio · Luiz Felipe Mendes

Site pessoal de **Luiz Felipe Mendes**, físico (USP) e Cientista de Dados, com projetos em formato de estudo de caso, experiência profissional, competências técnicas e formação. Disponível em português e inglês.

🔗 **Site:** https://luizfelipemendes266.github.io/portfolio_projetos/

## Visão geral

- **Stack:** HTML, CSS e JavaScript puro (ES modules). Sem build, sem dependências, sem frameworks.
- **Conteúdo centralizado:** todos os textos, projetos, experiências e competências ficam em `assets/js/data/`. Nenhuma informação importante está espalhada pelo código.
- **Bilíngue:** cada texto tem versão `pt` e `en`. O site abre em inglês (`defaultLang` em `data/site.js`) e o visitante pode trocar no botão PT/EN (a escolha fica salva). Também dá para abrir direto em português com `?lang=pt`.
- **Estudos de caso:** cada projeto abre em um modal com link próprio (`#/projeto/<slug>`), com Visão geral, Problema, Dados, Metodologia, Implementação, Resultados, Tecnologias e Repositório.
- **Visuais leves:** gráficos e diagramas gerados em SVG/HTML a partir dos dados (sem bibliotecas de gráficos).
- **Acessibilidade e desempenho:** HTML semântico, navegação por teclado, `prefers-reduced-motion`, contraste adequado, imagens WebP com `loading="lazy"`.
- **SEO:** título e descrição por idioma, Open Graph, dados estruturados (`schema.org/Person`), `sitemap.xml` e `robots.txt`.

## Estrutura de pastas

```
.
├── index.html                  # Estrutura da página (contêineres das seções)
├── 404.html                    # Página de erro do GitHub Pages
├── robots.txt, sitemap.xml     # SEO
├── .nojekyll                   # Publica os arquivos como estão no GitHub Pages
└── assets/
    ├── css/main.css            # Estilos (tokens de cor e tipografia no topo)
    ├── img/                    # Foto, imagens dos projetos, favicon e og-image
    ├── files/                  # (opcional) PDF do currículo
    └── js/
        ├── main.js             # Ponto de entrada: renderização, eventos, rotas, idioma
        ├── data/               # ⬅ CONTEÚDO DO SITE (edite aqui)
        │   ├── profile.js      # Nome, cargo, textos do hero/sobre/contato, links
        │   ├── projects.js     # Projetos e categorias dos filtros
        │   ├── experience.js   # Experiência profissional (timeline)
        │   ├── skills.js       # Competências por categoria
        │   ├── education.js    # Formação e certificações
        │   └── site.js         # Menu, títulos das seções, textos da interface, SEO
        ├── core/               # Utilidades (i18n, DOM/escape, ícones SVG)
        └── components/         # Um arquivo por componente/seção
            ├── header.js  hero.js  about.js  projects.js  projectModal.js
            ├── skills.js  experience.js  education.js  contact.js
            ├── visuals.js        # Gráficos e diagramas dos projetos
            ├── neuralCanvas.js   # Animação de rede neural do hero
            └── reveal.js  resume.js  sectionHeader.js
```

## Como rodar localmente

Por usar ES modules, o site precisa ser servido por HTTP (abrir o arquivo direto com duplo clique não funciona):

```bash
python -m http.server 8000
# abra http://localhost:8000
```

Qualquer servidor estático serve (`npx serve`, extensão Live Server do VS Code etc.).

## Como editar o conteúdo

Todos os textos bilíngues usam o formato:

```js
{ pt: 'Texto em português', en: 'Text in English' }
```

Uma string simples é usada igual nos dois idiomas. Campos com `null` não aparecem no site. Para enxergar os campos ainda vazios enquanto edita, mude `showPlaceholders` para `true` em `assets/js/data/site.js`.

| O que mudar | Arquivo |
|---|---|
| Nome, cargo, frase do hero, textos "Sobre" e "Contato", links | `data/profile.js` |
| Projetos e filtros | `data/projects.js` |
| Experiência | `data/experience.js` |
| Competências | `data/skills.js` |
| Formação e certificações | `data/education.js` |
| Menu, títulos de seção, botões, título/descrição para SEO | `data/site.js` |
| Cores e fontes | variáveis em `:root` no topo de `assets/css/main.css` |

### Currículo em PDF

O botão de currículo baixa `assets/files/luiz-felipe-mendes-resume.pdf`. Para trocar o arquivo, substitua o PDF mantendo o mesmo nome. Para usar outro arquivo:

1. Coloque o arquivo em `assets/files/`, por exemplo `assets/files/luiz-mendes-resume.pdf`.
2. Em `data/profile.js`, defina `links.resume: 'assets/files/luiz-mendes-resume.pdf'`.

O botão passa a ser "Baixar currículo" automaticamente. Lembre que o PDF fica público: evite telefone e endereço nele.

### Certificações

Adicione objetos em `certifications` (`data/education.js`). O bloco só aparece quando a lista tem itens:

```js
{ name: 'Nome da certificação', issuer: 'Emissor', year: 2026, url: 'https://link-da-credencial' }
```

## Como adicionar um novo projeto

1. Abra `assets/js/data/projects.js`.
2. Copie o **modelo comentado** no final do array `projects` e preencha.
3. Escolha as categorias pelo `id` (`ml`, `ai`, `de`, `da`, `dl`). Filtros sem projetos ficam ocultos e aparecem sozinhos quando um projeto usa a categoria.
4. (Opcional) Coloque imagens em `assets/img/projects/` em WebP e referencie em `images` de qualquer seção do estudo de caso.
5. Escolha um visual para a capa (`cover`) ou para as seções:

| `type` | Uso | Exemplo |
|---|---|---|
| `image` | Foto ou print | `{ type: 'image', src: 'assets/img/projects/x.webp', alt: {...} }` |
| `bars` | Comparação de métricas | `{ type: 'bars', title, items: [{ label: 'XGBoost', value: 957.8, highlight: true }] }` |
| `pipeline` | Arquitetura, fluxo de dados, fluxo de agentes | `{ type: 'pipeline', steps: [{ label: 'Retriever', sub: 'FAISS' }, { label: 'LLM' }] }` |
| `metrics` | Indicadores em destaque | `{ type: 'metrics', items: [{ value: '0.85', label: 'R²' }] }` |
| `table` | Tabela de resultados | `{ type: 'table', columns: [...], rows: [[...]] }` |
| `scatter` | Dispersão esquemática de clusters | `{ type: 'scatter', illustrative: true, title }` |
| `profiles` | Mapa qualitativo (baixo/médio/alto) | ver projeto de segmentação |
| `scale` | Faixas ordenadas | ver projeto geoespacial |
| `placeholder` | Espaço reservado elegante | `{ type: 'placeholder', label: 'Em breve' }` |

Visuais que não usam dados reais devem ter `illustrative: true`; o site mostra o aviso automaticamente. Registre apenas números e resultados reais.

O link direto do estudo de caso será `https://luizfelipemendes266.github.io/portfolio_projetos/#/projeto/<slug>`.

## Publicação (GitHub Pages)

O site é publicado pelo GitHub Pages a partir da branch `main`, pasta raiz:

1. Faça commit e push para `main` (ou faça merge de um pull request).
2. Em **Settings → Pages**, confirme *Deploy from a branch* com `main` e `/ (root)`.
3. Em um ou dois minutos a nova versão estará no ar no mesmo endereço.

Não há etapa de build. Se mudar o endereço do site, atualize `site.url` em `data/site.js`, as tags `canonical`/`og:*` em `index.html`, `sitemap.xml` e `robots.txt`.

## Fontes do conteúdo

As informações vêm do currículo do Luiz e dos READMEs e notebooks dos repositórios de cada projeto. Métricas exibidas nos estudos de caso foram copiadas dos resultados publicados nesses repositórios.

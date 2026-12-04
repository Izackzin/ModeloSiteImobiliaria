# Plano Gestão Imobiliária

Landing page de alto padrão para o mercado imobiliário de Brasília, com catálogo de imóveis, área do cliente, avaliações e painel de acessibilidade.

Projeto final da disciplina **Desenvolvimento de Interfaces** — Engenharia de Software, UniCEUB, 2º semestre de 2026.

- **Site publicado:** https://izackzin.github.io/ModeloSiteImobiliaria/
- **Catálogo:** https://izackzin.github.io/ModeloSiteImobiliaria/catalogo.html
- **Repositório:** https://github.com/Izackzin/ModeloSiteImobiliaria

---

## Sobre o projeto

A Plano Gestão Imobiliária é uma imobiliária fictícia especializada em imóveis de alto padrão em Brasília. O site funciona como vitrine digital e ponto de entrada do relacionamento comercial: apresenta o portfólio, comunica a filosofia de atendimento, reúne avaliações de clientes e oferece canais diretos de contato.

Os objetivos do site são três:

1. Apresentar os imóveis com informação objetiva e fotografias de qualidade.
2. Gerar confiança institucional por meio da coerência visual e de avaliações reais.
3. Converter visitantes em agendamentos de visita e em usuários cadastrados.

Toda a página foi organizada para conduzir o olhar até esses dois pontos de conversão.

---

## Funcionalidades

### Página inicial (`index.html`)

- **Navbar fixa** que ganha fundo escuro translúcido com desfoque ao rolar a página.
- **Hero** com foto de arquitetura sobreposta por gradiente escuro, o que garante legibilidade do texto independentemente da imagem carregada.
- **Sobre nós** em grade de duas colunas, que colapsa em coluna única no celular.
- **Carrossel de imóveis** com seis cartões, navegável por setas, indicadores, teclado e gesto de arraste. Exibe três cartões por vez no desktop, dois no tablet e um no celular.
- **Filtros por região** integrados ao carrossel, com contador de resultados e recálculo automático dos indicadores a cada filtro.
- **Seção de avaliações** com nota por estrelas, seleção de corretor e comentário, além de mural com média calculada, contagem e histórico.
- **Seção de contato** com formulário de cinco campos, validação em tempo real, máscara de telefone e estado de sucesso; painel lateral com telefone, WhatsApp, e-mail, endereço, horário e redes sociais.
- **Modal de conta** com duas abas, "Entrar" e "Criar conta", cada uma com uma caixa delimitada oferecendo a troca para a outra aba.
- **Painel de acessibilidade** com nove recursos e atalhos de teclado.
- **VLibras** ancorado no canto inferior direito.
- **Rodapé** centralizado com marca, redes sociais e copyright.

### Catálogo (`catalogo.html`)

- Doze imóveis distribuídos em seis bairros.
- **Filtros por região** em abas.
- **Busca por texto** que pesquisa nome, bairro, descrição e características, sem diferenciar acentuação nem maiúsculas.
- Estado vazio com orientação quando nenhum imóvel corresponde ao filtro.
- Mesmo painel de acessibilidade e mesmo modal de conta da página inicial.

---

## Acessibilidade

O projeto segue a **WCAG 2.1** com o nível **AA** como piso, buscando **AAA** onde o custo é baixo.

### Painel de acessibilidade

Botão flutuante no canto inferior esquerdo que abre um painel com nove recursos independentes, todos com estado indicado por `aria-pressed` e persistidos em `localStorage`:

| Recurso | O que faz |
|---|---|
| Tamanho do texto | Quatro níveis, até 160%, aplicados na raiz do documento |
| Modo escuro | Sobrescreve os tokens de cor; todos os componentes se adaptam |
| Alto contraste | Fundo preto, texto branco e destaque amarelo |
| Cursor ampliado | Cursor maior por SVG embutido, sem dependência externa |
| Fonte legível | Verdana com espaçamento entre caracteres, indicada para dislexia |
| Espaçamento de texto | Aumenta entrelinha, espaço entre palavras e letras |
| Sublinhar links | Link deixa de depender apenas da cor |
| Escala de cinza | Filtro de dessaturação sobre a raiz |
| Pausar animações | Desativa transições e movimento contínuo |

### Atalhos de teclado

| Atalho | Ação |
|---|---|
| `Alt + A` | Abrir e fechar o menu |
| `Alt + 2` | Aumentar texto |
| `Alt + 3` | Diminuir texto |
| `Alt + 4` | Restaurar tamanho do texto |
| `Alt + 5` | Alternar alto contraste |
| `Alt + 6` | Alternar modo escuro |
| `Alt + 7` | Alternar cursor ampliado |
| `Esc` | Fechar painel ou modal |

### Outros recursos

- Link "pular para o conteúdo" como primeiro elemento focável.
- Foco visível em todos os elementos interativos, com anel de 3 px.
- HTML semântico e atributos ARIA nos controles.
- Texto alternativo descritivo em todas as imagens.
- Nenhuma informação depende exclusivamente de cor: as estrelas de avaliação vêm acompanhadas de rótulo textual, os campos com erro exibem mensagem escrita e as abas de filtro usam `aria-pressed`.
- Integração com o **VLibras** para tradução em Libras.

### Contraste

A paleta foi auditada com o WebAIM Contrast Checker. Os pares que reprovaram na primeira versão foram corrigidos:

| Elemento | Antes | Depois |
|---|---|---|
| Rótulo de seção | `#B35A6B` — 4,24:1 | `#8E2F42` — 7,4:1 |
| Texto auxiliar das estrelas | `#999999` — 2,85:1 | `#5F5F5F` — 6,4:1 |
| Rótulos de campo | `#8A8A8A` — 3,45:1 | `#5F5F5F` — 6,4:1 |
| Textos de apoio | `#777777` — 4,47:1 | `#5F5F5F` — 6,4:1 |
| Indicadores do carrossel | `#D8D2CC` — 1,94:1 | `#7A7A7A` — 3,98:1 |
| Bordas de campo | `#9C9186` — 2,86:1 | `#857A6E` — 3,9:1 |

---

## Paleta de cores

As cores ficam todas em variáveis CSS no `:root`, o que permitiu implementar o tema escuro e o alto contraste sem reescrever componentes.

| Token | HEX | Uso |
|---|---|---|
| `--wine` | `#5C0B1A` | Cor institucional, botões primários, rodapé |
| `--wine-light` | `#7A1227` | Segundo tom do gradiente e foco de teclado |
| `--wine-ink` | `#8E2F42` | Destaque sobre fundo claro |
| `--wine-soft` | `#C9748A` | Destaque sobre fundo escuro |
| `--bg` | `#F8F6F2` | Fundo geral |
| `--surface` | `#FFFFFF` | Cartões e formulários |
| `--ink` | `#2E2E2E` | Texto principal |
| `--ink-muted` | `#5F5F5F` | Texto secundário |
| `--border` | `#857A6E` | Bordas de campo |
| `--gold` | `#C9A227` | Estrelas de avaliação |
| `--focus` | `#7A1227` / `#FFD400` | Anel de foco conforme o fundo |

O vinho aparece em duas variantes porque a mesma cor não funciona em fundos claros e escuros: `#8E2F42` rende 7,4:1 sobre o creme, enquanto `#C9748A` rende 5,7:1 sobre o painel escuro.

---

## Estrutura do projeto

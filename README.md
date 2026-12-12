# 🌐 Web Playground

Editor online para praticar desenvolvimento web, no estilo do OnlineGDB. Escreva HTML, CSS e JavaScript em abas separadas, veja o resultado na hora e baixe tudo em um ZIP. Não há servidor nem instalação: o código roda no seu navegador e só é salvo quando você pede.

**Demonstração:** https://projetossantiago.github.io/web-playground/

## ✨ Funcionalidades

### Abas e linguagens

- Abas ilimitadas, com nome escolhido na criação e opção de renomear e excluir. Ao abrir pela primeira vez, vêm prontas uma aba HTML, uma CSS e uma JS.
- 14 tipos de arquivo:

| Tipo | Extensão | Roda no navegador |
|---|---|---|
| HTML | `.html` | Sim |
| CSS | `.css` | Sim |
| JavaScript | `.js` | Sim |
| TypeScript | `.ts` | Sim (convertido para JavaScript) |
| JSON | `.json` | Só edição e ZIP |
| SVG | `.svg` | Sim (exibido como imagem) |
| Markdown | `.md` | Sim (exibido formatado) |
| SCSS, XML, YAML | `.scss`, `.xml`, `.yaml` | Só edição e ZIP |
| Texto | `.txt` | Só edição e ZIP |
| PHP, Python (Flask), Node.js, SQL | `.php`, `.py`, `.js`, `.sql` | Só edição e ZIP |

  Os tipos que não rodam no navegador são editados normalmente e entram no ZIP, com um aviso no console.

### Editor

- Numeração de linhas e destaque de sintaxe para cada tipo de arquivo.
- Autocompletar de funções e comandos comuns, e snippets rápidos por contexto (chips), com avanço entre campos pela tecla `Tab`.
- Formatar código (`Alt+L`).
- Buscar e substituir (`Alt+F`).
- Desfazer e refazer.
- Linha do erro marcada no editor.
- Tamanho da fonte e quebra de linha ajustáveis.
- Barra de status com número de erros e avisos, tempo da última execução, aba atual e posição do cursor.

### Executar e visualizar

- Executa a página combinando as abas HTML, CSS e JS em uma prévia isolada.
- Executar ao digitar, com atraso ajustável.
- Prévia responsiva: celular (375px), tablet (768px) e desktop, mais tela cheia.
- Console que mostra as mensagens e os erros da página, com campo para rodar JavaScript na hora.
- No celular, alterna entre as vistas Editor e Resultado.

### Projetos e arquivos

- Salvar e abrir projetos no navegador.
- **Arquivo › Importar ZIP…** abre um ZIP como novo projeto (substitui as abas atuais, com confirmação). Também dá para adicionar imagens ao projeto em **Projetos / Salvar**.
- Compartilhar o projeto por código (`CW1`).
- Modelos prontos: Landing Page responsiva, Formulário com validação, Lista de tarefas (To-Do) e Dashboard (CSS Grid).
- **Editar › Salvar no histórico** guarda o conteúdo atual no navegador e cria uma versão no **Histórico**. Nada é salvo automaticamente.
- Exportar todas as abas em um ZIP, com cada aba no arquivo da respectiva linguagem.
- Exportar um HTML único, com CSS, JS e imagens embutidos.

### Ferramentas

- Biblioteca de CDNs para inserir com um clique: Tailwind CSS, Bootstrap 5.3, Chart.js 4, Alpine.js 3 e Lucide Icons.
- Auditoria de acessibilidade (A11y) da página em execução.

### Interface

- Tema automático (segue o aparelho), claro ou escuro, escolhido manualmente.
- Layout responsivo, que funciona no celular e no computador.
- Menus Arquivo (criar, salvar, importar e exportar ZIP, fechar abas), Editar (formatar, buscar, salvar no histórico, histórico), Exibir (agrupar abas por tipo, fonte, quebra de linha), Filtrar (tipos de arquivo, seleção múltipla), Ferramentas e Executar. O campo **Buscar aba…** ao lado dos menus filtra as abas pelo nome (Enter abre a primeira, Esc limpa).

## ⌨️ Atalhos de teclado

No Mac, use `⌘` no lugar de `Ctrl`.

| Atalho | Ação |
|---|---|
| `Ctrl + Enter` | Executar |
| `Ctrl + S` | Salvar o projeto |
| `Alt + N` | Nova aba |
| `Alt + L` | Formatar o código |
| `Alt + F` | Buscar e substituir |
| `Ctrl + Z` | Desfazer |
| `Ctrl + Y` ou `Ctrl + Shift + Z` | Refazer |
| `Tab` | Aceitar a sugestão, avançar para o próximo campo do snippet ou inserir recuo |
| `Enter` / `Shift + Enter` | Próximo / anterior resultado na busca |
| `Esc` | Fechar menus, janelinhas, busca e tela cheia |

## 🗂️ Estrutura do projeto

O código é separado em camadas. Todos os arquivos de `js/` são scripts comuns (sem `import`/`export`) que compartilham o escopo global.

```
.
├── index.html                 Marcação da página (carrega css/ e js/)
├── .nojekyll                  Faz o GitHub Pages servir os arquivos como estão
├── README.md
├── css/
│   └── style.css              Todos os estilos (temas, menus, editor, prévia, busca, status)
└── js/
    ├── core.js                Tipos de arquivo, estado, salvamento, utilitários e diálogos
    ├── tabs.js                Criar, renomear, excluir e desenhar as abas
    ├── syntax-highlight.js    Destaque de sintaxe de cada linguagem
    ├── editor.js              Editor, numeração de linhas, autocompletar, snippets e desfazer/refazer
    ├── preview.js             Execução, prévia, console e carregamento do TypeScript
    ├── zip.js                 Exportação em ZIP
    ├── formatter.js           Formatação de código
    ├── search.js              Buscar e substituir
    ├── preview-tools.js       Executar ao digitar, prévia responsiva, tela cheia, console JS e atalhos
    ├── projects.js            Projetos salvos, importar ZIP, imagens, código de compartilhamento e atalhos
    ├── appearance.js          Vistas do celular e tema claro/escuro
    ├── extras.js              Menus, fonte, barra de status, linha do erro, snippets extras e exportar HTML único
    ├── history.js             Histórico de versões
    ├── templates.js           Modelos de projeto
    ├── cdn-library.js         Biblioteca de CDNs
    ├── a11y.js                Auditoria de acessibilidade
    └── main.js                Inicialização (abre as abas e desenha a tela)
```

> ⚠️ A ordem das tags `<script>` no `index.html` importa. Cada arquivo usa funções e variáveis dos anteriores. Ao adicionar um arquivo novo, mantenha a ordem em que os scripts já aparecem e coloque o novo no ponto certo. O `main.js` deve ser sempre o último.

## 🧩 Dependências externas

Carregadas por CDN quando necessário. Por isso algumas funções precisam de internet:

| Biblioteca | Uso | Origem |
|---|---|---|
| JSZip 3.10.1 | Exportar o ZIP compactado (sem ela, o ZIP é gerado sem compressão) | cdnjs |
| TypeScript 5.4.5 | Converter abas `.ts` para JavaScript (só quando há uma aba TypeScript) | cdnjs |

As bibliotecas da **Biblioteca de CDNs** (Tailwind, Bootstrap, Chart.js, Alpine.js e Lucide) são inseridas no projeto do usuário e só funcionam na prévia quando há internet.

## ⚠️ Limitações e observações

- Tudo fica no navegador. Limpar os dados do site apaga os projetos salvos, as versões e as preferências. Use **Exportar ZIP** para guardar o trabalho.
- Texto (`.txt`), PHP, Python, Node.js e SQL não rodam aqui: são só editados e exportados no ZIP.
- A prévia é uma página isolada dentro do site, e alguns recursos do navegador podem se comportar de forma diferente de uma página aberta direto.
- É um ambiente de estudo e testes, não uma ferramenta para publicar sites.


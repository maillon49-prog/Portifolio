# Manutenção do portfólio

Edite este repositório para evoluir o portfólio. Consulte os repositórios dos projetos em modo de leitura ao validar conteúdo.

## Estrutura e convenções

- Use `index.html` para o conteúdo, `style.css` para o layout e `script.js` para interações.
- Mantenha a publicação estática em HTML, CSS e JavaScript, com caminhos relativos compatíveis com a subpasta `/Portifolio/` do GitHub Pages.
- Escreva em português do Brasil. Use HTML semântico, uma hierarquia de títulos clara, foco visível e nomes acessíveis para links que se repetem.
- Mantenha o conteúdo e os links principais disponíveis com JavaScript desativado. Respeite `prefers-reduced-motion`.
- Dimensione imagens com a proporção original. Mantenha o retrato em uma área própria do layout e confirme que o rosto fica visível em todos os tamanhos de tela.

## Como incluir um projeto

1. Confirme no repositório as funcionalidades entregues, a pilha e o endereço da demonstração.
2. Em `index.html`, adicione um `article.project` dentro de `.project-grid` na seção `#projetos`. Use a estrutura dos projetos vizinhos.
3. Informe o nome, o objetivo, o que o projeto demonstra e a pilha. Inclua o link do código e o da demonstração existente. Use nomes de links que identifiquem o projeto.
4. Se houver imagem, use captura real otimizada com dimensões e texto alternativo. Identifique explicitamente qualquer ilustração.
5. Para trocar o projeto em destaque, atualize o artigo `#projeto-destaque`, a captura e seus metadados de imagem no próprio artigo.

## Testes

1. Rode `node --check script.js` e `git diff --check`.
2. Sirva a raiz com `python -m http.server 8000` e abra o endereço local no navegador.
3. Inspecione a página a 320, 390, 430, 768, 1024, 1440 e 1920 px. Confira a orientação horizontal, ambos os lados de cada breakpoint e zoom de 200%.
4. Percorra a página com Tab. Teste o atalho para o conteúdo, abertura do menu por teclado, fechamento com Esc, retorno de foco e o destino dos links internos.
5. Abra os links de contato, do código e das demonstrações. Confira o console, a aba de rede, as imagens e o funcionamento da página sem JavaScript.

## Git e publicação

1. Confira `git status`, a branch atual e `git remote -v`. Faça `git fetch origin` e compare com `origin/main`.
2. Com a cópia limpa em `main`, sincronize com `git pull --ff-only origin main`. Preserve alterações locais e reconcilie divergências antes de integrar.
3. Crie uma branch com prefixo `codex/`, revise o diff, execute os testes e faça commits descritivos. Envie a branch ao repositório oficial.
4. Depois que os testes passarem, integre a branch em `main` sem reescrever histórico. Havendo conflitos ou testes importantes falhando, resolva-os antes da integração.
5. Confirme o resultado do deploy do GitHub Pages e abra o endereço público para verificar o conteúdo, os arquivos estáticos e a navegação da versão nova.

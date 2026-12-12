# Acesso ao INSPRESSÃO Docs

Durante a prévia, qualquer visitante consegue abrir `/docs/gerador` sem cadastro.
A página inicial tem o botão **Criar relatório técnico**. A rota `/minha-conta`
continua exigindo sessão do PocketBase. Nenhuma regra do banco precisa ser aberta.

Para encerrar a prévia, defina `VITE_DOCS_REQUIRE_LOGIN=true` no ambiente de build
e faça um novo build e implantação. Com essa configuração, quem abrir o gerador sem
sessão irá para o login e voltará ao gerador após entrar. A configuração controla a
navegação. Os PDFs em `public/` continuam públicos e cópias baixadas continuam
funcionando localmente.

Para testar a versão que vai ao site, use Node 24 e pnpm 11 na raiz.

```sh
pnpm install --frozen-lockfile
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4187 --strictPort
```

Em outro terminal, com Python, Playwright, Chromium e pdftotext instalados, execute
`DOCS_TEST_URL=http://127.0.0.1:4187 python tests/docs.py`.
Para o modo restrito, defina `VITE_DOCS_REQUIRE_LOGIN=true` antes do build e também
na execução do teste. Na hospedagem, as rotas da aplicação precisam retornar
`index.html` quando acessadas diretamente.

O gerador utiliza o navegador para os dados da inspeção. Baixe o rascunho para
continuar em outra sessão. A opção de senha se aplica ao rascunho protegido e
não cria uma conta. Use dados fictícios durante a avaliação e valide os cálculos
com o profissional responsável antes do uso técnico.

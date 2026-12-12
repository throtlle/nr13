# Acesso ao INSPRESSÃO Docs

O botão **Acessar sem cadastro** abre a plataforma em `/docs`. Cada opção começa com sua própria sessão em memória.

- **Criar relatório** abre `/docs/gerador?modo=guiado` com oito etapas, revisão por seção e espaço para assinatura.
- **Ficha rápida** abre `/docs/gerador`. Para completar os dados, use o menu **Mais detalhes** ou os atalhos na prévia.
- **Iniciar simulação** abre `/docs/simulador/:slug` para `vasos`, `caldeiras`, `tubulacoes` ou `tanques`. Os casos e limites são fictícios. A saída é um PDF de treinamento.
- **Apostila em PDF** baixa o caderno correspondente.

A prévia profissional indica o item da NR-13 usado para a estrutura do relatório, com base no texto de 2022. A validação de preenchimento não verifica habilitação, conteúdo técnico, conformidade ou assinatura. O profissional confere a legislação em vigor, os registros e os anexos. Após uma edição ou reabertura, a confirmação precisa ser refeita.

A rota `/minha-conta`
continua exigindo sessão do PocketBase. Nenhuma regra do banco precisa ser aberta.

O gerador é público na prévia e no site publicado. A configuração antiga
`VITE_DOCS_REQUIRE_LOGIN` deixou de controlar a rota. Os links de login antigos
que apontam para a ficha rápida ou guiada abrem o gerador diretamente.

Para testar a versão que vai ao site, use Node 24 e pnpm 11 na raiz.

```sh
pnpm install --frozen-lockfile
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4187 --strictPort
```

Em outro terminal, com Python, Playwright, Chromium e pdftotext instalados, execute
`DOCS_TEST_URL=http://127.0.0.1:4187 python tests/docs.py`.
Para testar os quatro simuladores e relatórios profissionais no modo público,
execute `DOCS_TEST_URL=http://127.0.0.1:4187 python tests/simulator.py`.
Na hospedagem, as rotas da aplicação precisam retornar
`index.html` quando acessadas diretamente.

O gerador utiliza o navegador para os dados da inspeção. Baixe o rascunho para
continuar em outra sessão. A opção de senha se aplica ao rascunho protegido e
não cria uma conta. Use dados fictícios durante a avaliação e valide os cálculos
com o profissional responsável antes do uso técnico.

// A prévia pública termina quando a configuração de build passa a exigir login.
export const docsRequireLogin = import.meta.env.VITE_DOCS_REQUIRE_LOGIN === 'true'

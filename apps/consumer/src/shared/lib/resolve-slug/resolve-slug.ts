/**
 * Domínios-base do consumer. Um subdomínio de qualquer um deles é uma loja:
 * `burgao-do-nino.dev.nino.delivery` em produção (o mesmo espaço "dev" de
 * gestor-dev/api-dev, aqui hierárquico em vez de sufixo), `burgao-do-nino.localhost`
 * no desenvolvimento (o browser resolve `*.localhost` sem editar /etc/hosts).
 */
const BASE_DOMAINS = ['dev.nino.delivery', 'localhost']

/**
 * O slug carregado pelo host, quando há um. Só um nível de subdomínio vira
 * loja — `a.b.nino.delivery` não é uma. O domínio nu (`nino.delivery`,
 * `localhost`) não tem loja e devolve `null`, deixando o caminho decidir.
 */
const slugFromHost = (host: string): string | null => {
  for (const base of BASE_DOMAINS) {
    if (host === base) return null
    if (host.endsWith(`.${base}`)) {
      const label = host.slice(0, -(base.length + 1))
      return label.includes('.') ? null : label
    }
  }
  return null
}

/**
 * A loja da requisição: o subdomínio manda (produção e domínio próprio via
 * `*.localhost`); sem ele, cai no `:slug` do caminho — o modo de dev em
 * `localhost/slug`, sem precisar de subdomínio.
 */
export const resolveSlug = (pathSlug: string | undefined): string | null =>
  slugFromHost(window.location.hostname) ?? pathSlug ?? null

/** No subdomínio da empresa a rota pública começa na raiz, sem `/:slug`. */
export const isStoreSubdomain = (): boolean =>
  slugFromHost(window.location.hostname) !== null

/**
 * A unidade pedida pela URL. No subdomínio a empresa vem do host e o primeiro
 * segmento (`/centro`) é a unidade; em `localhost/empresa/centro` ela é o
 * segundo. Sem segmento, a vitrine abre a matriz.
 */
export const resolveUnitKey = (params: {
  slug?: string
  unitKey?: string
}): string | undefined => (isStoreSubdomain() ? params.slug : params.unitKey)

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

// WHY: em dev o subdomínio vira o 1º segmento e o router o usa como basename, então o resto da URL é igual ao de produção
const slugFromLocalPath = (location: Location): string | null => {
  if (location.hostname !== 'localhost') return null
  const [first] = location.pathname.split('/').filter(Boolean)
  return first ? decodeURIComponent(first) : null
}

const companySlug = (): string | null =>
  slugFromHost(window.location.hostname) ?? slugFromLocalPath(window.location)

export const localStoreBasename = (): string | undefined => {
  const slug = slugFromLocalPath(window.location)
  return slug ? `/${encodeURIComponent(slug)}` : undefined
}

export const resolveSlug = (pathSlug: string | undefined): string | null =>
  companySlug() ?? pathSlug ?? null

// WHY: com a empresa fora das rotas (subdomínio ou basename local), o 1º segmento é a unidade
export const isStoreSubdomain = (): boolean => companySlug() !== null

export const resolveUnitKey = (params: {
  slug?: string
}): string | undefined => (isStoreSubdomain() ? params.slug : undefined)

import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'

import { isStoreSubdomain } from '@shared/lib/resolve-slug/resolve-slug'

// WHY: a raiz abre a matriz, mas o endereço exibido sempre leva o nome da unidade
export const useCanonicalUnitPath = (unitKey: string | undefined) => {
  const { slug } = useParams()
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const isBareRoot = isStoreSubdomain() && !slug && pathname === '/'

  useEffect(() => {
    if (isBareRoot && unitKey) {
      void navigate(`/${encodeURIComponent(unitKey)}${search}${hash}`, {
        replace: true,
      })
    }
  }, [isBareRoot, unitKey, search, hash, navigate])
}

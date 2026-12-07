import { useNavigate, useParams } from 'react-router'

import type { MenuItem } from '@custom_types/menu/menu-item'

export const useOpenProduct = () => {
  const navigate = useNavigate()
  const { slug } = useParams()
  const hrefOf = (item: MenuItem) =>
    slug ? `/${slug}/produto/${item.id}` : `/produto/${item.id}`

  return {
    openProduct: (item: MenuItem) => navigate(hrefOf(item)),
    productHref: hrefOf,
  }
}

import { Icon } from '@nino/ds/components/Icon'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { cardBrandName } from '@utils/saved-card-label/saved-card-label'

import styles from './CardBrandMark.module.css'

type CardBrandMarkProps = {
  brand: string | null
  size?: 'sm' | 'md'
  className?: string
}

/* WHY: a bandeira se reconhece pela marca, não pelo nome escrito — é o
 * mesmo selo que o cliente vê no próprio cartão e na maquininha. */
export const CardBrandMark = ({
  brand,
  size = 'md',
  className,
}: CardBrandMarkProps) => {
  const label = brand ? cardBrandName(brand) : 'Cartão'
  const markClassName = mergeClasses(styles.mark, styles[size], className)

  switch (brand) {
    case 'VISA':
      return (
        <svg viewBox="0 0 48 32" role="img" aria-label={label} className={markClassName}>
          <rect x="0.5" y="0.5" width="47" height="31" rx="5" fill="#fff" stroke="#e5e2dc" />
          <text x="24" y="21" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="14" fontStyle="italic" fontWeight="900" fill="#1a1f71" letterSpacing="-0.5">VISA</text>
        </svg>
      )
    case 'MASTERCARD':
      return (
        <svg viewBox="0 0 48 32" role="img" aria-label={label} className={markClassName}>
          <rect x="0.5" y="0.5" width="47" height="31" rx="5" fill="#fff" stroke="#e5e2dc" />
          <circle cx="19" cy="16" r="9" fill="#eb001b" />
          <circle cx="29" cy="16" r="9" fill="#f79e1b" />
          <path d="M24 8.47a9 9 0 0 1 0 15.06 9 9 0 0 1 0-15.06z" fill="#ff5f00" />
        </svg>
      )
    case 'ELO':
      return (
        <svg viewBox="0 0 48 32" role="img" aria-label={label} className={markClassName}>
          <rect width="48" height="32" rx="5" fill="#000" />
          <circle cx="12" cy="11" r="2.6" fill="#ffcb05" />
          <circle cx="9.5" cy="16" r="2.6" fill="#00a4e0" />
          <circle cx="12" cy="21" r="2.6" fill="#ef4123" />
          <text x="29" y="21" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="14" fontWeight="700" fill="#fff">elo</text>
        </svg>
      )
    case 'AMEX':
      return (
        <svg viewBox="0 0 48 32" role="img" aria-label={label} className={markClassName}>
          <rect width="48" height="32" rx="5" fill="#2e77bc" />
          <text x="24" y="20" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="10" fontWeight="900" fill="#fff" letterSpacing="0.5">AMEX</text>
        </svg>
      )
    case 'HIPERCARD':
      return (
        <svg viewBox="0 0 48 32" role="img" aria-label={label} className={markClassName}>
          <rect width="48" height="32" rx="5" fill="#b3131b" />
          <text x="24" y="19.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="7.5" fontStyle="italic" fontWeight="700" fill="#fff">Hipercard</text>
        </svg>
      )
    default:
      return (
        <span role="img" aria-label={label} className={mergeClasses(markClassName, styles.generic)}>
          <Icon name="credit-card" size="sm" aria-hidden />
        </span>
      )
  }
}

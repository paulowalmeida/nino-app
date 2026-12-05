import { useId, useState } from 'react'

import { Box } from '@nino/ds/components/Box'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import type { CartLine } from '@custom_types/cart/cart-line'
import { brl } from '@utils/money'
import { cartItemPrice } from '@utils/cart-item-price/cart-item-price'

import styles from './CheckoutReceiptLine.module.css'

/**
 * Uma linha do resumo. Com adicionais ou observação, o nome vira botão e
 * abre o detalhe — a pessoa confere o que escolheu sem voltar ao cardápio.
 */
export const CheckoutReceiptLine = ({ line }: { line: CartLine }) => {
  const { item, quantity } = line
  const detailsId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const modifiers = item.modifiers ?? []
  const hasDetails = modifiers.length > 0 || !!item.notes
  const total = (item.package?.listPrice ?? cartItemPrice(item)) * quantity

  const name = (
    <>
      <Text as="span" className={styles.qty}>
        {quantity}×
      </Text>
      {item.name}
    </>
  )

  return (
    <Box className={styles.line}>
      <Box direction="row" className={styles.row}>
        {hasDetails ? (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={isOpen}
            aria-controls={detailsId}
            onClick={() => setIsOpen((open) => !open)}
          >
            <Text as="span" className={styles.name}>
              {name}
              {!isOpen && (
                <Text as="span" className={styles.summary}>
                  {modifiers.map((modifier) => modifier.name).join(', ') ||
                    'Com observação'}
                </Text>
              )}
            </Text>
            <Icon
              name="chevron-right"
              size="sm"
              className={isOpen ? styles.chevronOpen : styles.chevron}
            />
          </button>
        ) : (
          <Text as="span" className={styles.name}>
            {name}
          </Text>
        )}
        <Text as="span" className={styles.price}>
          {brl(total)}
        </Text>
      </Box>

      {hasDetails && isOpen && (
        <Box id={detailsId} className={styles.details}>
          {modifiers.map((modifier) => (
            <Text
              as="p"
              key={modifier.optionId}
              className={styles.detailRow}
            >
              <Text as="span">
                {modifier.quantity > 1 && `${modifier.quantity}× `}
                {modifier.name}
              </Text>
              {Number(modifier.price) > 0 && (
                <Text as="span">
                  + {brl(Number(modifier.price) * modifier.quantity)}
                </Text>
              )}
            </Text>
          ))}
          {item.notes && (
            <Text as="p" className={styles.note}>
              Obs.: {item.notes}
            </Text>
          )}
        </Box>
      )}
    </Box>
  )
}

import { Drawer } from '@nino/ds/components/Drawer'
import { CardPicker } from '@shared/components/CardPicker/CardPicker'
import { StoreTintScope } from '@shared/components/StoreTintScope/StoreTintScope'

type CheckoutCardPickerDrawerProps = {
  unitId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onCardChosen: () => void
}

/* WHY: a gaveta fica sempre montada e nasce fechada — montar a gaveta da
 * Ark já aberta deixa a trava de ponteiro presa no <body> e congela a tela. */
export const CheckoutCardPickerDrawer = ({
  unitId,
  open,
  onOpenChange,
  onCardChosen,
}: CheckoutCardPickerDrawerProps) => (
  <Drawer
    open={open}
    onOpenChange={onOpenChange}
    placement="right"
    size="26rem"
    fullOnMobile
    title="Cartão de crédito"
  >
    {open && (
      <StoreTintScope>
        <CardPicker
          unitId={unitId}
          confirmLabel="Usar este cartão"
          offersSaveToGuest
          onConfirm={() => {
            onCardChosen()
            onOpenChange(false)
          }}
          onCancel={() => onOpenChange(false)}
        />
      </StoreTintScope>
    )}
  </Drawer>
)

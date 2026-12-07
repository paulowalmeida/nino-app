import { FocusEventHandler, ReactNode, Ref } from 'react'

import { RadioGroup as ArkRadioGroup } from '@ark-ui/react/radio-group'
import { Icon } from '@ds/components/Icon/Icon'
import { IconName } from '@ds/components/Icon/Icon.types'
import { mergeClasses } from '@ds/lib/mergeClasses/mergeClasses'

import styles from './RadioGroup.module.css'

type RadioOption = {
  value: string
  label: string
  /** Supporting line under the label — a price, a delay, a consequence. */
  description?: string
  /** Optional value aligned to the right of the option. */
  trailing?: string
  /** Leading glyph — only the `list` variant draws it. */
  icon?: IconName
  /** List variant: custom art in place of `icon` — a card brand, a logo. */
  media?: ReactNode
  /** List variant: an inline action before the radio, e.g. "Trocar". */
  action?: ReactNode
  disabled?: boolean
}

type RadioGroupVariant = 'default' | 'card' | 'list'

type RadioGroupProps = {
  /** Choices, each with `value`, `label` and optional `description` */
  options: RadioOption[]
  /**
   * `card` turns each option into a surface of its own — for choices that
   * carry a description and deserve a bigger touch target. `list` stacks the
   * options as rows of one surface, icon first and the radio last.
   */
  variant?: RadioGroupVariant
  /** Stacking direction. Default: `vertical` */
  orientation?: 'horizontal' | 'vertical'
  value?: string
  defaultValue?: string
  /** Fired with the selected value */
  onValueChange?: (value: string) => void
  disabled?: boolean
  className?: string
  /** Names the group for assistive tech when no visible label points at it. */
  'aria-label'?: string
  /** Id of the visible element that already names the group. */
  'aria-labelledby'?: string
  onBlur?: FocusEventHandler<HTMLDivElement>
  /**
   * Points at the first option's input — the node a form library focuses
   * when it walks to the first invalid field.
   */
  ref?: Ref<HTMLInputElement>
}

const itemClasses: Record<RadioGroupVariant, string> = {
  default: styles.optionRow,
  card: styles.optionCard,
  list: styles.optionListRow,
}

/**
 * Single choice out of a short list.
 *
 * ```tsx
 * <RadioGroup options={[{ value: 'pix', label: 'Pix' }]} />
 *
 * @example
 * <RadioGroup
 *   variant="card"
 *   orientation="horizontal"
 *   options={[
 *     { value: 'DELIVERY', label: 'Entrega', description: 'Chega em ~40 min' },
 *     { value: 'PICKUP', label: 'Retirada', description: 'Você busca na loja'
 * },
 *   ]}
 * />
 *
 * - `variant` — `card` gives each option its own surface; `list` stacks rows
 *   with an icon in one surface. Default: `default`
 * ```
 */
export function RadioGroup({
  options,
  variant = 'default',
  orientation = 'vertical',
  className,
  onValueChange,
  ref,
  ...props
}: RadioGroupProps) {
  const hasDescription = variant !== 'default'
  const isList = variant === 'list'

  return (
    <ArkRadioGroup.Root
      className={mergeClasses(
        styles.radioGroup,
        orientation === 'vertical' || isList
          ? styles.stackVertical
          : styles.stackHorizontal,
        isList && styles.listSurface,
        className
      )}
      onValueChange={({ value }) => value !== null && onValueChange?.(value)}
      orientation={isList ? 'vertical' : orientation}
      {...props}
    >
      {options.map((option, index) => {
        const radioControl = (
          <ArkRadioGroup.ItemControl
            className={mergeClasses(
              styles.radioCircle,
              variant === 'card' && styles.radioCircleInCard
            )}
          >
            <ArkRadioGroup.Indicator>
              <span className={styles.selectedDot} />
            </ArkRadioGroup.Indicator>
          </ArkRadioGroup.ItemControl>
        )

        return (
          <ArkRadioGroup.Item
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            className={itemClasses[variant]}
          >
            {!isList && radioControl}

            {isList && option.media && (
              <span className={styles.optionMedia} aria-hidden>
                {option.media}
              </span>
            )}

            {isList && !option.media && option.icon && (
              <span className={styles.optionIcon} aria-hidden>
                <Icon name={option.icon} size="md" />
              </span>
            )}

            {hasDescription ? (
              <span className={styles.cardTextBlock}>
                <ArkRadioGroup.ItemText className={styles.cardLabelText}>
                  {option.label}
                </ArkRadioGroup.ItemText>
                {option.description && (
                  <span className={styles.descriptionText}>
                    {option.description}
                  </span>
                )}
              </span>
            ) : (
              <ArkRadioGroup.ItemText className={styles.labelText}>
                {option.label}
              </ArkRadioGroup.ItemText>
            )}

            {option.trailing && (
              <span className={styles.trailing}>{option.trailing}</span>
            )}

            {isList && option.action && (
              <span className={styles.optionAction}>{option.action}</span>
            )}

            {isList && radioControl}

            <ArkRadioGroup.ItemHiddenInput
              ref={index === 0 ? ref : undefined}
            />
          </ArkRadioGroup.Item>
        )
      })}
    </ArkRadioGroup.Root>
  )
}

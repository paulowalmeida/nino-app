import { onlyDigits } from '@nino/ds/masks'
import { CARD_BRAND_PREFIXES } from '@pages/order-payment/constants/card-brand-prefixes.constants'

/* WHY: Amex agrupa 4-6-5; as demais bandeiras, de quatro em quatro. */
export const maskCardNumber = (value: string): string => {
  const digits = onlyDigits(value).slice(0, 19)
  if (/^3[47]/.test(digits)) {
    return digits
      .slice(0, 15)
      .replace(/^(\d{4})(\d)/, '$1 $2')
      .replace(/^(\d{4}) (\d{6})(\d)/, '$1 $2 $3')
  }
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

export const maskCardExpiry = (value: string): string =>
  onlyDigits(value)
    .slice(0, 4)
    .replace(/^(\d{2})(\d)/, '$1/$2')

export const detectCardBrand = (value: string): string | null => {
  const digits = onlyDigits(value)
  const match = CARD_BRAND_PREFIXES.find(([, prefix]) => prefix.test(digits))
  return match ? match[0] : null
}

/* WHY: o Asaas pede o ano com quatro dígitos; o cartão traz dois. */
export const splitCardExpiry = (expiry: string) => {
  const [month = '', year = ''] = maskCardExpiry(expiry).split('/')
  return { expiryMonth: month, expiryYear: `20${year}` }
}

export const isCardExpiryValid = (expiry: string, now = new Date()) => {
  const { expiryMonth, expiryYear } = splitCardExpiry(expiry)
  const month = Number(expiryMonth)
  if (expiryYear.length !== 4 || month < 1 || month > 12) return false
  const lastValidDay = new Date(Number(expiryYear), month, 0, 23, 59, 59)
  return lastValidDay >= now
}

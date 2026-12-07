/* WHY: Elo e Hipercard vêm antes porque parte das faixas deles começa
 * com 4 e 5, que seriam lidas como Visa e Mastercard. As chaves seguem o
 * Asaas, para o cartão digitado e o salvo mostrarem a mesma bandeira. */
export const CARD_BRAND_PREFIXES: [string, RegExp][] = [
  [
    'ELO',
    /^(4011(78|79)|43(1274|8935)|45(1416|7393|763(1|2))|50(4175|6699|67[0-7]\d|9\d{3})|627780|63(6297|6368)|650\d{3}|6516\d{2}|655\d{3})/,
  ],
  ['HIPERCARD', /^(606282|3841)/],
  ['AMEX', /^3[47]/],
  ['MASTERCARD', /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/],
  ['VISA', /^4/],
]

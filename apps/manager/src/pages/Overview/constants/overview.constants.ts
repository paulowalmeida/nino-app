export const TOP_CONSUMERS_SKELETON_WIDTHS = ['92%', '74%', '58%', '43%', '31%']
export const TOP_PRODUCTS_SKELETON_WIDTHS = ['92%', '74%', '58%', '43%', '31%']
export const DAY_TALLY_SKELETON_ROWS = ['first', 'second', 'third', 'fourth']
export const PAUSE_DURATION_OPTIONS = [
  { minutes: 30, label: '30 min' },
  { minutes: 60, label: '1 hora' },
  { minutes: 180, label: '3 horas' },
  { minutes: undefined, label: 'Até eu reabrir' },
]

export const SETUP_STEPS = [
  {
    key: 'product',
    title: 'Cadastre o primeiro produto',
    hint: 'Com um produto ativo, sua loja já tem o que vender.',
    to: '../produtos/novo',
    isOptional: false,
  },
  {
    key: 'hours',
    title: 'Defina os horários de funcionamento',
    hint: 'O cliente só consegue pedir com a loja aberta.',
    to: '../unidade/horarios',
    isOptional: false,
  },
  {
    key: 'fulfillment',
    title: 'Configure entrega ou retirada',
    hint: 'Diga até onde entrega e quanto cobra, ou libere a retirada.',
    to: '../unidade/entrega',
    isOptional: false,
  },
  {
    key: 'payment',
    title: 'Escolha as formas de pagamento',
    hint: 'Marque o que você aceita na entrega ou na retirada.',
    to: '../unidade/pagamento',
    isOptional: false,
  },
  {
    key: 'brand',
    title: 'Coloque sua logo e suas cores',
    hint: 'O cliente reconhece a sua marca, não a do nino.',
    to: '../empresa/personalizar',
    isOptional: true,
  },
  {
    key: 'team',
    title: 'Convide sua equipe',
    hint: 'Balcão, cozinha e entrega, cada um com o seu acesso.',
    to: '../colaboradores',
    isOptional: true,
  },
] as const

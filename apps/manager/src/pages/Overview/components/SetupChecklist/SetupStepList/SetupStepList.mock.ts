export const setupStepListMock = [
  {
    key: 'product',
    title: 'Cadastre o primeiro produto',
    hint: 'Com um produto ativo, sua loja já tem o que vender.',
    to: '../produtos/novo',
    isOptional: false,
    isDone: false,
  },
  {
    key: 'hours',
    title: 'Defina os horários de funcionamento',
    hint: 'O cliente só consegue pedir com a loja aberta.',
    to: '../unidade/horarios',
    isOptional: false,
    isDone: true,
  },
]

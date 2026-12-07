export const setupChecklistMock = {
  steps: [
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
  ],
  extras: [
    {
      key: 'team',
      title: 'Convide sua equipe',
      hint: 'Balcão, cozinha e entrega, cada um com o seu acesso.',
      to: '../colaboradores',
      isOptional: true,
      isDone: false,
    },
  ],
  doneCount: 1,
  isReady: false,
  isPublished: false,
  storeUrl: 'http://localhost:3002/burgao' as string | undefined,
  isHidden: false,
  isPending: false,
}

export const setupChecklistUnitMock = {
  unitSlug: 'burgao',
}

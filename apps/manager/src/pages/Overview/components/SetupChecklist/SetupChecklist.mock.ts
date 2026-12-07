export const setupChecklistMock = {
  steps: [
    {
      key: 'product',
      title: 'Cadastre o primeiro produto',
      hint: 'Com um produto ativo, sua loja já tem o que vender.',
      to: '../produtos/novo',
      isDone: false,
    },
    {
      key: 'hours',
      title: 'Defina os horários de funcionamento',
      hint: 'O cliente só consegue pedir com a loja aberta.',
      to: '../unidade/horarios',
      isDone: true,
    },
  ],
  doneCount: 1,
  isComplete: false,
  isPending: false,
}

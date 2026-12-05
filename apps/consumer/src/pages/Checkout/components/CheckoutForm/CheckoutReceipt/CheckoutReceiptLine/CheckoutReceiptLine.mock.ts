export const checkoutReceiptLineMock = {
  withDetails: {
    id: 'line-1',
    quantity: 1,
    item: {
      id: 'product-1',
      name: 'X-Bacon',
      price: '28.9',
      imageUrl: null,
      modifiers: [
        { optionId: 'opt-1', name: 'Mal passado', price: '0', quantity: 1 },
        { optionId: 'opt-2', name: 'Bacon extra', price: '4', quantity: 1 },
      ],
      notes: 'Sem cebola',
    },
  },
  plain: {
    id: 'line-2',
    quantity: 2,
    item: { id: 'product-2', name: 'Refri lata', price: '6', imageUrl: null },
  },
}

import type { AccountSection } from '@custom_types/account/account-section'

/**
 * As seções da conta logada, na mesma ordem nos três lugares que as listam:
 * menu suspenso do header (desktop), gaveta do Perfil (celular) e navegação
 * da área da conta. Avisos fica fora: já tem entrada própria no sino e na
 * barra.
 *
 * `soon` não é enfeite: a seção aparece, abre, e diz o que falta.
 */
export const ACCOUNT_SECTIONS: AccountSection[] = [
  { to: 'pedidos', label: 'Pedidos', icon: 'bag' },
  { to: 'enderecos', label: 'Endereços', icon: 'map-pin' },
  { to: 'pagamento', label: 'Pagamento', icon: 'credit-card', soon: true },
  { to: 'dados', label: 'Meus dados', icon: 'user' },
  { to: 'notas', label: 'Notas fiscais', icon: 'file-text', soon: true },
]

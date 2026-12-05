/**
 * Expo-out: a curva única de todo movimento do app, para a marca se mexer
 * igual dos dois lados. Espelha o `cubic-bezier` de `styles/motion.module.css`
 * — mudou aqui, muda lá.
 */
export const EXPO_OUT_EASE = [0.16, 1, 0.3, 1] as const

/** Ease-back: espelha `--ease-back` do DS, o overshoot de `motion.land`. */
export const BACK_EASE = [0.34, 1.56, 0.64, 1] as const

type UnitLocation = {
  unitKey: string
  neighborhood: string
  city: string
  state: string
  customName?: string | null
}

const same = (left: string, right: string) =>
  left.trim().localeCompare(right.trim(), 'pt-BR', { sensitivity: 'base' }) ===
  0

/**
 * Exibe só o necessário para distinguir filiais da mesma empresa.
 * Estado e cidade repetidos não viram ruído no seletor.
 */
export const unitLocationLabel = (
  units: readonly UnitLocation[],
  unit: UnitLocation
) => {
  const sameState = units.every((candidate) =>
    same(candidate.state, unit.state)
  )
  const sameCity =
    sameState && units.every((candidate) => same(candidate.city, unit.city))
  const repeatsNeighborhood = units.some(
    (candidate) =>
      candidate.unitKey !== unit.unitKey &&
      same(candidate.neighborhood, unit.neighborhood) &&
      same(candidate.city, unit.city) &&
      same(candidate.state, unit.state)
  )

  if (sameCity) {
    return repeatsNeighborhood && unit.customName?.trim()
      ? unit.customName
      : unit.neighborhood
  }
  if (sameState) return `${unit.neighborhood} · ${unit.city}`

  return `${unit.neighborhood} · ${unit.city} · ${unit.state}`
}

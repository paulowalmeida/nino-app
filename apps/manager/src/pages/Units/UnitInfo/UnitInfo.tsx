import { useUnitsFacade } from '@pages/Units/facades/useUnitsFacade/useUnitsFacade'
import { UnitCard } from '@pages/Units/SettingsUnitDetailSection/UnitCard/UnitCard'

export const UnitInfo = () => {
  const { units } = useUnitsFacade()
  const { data: unit, isPending } = units.detail
  const { mutate: save, isPending: isSaving } = units.save
  const { mutate: setMain, isPending: isPromoting } = units.setMain
  const { mutate: changeKey, isPending: isChangingKey } = units.changeUnitKey

  return (
    <UnitCard
      unit={unit}
      isPending={isPending}
      isSaving={isSaving}
      isMain={unit?.isMain ?? false}
      isPromoting={isPromoting}
      isChangingKey={isChangingKey}
      onChangeKey={changeKey}
      onSetMain={() => unit && setMain(unit.id)}
      onSave={save}
    />
  )
}

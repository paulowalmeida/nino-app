import { ApiError } from '@nino/lib/utils/api-error'
import { SETUP_STEPS } from '@pages/Overview/constants/overview.constants'

const titleOf = (key: unknown): string | undefined =>
  SETUP_STEPS.find((step) => step.key === key)?.title

export const publishMissingSteps = (error: unknown): string[] => {
  if (!(error instanceof ApiError)) return []
  const { missing } = (error.body ?? {}) as { missing?: unknown }
  if (!Array.isArray(missing)) return []
  return missing.map(titleOf).filter((title): title is string => !!title)
}

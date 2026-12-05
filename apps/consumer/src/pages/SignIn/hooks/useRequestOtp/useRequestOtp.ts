import { useMutation } from '@tanstack/react-query'
import { useParams } from 'react-router'

import type { OtpCredentials } from '@shared/types/consumer/otp-credentials'
import { consumerAuthService } from '@shared/services/consumer-auth/consumer-auth.service'
import { resolveSlug } from '@utils/resolve-slug'

/* WHY: a loja de onde o código foi pedido veste o e-mail (logo, nome, cor). */
export const useRequestOtp = () => {
  const { slug: pathSlug } = useParams()
  const storeSlug = resolveSlug(pathSlug) ?? undefined

  return useMutation({
    mutationFn: (credentials: OtpCredentials) =>
      consumerAuthService.requestOtp(credentials, storeSlug),
  })
}

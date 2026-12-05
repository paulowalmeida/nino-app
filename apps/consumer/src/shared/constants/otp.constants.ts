export const OTP_CODE_LENGTH = 6

/* WHY: o código por telefone sai pelo WhatsApp, bloqueado na Meta até a
   empresa ser verificada (CNPJ). Em produção ele daria 503; o login e o
   cadastro de telefone ficam visíveis e inativos até isso mudar. */
export const PHONE_OTP_AVAILABLE = false

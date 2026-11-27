/**
 * Monta o link do WhatsApp com a mensagem já codificada.
 *
 * Usa api.whatsapp.com/send em vez de wa.me: o redirecionamento do wa.me troca
 * as figurinhas (emojis) por "�" antes de chegar ao WhatsApp Web.
 */
export function whatsappLink(phone, message) {
  const params = new URLSearchParams({ phone })
  if (message) params.set('text', message)
  return `https://api.whatsapp.com/send?${params}`
}

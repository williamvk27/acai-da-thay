import {
  sizes,
  toppings as toppingCatalog,
  extras as extraCatalog,
  sauces,
  messageEmojis as emoji,
  sauceEmojis,
} from '../config/store.js'
import { money } from './format.js'

/**
 * Um item do pedido guarda só as escolhas; os preços vêm sempre do cardápio atual
 * (assim uma sacola salva no navegador nunca fica com preço desatualizado).
 * @typedef {{ id?: string, size: string, toppings: string[], sauce: string, extras: string[], qty: number }} OrderItem
 */

const sizePrice = (value) => sizes.find((s) => s.value === value)?.price ?? 0
const extraPrice = (value) => extraCatalog.find((e) => e.value === value)?.price ?? 0

/** Preço de uma unidade (tamanho + adicionais). */
export const unitPrice = (item) => sizePrice(item.size) + item.extras.reduce((sum, v) => sum + extraPrice(v), 0)

/** Preço da linha (unidade × quantidade). */
export const itemTotal = (item) => unitPrice(item) * item.qty

/** Soma de todos os itens. */
export const orderTotal = (items) => items.reduce((sum, item) => sum + itemTotal(item), 0)

/** Total de unidades (2x + 1x = 3). */
export const unitCount = (items) => items.reduce((sum, item) => sum + item.qty, 0)

/** Chave que identifica açaís iguais, para somar em vez de duplicar na sacola. */
export const itemKey = (item) =>
  JSON.stringify([item.size, [...item.toppings].sort(), item.sauce, [...item.extras].sort()])

/** Lista com o item adicionado; se já houver um igual, soma a quantidade (limitada a `maxQty`). */
export function withItem(list, item, maxQty = 20) {
  const clamp = (qty) => Math.max(1, Math.min(maxQty, qty))
  const key = itemKey(item)
  const same = list.find((i) => itemKey(i) === key)
  if (same) return list.map((i) => (i === same ? { ...i, qty: clamp(i.qty + item.qty) } : i))
  return [...list, { ...item, qty: clamp(item.qty) }]
}

/** Confere se um item (ex.: vindo do navegador) ainda bate com o cardápio. */
export const isValidItem = (item) =>
  item &&
  sizes.some((s) => s.value === item.size) &&
  sauces.includes(item.sauce) &&
  Array.isArray(item.toppings) &&
  Array.isArray(item.extras) &&
  Number.isInteger(item.qty) &&
  item.qty > 0

/** Todos os acompanhamentos do cardápio estão marcados? (opção "Completo") */
export const isComplete = (list) => toppingCatalog.length > 0 && toppingCatalog.every((t) => list.includes(t))

/** Acompanhamentos em texto: "Completo" quando são todos, a lista quando são alguns, `empty` quando nenhum. */
export const toppingsText = (list, empty = 'Nenhum') =>
  isComplete(list) ? 'Completo' : list.length ? list.join(', ') : empty

/** Texto curto: "Granola, Paçoca · Leite condensado · + Nutella". */
export const itemDetails = (item) =>
  [
    toppingsText(item.toppings, 'Sem acompanhamentos'),
    item.sauce,
    item.extras.length ? `+ ${item.extras.join(', ')}` : null,
  ]
    .filter(Boolean)
    .join(' · ')

const KEYCAPS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣']
/** 1 → 1️⃣ … 9 → 9️⃣; do 10 em diante, "10." */
const itemNumber = (n) => KEYCAPS[n - 1] ?? `${n}.`

/**
 * Mensagem completa enviada pelo WhatsApp.
 * Usa *negrito* do WhatsApp e omite a linha de adicionais quando não há nenhum.
 */
export function buildOrderMessage({ storeName, items, pickup }) {
  const lines = [`${emoji.title} *NOVO PEDIDO · ${storeName}*`, '', 'Oi! Quero fazer este pedido:', '']

  items.forEach((item, index) => {
    lines.push(`*${itemNumber(index + 1)} ${emoji.cup} ${item.qty}x Açaí ${item.size}* — ${money(itemTotal(item))}`)
    lines.push(`${emoji.toppings} Acompanhamentos: ${toppingsText(item.toppings, 'nenhum')}`)
    lines.push(`${sauceEmojis[item.sauce] ?? sauceEmojis.default} Cobertura: ${item.sauce}`)
    if (item.extras.length)
      lines.push(`${emoji.extras} Adicionais: ${item.extras.map((v) => `${v} (+ ${money(extraPrice(v))})`).join(', ')}`)
    lines.push('')
  })

  lines.push('━━━━━━━━━━━━')
  lines.push(`${emoji.total} *Total do pedido: ${money(orderTotal(items))}*`)
  if (pickup) lines.push(`${emoji.pickup} ${pickup.value}`)
  lines.push('', `Pode confirmar meu pedido? ${emoji.thanks}`)
  return lines.join('\n')
}

import { useEffect, useState } from 'react'
import { isValidItem, itemKey } from '../utils/order.js'

const STORAGE_KEY = 'acai-da-thay:sacola'

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.filter(isValidItem) : []
  } catch {
    return []
  }
}

/**
 * Sacola de compras salva no navegador.
 * @param {{ maxQty?: number }} [options]
 */
export function useCart({ maxQty = 20 } = {}) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // navegador sem armazenamento (ex.: aba anônima restrita): a sacola só não persiste
    }
  }, [items])

  const clampQty = (qty) => Math.max(1, Math.min(maxQty, qty))

  /** Adiciona um item; se já existir um igual, soma a quantidade. */
  const add = (item) =>
    setItems((list) => {
      const key = itemKey(item)
      const same = list.find((i) => itemKey(i) === key)
      if (same) return list.map((i) => (i === same ? { ...i, qty: clampQty(i.qty + item.qty) } : i))
      return [...list, { ...item, id: newId(), qty: clampQty(item.qty) }]
    })

  /** Troca um item por outra versão; se ficar igual a outro item da sacola, junta os dois. */
  const replace = (id, item) =>
    setItems((list) => {
      const key = itemKey(item)
      const twin = list.find((i) => i.id !== id && itemKey(i) === key)
      if (twin)
        return list.filter((i) => i.id !== id).map((i) => (i === twin ? { ...i, qty: clampQty(i.qty + item.qty) } : i))
      return list.map((i) => (i.id === id ? { ...item, id, qty: clampQty(item.qty) } : i))
    })

  const setQty =(id, qty) => setItems((list) => list.map((i) => (i.id === id ? { ...i, qty: clampQty(qty) } : i)))
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))
  const clear = () => setItems([])

  return { items, add, replace, setQty, remove, clear }
}

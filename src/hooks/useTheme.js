import { useEffect, useState } from 'react'

/** Mesma chave usada pelo script do index.html, que aplica o tema antes de a página aparecer (sem "piscar"). */
export const THEME_KEY = 'acai-da-thay:tema'

const systemPrefersDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false

function savedTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY)
    return t === 'dark' || t === 'light' ? t : null
  } catch {
    return null
  }
}

/**
 * Tema claro/escuro.
 * Sem escolha salva, segue o celular/computador do cliente (e acompanha se ele trocar).
 * Ao clicar no botão, a escolha fica salva neste navegador.
 * @returns {{ theme: 'light' | 'dark', toggle: () => void }}
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => savedTheme() ?? (systemPrefersDark() ? 'dark' : 'light'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // acompanha o sistema enquanto o cliente não escolheu um tema
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq) return
    const onChange = (e) => {
      if (!savedTheme()) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () =>
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(THEME_KEY, next)
      } catch {
        // sem armazenamento: o tema só não fica salvo
      }
      return next
    })

  return { theme, toggle }
}

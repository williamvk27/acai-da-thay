// Ícones de interface. Usam `currentColor`, então herdam a cor do texto de onde estão.

/** Sacola de compras. `accent` colore a alça (ex.: verde-lima sobre fundo roxo). */
export function BagIcon({ className = '', accent = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M8 8.5V7a4 4 0 0 1 8 0v1.5" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M5.2 8h13.6a1 1 0 0 1 1 .92l.95 11.4A1.6 1.6 0 0 1 19.15 22H4.85a1.6 1.6 0 0 1-1.6-1.68l.95-11.4A1 1 0 0 1 5.2 8z"
        fill="currentColor"
      />
      <circle cx="8.5" cy="11.5" r="1.1" fill={accent} />
      <circle cx="15.5" cy="11.5" r="1.1" fill={accent} />
    </svg>
  )
}

const BADGE_SIZES = {
  md: { icon: 'h-6 w-6', badge: '-top-1.5 -right-2 h-[18px] min-w-[18px] text-[10px]', wrap: '' },
  sm: { icon: 'h-[18px] w-[18px]', badge: '-top-2.5 -right-2.5 h-4 min-w-4 text-[9px]', wrap: 'mr-1' },
}

/**
 * Sacola com bolinha verde mostrando um número (ex.: quantos açaís).
 * A bolinha dá um "pulinho" sempre que o número muda.
 * @param {{ count: number, size?: 'md'|'sm', className?: string }} props
 */
export function BagWithCount({ count, size = 'md', className = '' }) {
  const s = BADGE_SIZES[size]
  return (
    <span className={`relative flex flex-none ${s.wrap} ${className}`}>
      <BagIcon className={`block ${s.icon}`} accent="var(--color-lime)" />
      <span
        key={count}
        className={`absolute grid animate-pop place-items-center rounded-full border-2 border-berry bg-lime px-1 leading-none font-extrabold text-berry motion-reduce:animate-none ${s.badge}`}
      >
        {count}
      </span>
    </span>
  )
}

/** Símbolo do WhatsApp (uso permitido para indicar contato pelo WhatsApp). */
export function WhatsAppIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91a9.85 9.85 0 0 0-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23zm4.51-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"
      />
    </svg>
  )
}

/** Lua (botão do tema, no modo claro). */
export function MoonIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" fill="currentColor" />
      <circle cx="17.6" cy="5.2" r="1" fill="currentColor" opacity=".7" />
      <circle cx="20.4" cy="9" r=".7" fill="currentColor" opacity=".55" />
    </svg>
  )
}

/** Sol (botão do tema, no modo escuro). */
export function SunIcon({ className = '' }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.6" fill="currentColor" />
      {rays.map((a) => (
        <rect key={a} x="11" y="1.6" width="2" height="3.6" rx="1" fill="currentColor" transform={`rotate(${a} 12 12)`} />
      ))}
    </svg>
  )
}

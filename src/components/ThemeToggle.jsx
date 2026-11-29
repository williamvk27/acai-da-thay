import { MoonIcon, SunIcon } from '../icons/ui.jsx'

/**
 * Botão redondo de trocar o tema. Mostra a lua no modo claro (vai para o escuro) e o sol no escuro.
 * O ícone gira ao trocar (a `key` reinicia a animação).
 * @param {{ theme: 'light' | 'dark', onToggle: () => void, className?: string }} props
 */
export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={dark}
      aria-label={dark ? 'Usar modo claro' : 'Usar modo escuro'}
      title={dark ? 'Modo claro' : 'Modo escuro'}
      className={`grid h-[42px] w-[42px] flex-none cursor-pointer place-items-center rounded-full border border-white/25 bg-white/10 p-0 text-lime [transition:background-color_.15s] hover:bg-white/20 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-lime mobile:h-[38px] mobile:w-[38px] xs:h-[34px] xs:w-[34px] ${className}`}
    >
      <span key={theme} className="flex animate-theme-spin motion-reduce:animate-none">
        {dark ? <SunIcon className="h-[21px] w-[21px] xs:h-[18px] xs:w-[18px]" /> : <MoonIcon className="h-[19px] w-[19px] xs:h-4 xs:w-4" />}
      </span>
    </button>
  )
}

import Logo from './Logo.jsx'

/**
 * Cabeçalho com marca e botão de chamada.
 *
 * A marca pode ser montada de 3 jeitos:
 * - `logoSrc`: imagem do logo completo (ícone + nome). Substitui ícone e textos.
 * - `iconSrc`: imagem só do ícone, com nome/tagline em texto ao lado.
 * - nenhum dos dois: selo com a letra `logoLetter` + textos (visual original).
 *
 * `tools`: elementos extras à esquerda do botão (ex.: botão de tema claro/escuro).
 *
 * @param {{ logoSrc?: string, iconSrc?: string, logoAlt?: string, logoLetter?: string, name: string,
 *           highlight?: string, tagline?: string, cta?: { label: string, href: string },
 *           tools?: React.ReactNode }} props
 */
export default function Header({ logoSrc, iconSrc, logoAlt, logoLetter, name, highlight, tagline, cta, tools }) {
  const alt = logoAlt ?? [name, highlight].filter(Boolean).join(' ')

  return (
    <header className="flex items-center justify-between bg-berry px-[max(22px,calc((100vw_-_1080px)/2))] py-[18px] text-white mobile:px-[18px] mobile:py-[15px]">
      {logoSrc ? (
        <img src={logoSrc} alt={alt} className="block h-[64px] w-auto mobile:h-[52px]" />
      ) : (
        <div className="flex items-center gap-[11px] font-extrabold tracking-[.03em]">
          {iconSrc ? (
            <img src={iconSrc} alt="" aria-hidden="true" className="block h-[50px] w-auto" />
          ) : (
            <Logo letter={logoLetter} />
          )}
          <div>
            {name}
            {highlight && (
              <>
                {' '}
                <span className="text-lime">{highlight}</span>
              </>
            )}
            {tagline && (
              <small className="block text-[11px] font-medium tracking-[.1em] text-[#e4cddb]">{tagline}</small>
            )}
          </div>
        </div>
      )}
      {(cta || tools) && (
        <div className="flex items-center gap-[10px] xs:gap-2">
          {tools}
          {cta && (
            <a
              href={cta.href}
              className="rounded-[24px] bg-lime px-4 py-[11px] text-[13px] font-extrabold text-berry no-underline xs:px-[11px] xs:py-[9px] xs:text-[11px]"
            >
              {cta.label}
            </a>
          )}
        </div>
      )}
    </header>
  )
}

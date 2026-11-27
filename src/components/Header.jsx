import Logo from './Logo.jsx'

/**
 * Cabeçalho com marca e botão de chamada.
 * @param {{ logoLetter?: string, name: string, highlight?: string, tagline?: string, cta?: { label: string, href: string } }} props
 */
export default function Header({ logoLetter, name, highlight, tagline, cta }) {
  return (
    <header className="flex items-center justify-between bg-berry px-[max(22px,calc((100vw_-_1080px)/2))] py-[18px] text-white mobile:px-[18px] mobile:py-[15px]">
      <div className="flex items-center gap-[11px] font-extrabold tracking-[.03em]">
        <Logo letter={logoLetter} />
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
      {cta && (
        <a
          href={cta.href}
          className="rounded-[24px] bg-lime px-4 py-[11px] text-[13px] font-extrabold text-berry no-underline xs:px-[11px] xs:py-[9px] xs:text-[11px]"
        >
          {cta.label}
        </a>
      )}
    </header>
  )
}

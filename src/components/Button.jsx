const base =
  'flex w-full cursor-pointer items-center justify-center rounded-xl border-0 p-[14px] font-sans text-[14px] leading-[normal] font-extrabold no-underline [transition:transform_.15s,filter_.15s] hover:[transform:translateY(-1px)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px]'

const variants = {
  primary: 'bg-lime text-[#26300e] hover:[filter:brightness(.96)] focus-visible:outline-berry',
  secondary: 'bg-berry dark:bg-berry2 text-white hover:[filter:brightness(1.15)] focus-visible:outline-lime',
}

/**
 * Botão de ação. Com `href` vira link; sem `href` é um <button>.
 * `icon` aparece à esquerda do texto (use ícones de ~18px para não mudar a altura do botão).
 * `iconClassName` vai no espaço do ícone (ex.: "@max-[188px]/btn:hidden" esconde o ícone quando a área interna do botão, sem o padding, tem menos de 188px).
 * @param {{ variant?: 'primary'|'secondary', href?: string, external?: boolean, icon?: React.ReactNode,
 *           iconClassName?: string, className?: string }} props
 */
export default function Button({
  variant = 'primary',
  href,
  external = false,
  icon,
  iconClassName = '',
  className = '',
  children,
  ...rest
}) {
  // @container/btn: o ícone pode se esconder conforme a largura do próprio botão (ver iconClassName)
  const classes = `${base} ${variants[variant]} ${icon ? '@container/btn' : ''} ${className}`
  // o texto fica sempre num <span>, com ou sem ícone (mesma estrutura em todos os botões)
  const content = (
    <>
      {icon && <span className={`-my-1 mr-2 flex flex-none ${iconClassName}`}>{icon}</span>}
      <span>{children}</span>
    </>
  )

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}

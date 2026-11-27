const base =
  'flex w-full cursor-pointer items-center justify-center rounded-xl border-0 p-[14px] font-sans text-[14px] leading-[normal] font-extrabold no-underline [transition:transform_.15s,filter_.15s] hover:[transform:translateY(-1px)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px]'

const variants = {
  primary: 'bg-lime text-[#26300e] hover:[filter:brightness(.96)] focus-visible:outline-berry',
  secondary: 'bg-berry text-white hover:[filter:brightness(1.15)] focus-visible:outline-lime',
}

/**
 * Botão de ação. Com `href` vira link; sem `href` é um <button>.
 * @param {{ variant?: 'primary'|'secondary', href?: string, external?: boolean, className?: string }} props
 */
export default function Button({ variant = 'primary', href, external = false, className = '', children, ...rest }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

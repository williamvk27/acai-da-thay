/** Caixa branca com borda e sombra, base do formulário e do resumo. */
export default function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag
      className={`rounded-[18px] border border-line bg-surface shadow-[0_10px_35px_#35172a0c] ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

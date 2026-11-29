/**
 * Grade responsiva para opções.
 * columns=3 → 3 colunas (2 no celular); columns=2 → 2 colunas. Ambas viram 1 coluna em telas ≤ 380px.
 * @param {{ columns?: 2|3, children: React.ReactNode }} props
 */
export default function OptionGrid({ columns = 2, children }) {
  const layout =
    columns === 3 ? 'grid-cols-3 gap-[10px] mobile:grid-cols-2' : 'grid-cols-2 gap-2 mobile:grid-cols-2'
  // @container: os cartões se adaptam à largura da grade (ex.: ícones compactos quando ela é estreita)
  return <div className={`@container/grid grid ${layout} xs:grid-cols-1`}>{children}</div>
}

import Card from './Card.jsx'
import SummaryRow from './SummaryRow.jsx'
import Button from './Button.jsx'

/**
 * Painel com o resumo, total e botão de envio.
 * O conteúdo pode vir por `rows` (linhas rótulo/valor), por `children` (ex.: itens da sacola) ou pelos dois.
 * @param {{ id?: string, title?: string, rows?: {label: string, value: string}[], children?: React.ReactNode,
 *           totalLabel?: string, total: string, action: { label: string, href: string },
 *           notice?: string, contact?: { label: string, value: string },
 *           secondaryAction?: { label: string, onClick: () => void }, className?: string }} props
 */
export default function OrderSummary({
  id,
  title = 'Resumo do pedido',
  rows = [],
  children,
  totalLabel = 'Total do pedido',
  total,
  action,
  notice,
  contact,
  secondaryAction,
  className = '',
}) {
  return (
    <Card as="aside" id={id} aria-live="polite" className={`sticky top-4 scroll-mt-4 p-[21px] mobile:static ${className}`}>
      <h2 className="mx-0 mt-0 mb-4 font-oswald text-[23px] font-semibold text-berry mobile:text-[21px]">{title}</h2>
      {children}
      {rows.map((row) => (
        <SummaryRow key={row.label} {...row} />
      ))}
      <div className="flex items-center justify-between pt-4 pb-[13px] font-extrabold text-berry">
        <span>{totalLabel}</span>
        <output className="text-[22px]">{total}</output>
      </div>
      <Button href={action.href} external>
        {action.label}
      </Button>
      {notice && <p className="mt-3 mb-0 text-center text-[11px] leading-[1.5] text-muted">{notice}</p>}
      {contact && (
        <p className="mt-[14px] mb-0 text-center text-[12px] text-muted">
          {contact.label} <b className="text-berry">{contact.value}</b>
        </p>
      )}
      {secondaryAction && (
        <p className="mt-2 mb-0 text-center">
          <button
            type="button"
            onClick={secondaryAction.onClick}
            className="cursor-pointer border-0 bg-transparent p-1 text-[12px] font-bold text-muted underline underline-offset-2 hover:text-berry"
          >
            {secondaryAction.label}
          </button>
        </p>
      )}
    </Card>
  )
}

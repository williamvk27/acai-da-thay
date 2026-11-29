import Card from './Card.jsx'
import SummaryRow from './SummaryRow.jsx'
import Button from './Button.jsx'

/**
 * Painel com o resumo, total e botão de envio.
 * O conteúdo pode vir por `rows` (linhas rótulo/valor), por `children` (ex.: itens da sacola) ou pelos dois.
 * @param {{ id?: string, title?: string, titleIcon?: React.ReactNode, rows?: {label: string, value: string}[],
 *           children?: React.ReactNode, totalLabel?: string, total: string,
 *           action: { label: string, href: string, icon?: React.ReactNode, iconClassName?: string, className?: string,
 *                     onClick?: (e: React.MouseEvent) => void },
 *           notice?: string, contact?: { label: string, value: string },
 *           secondaryAction?: { label: string, onClick: () => void },
 *           beforeAction?: React.ReactNode (ex.: um aviso logo acima do botão de envio), className?: string }} props
 */
export default function OrderSummary({
  id,
  title = 'Resumo do pedido',
  titleIcon,
  rows = [],
  children,
  totalLabel = 'Total do pedido',
  total,
  action,
  notice,
  contact,
  secondaryAction,
  beforeAction,
  className = '',
}) {
  return (
    <Card as="aside" id={id} aria-live="polite" className={`sticky top-4 scroll-mt-4 p-[21px] mobile:static ${className}`}>
      <h2 className="mx-0 mt-0 mb-4 flex items-center gap-2 font-oswald text-[23px] font-semibold text-brand mobile:text-[21px]">
        {titleIcon}
        {title}
      </h2>
      {children}
      {rows.map((row) => (
        <SummaryRow key={row.label} {...row} />
      ))}
      <div className="flex items-center justify-between pt-4 pb-[13px] font-extrabold text-brand">
        <span>{totalLabel}</span>
        <output className="text-[22px]">{total}</output>
      </div>
      {beforeAction}
      <Button
        href={action.href}
        icon={action.icon}
        iconClassName={action.iconClassName}
        className={action.className}
        onClick={action.onClick}
        external
      >
        {action.label}
      </Button>
      {notice && <p className="mt-3 mb-0 text-center text-[11px] leading-[1.5] text-muted">{notice}</p>}
      {contact && (
        <p className="mt-[14px] mb-0 text-center text-[12px] text-muted">
          {contact.label} <b className="text-brand">{contact.value}</b>
        </p>
      )}
      {secondaryAction && (
        <p className="mt-2 mb-0 text-center">
          <button
            type="button"
            onClick={secondaryAction.onClick}
            className="cursor-pointer border-0 bg-transparent p-1 text-[12px] font-bold text-muted underline underline-offset-2 hover:text-brand"
          >
            {secondaryAction.label}
          </button>
        </p>
      )}
    </Card>
  )
}

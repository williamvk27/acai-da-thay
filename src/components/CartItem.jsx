import QuantityStepper from './QuantityStepper.jsx'

const linkButton =
  'cursor-pointer border-0 bg-transparent p-1 text-[12px] font-bold text-brand2 underline underline-offset-2 hover:text-brand'

/**
 * Linha de um item na sacola.
 * @param {{ title: string, details?: string, price: string, qty: number, maxQty?: number, active?: boolean,
 *           onQtyChange: (qty: number) => void, onEdit?: () => void, onRemove: () => void }} props
 */
export default function CartItem({ title, details, price, qty, maxQty, active = false, onQtyChange, onEdit, onRemove }) {
  return (
    <div
      className={`border-b border-line-soft py-3 ${active ? '-mx-[9px] rounded-[10px] border-b-transparent bg-soft px-[9px] shadow-[0_0_0_2px_var(--color-ring)]' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <strong className="text-[14px] text-ink">{title}</strong>
          {active && <span className="ml-2 text-[11px] font-extrabold tracking-[.08em] text-brand2 uppercase">editando</span>}
          {details && <p className="mt-1 mb-0 text-[12px] leading-[1.45] text-muted">{details}</p>}
        </div>
        <strong className="text-[14px] whitespace-nowrap text-brand">{price}</strong>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <QuantityStepper size="sm" value={qty} max={maxQty} onChange={onQtyChange} label={`Quantidade de ${title}`} />
        <div className="flex gap-2">
          {onEdit && !active && (
            <button type="button" onClick={onEdit} className={linkButton}>
              Editar
            </button>
          )}
          <button type="button" onClick={onRemove} className={linkButton}>
            Remover
          </button>
        </div>
      </div>
    </div>
  )
}

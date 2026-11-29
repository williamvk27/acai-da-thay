import { BagWithCount } from '../icons/ui.jsx'

/**
 * Barra fixa no rodapé (só no celular) com o resumo da sacola.
 * @param {{ count: number, total: string, href: string, label?: string }} props
 */
export default function MobileCartBar({ count, total, href, label = 'VER PEDIDO' }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 hidden items-center justify-between gap-3 bg-berry px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] text-white shadow-[0_-6px_20px_#35172a26] mobile:flex">
      <span className="flex items-center gap-3 text-[14px] font-extrabold">
        <BagWithCount count={count} className="text-white" />
        <span>
          {count} {count === 1 ? 'açaí' : 'açaís'} <span className="text-[#cbe282]">·</span> {total}
        </span>
      </span>
      <a
        href={href}
        className="rounded-[24px] bg-lime px-4 py-[11px] text-[13px] font-extrabold text-berry no-underline"
      >
        {label}
      </a>
    </div>
  )
}

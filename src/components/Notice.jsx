/**
 * Aviso em destaque (fundo verde-claro), com ação opcional.
 * @param {{ children: React.ReactNode, action?: { label: string, onClick: () => void }, className?: string }} props
 */
export default function Notice({ children, action, className = '' }) {
  return (
    <div
      role="status"
      className={`flex items-center justify-between gap-3 rounded-[10px] bg-[#f8faee] px-3 py-[10px] text-[12px] leading-[1.45] text-[#4d5e22] ${className}`}
    >
      <p className="m-0">{children}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="flex-none cursor-pointer border-0 bg-transparent p-1 text-[12px] font-bold whitespace-nowrap text-berry underline underline-offset-2"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}

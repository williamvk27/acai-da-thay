const base = 'rounded-[10px] bg-[#f8faee] px-3 py-[10px] text-[12px] leading-[1.45] text-[#4d5e22]'

/**
 * Aviso em destaque (fundo verde-claro).
 * - `action`: um link de ação ao lado do texto (ex.: "Cancelar edição").
 * - `actions`: várias ações, como botões embaixo do texto (ex.: uma pergunta com duas respostas).
 * @param {{ children: React.ReactNode, action?: { label: string, onClick: () => void },
 *           actions?: { label: string, onClick: () => void, primary?: boolean }[], className?: string }} props
 */
export default function Notice({ children, action, actions, className = '' }) {
  if (actions?.length) {
    return (
      <div role="alert" className={`${base} ${className}`}>
        <p className="m-0">{children}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className={
                a.primary
                  ? 'cursor-pointer rounded-lg border-0 bg-berry px-3 py-[7px] text-[12px] font-extrabold text-white hover:[filter:brightness(1.15)]'
                  : 'cursor-pointer rounded-lg border border-line bg-white px-3 py-[6px] text-[12px] font-bold text-berry hover:bg-[#faf5f9]'
              }
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div role="status" className={`flex items-center justify-between gap-3 ${base} ${className}`}>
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

/**
 * Bloco numerado do formulário.
 * @param {{ step: number|string, title: string, hint?: string, children: React.ReactNode }} props
 */
export default function FormSection({ step, title, hint, children }) {
  return (
    <section className="mb-[22px] border-b border-line pb-[22px] last:m-0 last:border-b-0 last:p-0">
      <div className="mb-[14px] flex items-center gap-[11px]">
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[#f1e5ee] text-[13px] font-extrabold text-berry">
          {step}
        </span>
        <div>
          <h2 className="m-0 text-[17px] font-bold text-berry">{title}</h2>
          {hint && <p className="mt-[3px] mb-0 text-[12px] text-muted">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

/**
 * Bloco numerado do formulário.
 * `aside` aparece à direita do título (ex.: uma ilustração). Ele usa margem negativa
 * para não aumentar a altura do cabeçalho — use algo com até ~46px de altura.
 * `asideClassName` vai no espaço do `aside` (ex.: "max-[360px]:hidden" para escondê-lo em telas estreitas).
 * `hintClassName` muda o estilo da instrução (ex.: vermelho num aviso); trocar `hintKey` reinicia a animação dela.
 * @param {{ step: number|string, title: string, hint?: string, hintClassName?: string, hintKey?: React.Key,
 *           aside?: React.ReactNode, asideClassName?: string, children: React.ReactNode }} props
 */
export default function FormSection({
  step,
  title,
  hint,
  hintClassName = '',
  hintKey,
  aside,
  asideClassName = '',
  children,
}) {
  return (
    <section className="mb-[22px] border-b border-line pb-[22px] last:m-0 last:border-b-0 last:p-0">
      <div className="mb-[14px] flex items-center gap-[11px]">
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-chip text-[13px] font-extrabold text-brand">
          {step}
        </span>
        <div>
          <h2 className="m-0 text-[17px] font-bold text-brand">{title}</h2>
          {hint && (
            <p key={hintKey} className={`mt-[3px] mb-0 text-[12px] text-muted ${hintClassName}`}>
              {hint}
            </p>
          )}
        </div>
        {aside && (
          <div className={`glow-dark pointer-events-none -my-[6px] ml-auto flex flex-none ${asideClassName}`}>{aside}</div>
        )}
      </div>
      {children}
    </section>
  )
}

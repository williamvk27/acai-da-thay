const sizes = {
  // no celular os botões − e + ficam mais estreitos para sobrar espaço no botão ao lado
  md: { box: 'h-[47px]', button: 'w-11 text-[20px] mobile:w-9', value: 'min-w-8 text-[15px]' },
  sm: { box: 'h-8', button: 'w-8 text-[16px]', value: 'min-w-6 text-[13px]' },
}

/**
 * Seletor de quantidade com botões − e +.
 * @param {{ value: number, onChange: (value: number) => void, min?: number, max?: number, size?: 'md'|'sm', label?: string }} props
 */
export default function QuantityStepper({ value, onChange, min = 1, max = 20, size = 'md', label = 'Quantidade' }) {
  const s = sizes[size]
  const buttonClass = `${s.button} grid h-full cursor-pointer place-items-center border-0 bg-transparent font-extrabold text-berry hover:bg-[#faf5f9] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-[3px] focus-visible:outline-offset-[-3px] focus-visible:outline-lime`

  return (
    <div
      role="group"
      aria-label={label}
      className={`${s.box} inline-flex flex-none items-center overflow-hidden rounded-xl border-[1.5px] border-line bg-white`}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <output aria-live="polite" className={`${s.value} text-center font-extrabold text-ink`}>
        {value}
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  )
}

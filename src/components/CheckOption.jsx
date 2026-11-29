import { useEffect, useRef } from 'react'
import { money } from '../utils/format.js'

/**
 * Caixa de seleção múltipla. Mostra "+ R$ x" quando recebe `price`.
 * Com `icon`, mostra a ilustração entre a caixa e o texto; ela dá um "pulinho" ao marcar.
 * O ícone usa margem negativa para o cartão manter a mesma altura de quando não tem ícone.
 * - `indeterminate`: caixa com traço (–), para "parte marcada" (ex.: opção "Completo" com só alguns itens).
 * - `iconDelay`: atraso do pulinho em segundos (ex.: para uma cascata quando vários são marcados juntos).
 * - `className`: classes extras do cartão (ex.: "col-span-full" para ocupar a linha toda).
 * @param {{ name: string, value: string, label?: React.ReactNode, price?: number, icon?: React.ReactNode,
 *           checked: boolean, indeterminate?: boolean, iconDelay?: number, className?: string,
 *           onChange: (value: string, checked: boolean) => void }} props
 */
export default function CheckOption({
  name,
  value,
  label = value,
  price,
  icon,
  checked,
  indeterminate = false,
  iconDelay = 0,
  className = '',
  onChange,
}) {
  const inputRef = useRef(null)
  // `indeterminate` só existe como propriedade do elemento (não há atributo HTML para ele)
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <label
      className={`@container/card flex min-h-10 cursor-pointer items-center gap-[9px] rounded-[10px] border border-line px-[11px] py-[9px] text-[13px] has-[input:checked]:border-ok-line has-[input:checked]:bg-ok-bg ${icon ? '@max-[420px]/grid:gap-[6px] @max-[420px]/grid:px-[9px]' : ''} ${className}`}
    >
      <input
        ref={inputRef}
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(value, e.target.checked)}
        className="peer m-0 h-[17px] w-[17px] flex-none accent-berry dark:accent-brand"
      />
      {icon && (
        <span
          className="glow-dark pointer-events-none -my-[3px] block h-[26px] w-[26px] flex-none peer-checked:animate-pop motion-reduce:animate-none @max-[420px]/grid:my-0 @max-[420px]/grid:h-5 @max-[420px]/grid:w-5"
          style={iconDelay ? { animationDelay: `${iconDelay}s` } : undefined}
        >
          {icon}
        </span>
      )}
      {price == null ? (
        <span className="leading-[1.3] peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
          {label}
        </span>
      ) : (
        // Nome + preço lado a lado; em cartões estreitos o preço desce para baixo do nome (nunca é cortado)
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2 peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime @max-[220px]/card:flex-col @max-[220px]/card:items-start @max-[220px]/card:gap-0">
          <span className="leading-[1.3]">{label}</span>
          <b className="text-[11px] font-bold whitespace-nowrap text-brand2">+ {money(price)}</b>
        </span>
      )}
    </label>
  )
}

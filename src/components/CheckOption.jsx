import { money } from '../utils/format.js'

/**
 * Caixa de seleção múltipla. Mostra "+ R$ x" quando recebe `price`.
 * Com `icon`, mostra a ilustração entre a caixa e o texto; ela dá um "pulinho" ao marcar.
 * O ícone usa margem negativa para o cartão manter a mesma altura de quando não tem ícone.
 * @param {{ name: string, value: string, label?: string, price?: number, icon?: React.ReactNode,
 *           checked: boolean, onChange: (value: string, checked: boolean) => void }} props
 */
export default function CheckOption({ name, value, label = value, price, icon, checked, onChange }) {
  return (
    <label
      className={`@container/card flex min-h-10 cursor-pointer items-center gap-[9px] rounded-[10px] border border-line px-[11px] py-[9px] text-[13px] has-[input:checked]:border-[#9fb747] has-[input:checked]:bg-[#f8faee] ${icon ? '@max-[420px]/grid:gap-[6px] @max-[420px]/grid:px-[9px]' : ''}`}
    >
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(value, e.target.checked)}
        className="peer m-0 h-[17px] w-[17px] flex-none accent-berry"
      />
      {icon && (
        <span className="pointer-events-none -my-[3px] block h-[26px] w-[26px] flex-none peer-checked:animate-pop motion-reduce:animate-none @max-[420px]/grid:my-0 @max-[420px]/grid:h-5 @max-[420px]/grid:w-5">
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
          <b className="text-[11px] font-bold whitespace-nowrap text-berry2">+ {money(price)}</b>
        </span>
      )}
    </label>
  )
}

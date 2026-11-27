import { money } from '../utils/format.js'

/**
 * Caixa de seleção múltipla. Mostra "+ R$ x" quando recebe `price`.
 * @param {{ name: string, value: string, label?: string, price?: number, checked: boolean, onChange: (value: string, checked: boolean) => void }} props
 */
export default function CheckOption({ name, value, label = value, price, checked, onChange }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-[9px] rounded-[10px] border border-line px-[11px] py-[9px] text-[13px] has-[input:checked]:border-[#9fb747] has-[input:checked]:bg-[#f8faee]">
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(value, e.target.checked)}
        className="peer m-0 h-[17px] w-[17px] flex-none accent-berry"
      />
      <span className="leading-[1.3] peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
        {label}
      </span>
      {price != null && (
        <b className="ml-auto text-[11px] font-bold whitespace-nowrap text-berry2">+ {money(price)}</b>
      )}
    </label>
  )
}

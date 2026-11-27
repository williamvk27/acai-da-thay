import { money } from '../utils/format.js'

/**
 * Cartão de escolha única (radio) com rótulo e preço.
 * @param {{ name: string, value: string, label?: string, price?: number, checked: boolean, onChange: (value: string) => void }} props
 */
export default function SizeOption({ name, value, label = value, price, checked, onChange }) {
  return (
    <label className="relative">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer absolute inset-0 cursor-pointer opacity-0"
      />
      <span className="flex cursor-pointer items-center justify-between gap-[6px] rounded-xl border-[1.5px] border-line px-[13px] py-3 [transition:.15s] peer-checked:border-berry peer-checked:bg-[#faf5f9] peer-checked:shadow-[0_0_0_2px_#5b17471a] peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
        <b className="text-[14px] text-berry">{label}</b>
        {price != null && <small className="text-[12px] font-extrabold text-[#62772d]">{money(price)}</small>}
      </span>
    </label>
  )
}

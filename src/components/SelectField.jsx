/**
 * Lista suspensa simples.
 * @param {{ id: string, label: string, options: (string|{value: string, label?: string})[], value: string, onChange: (value: string) => void }} props
 */
export default function SelectField({ id, label, options, value, onChange }) {
  return (
    <select
      id={id}
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-[10px] border-[1.5px] border-line bg-surface px-[13px] py-3 font-sans text-[14px] leading-[normal] font-medium text-ink focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-lime"
    >
      {options.map((option) => {
        const { value: v, label: l = v } = typeof option === 'string' ? { value: option } : option
        return (
          <option key={v} value={v}>
            {l}
          </option>
        )
      })}
    </select>
  )
}

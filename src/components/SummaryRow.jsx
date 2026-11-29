/** Linha "rótulo — valor" do resumo. */
export default function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-line-soft py-2 text-[13px] text-muted">
      <span>{label}</span>
      <strong className="text-right text-ink">{value}</strong>
    </div>
  )
}

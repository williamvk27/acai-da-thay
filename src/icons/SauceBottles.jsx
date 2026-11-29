// Três frascos de calda lado a lado (versões genéricas, sem marca), no estilo dos outros ícones.
// Os frascos balançam de leve; o da calda escolhida dá um "pulinho" quando é selecionado.

// Cores de cada calda: tampa, rótulo e a calda escorrendo no rótulo.
const BOTTLES = [
  { sauce: 'Leite condensado', cap: '#F4F1EA', capStroke: '#B9B09F', label: '#F2D98C', drip: '#FFF8E6', stroke: '#C9A84A' },
  { sauce: 'Calda de chocolate', cap: '#5A2E1E', capStroke: '#3A1C12', label: '#6B3A22', drip: '#A0613A', stroke: '#3A1C12' },
  { sauce: 'Calda de morango', cap: '#C8202C', capStroke: '#8E1219', label: '#D9343F', drip: '#F48A93', stroke: '#8E1219' },
]
const CENTERS = [22, 60, 98]

function bottlePath(cx) {
  return `M${cx - 14} 36Q${cx - 14} 25 ${cx - 6} 21L${cx - 6} 17L${cx + 6} 17L${cx + 6} 21Q${cx + 14} 25 ${cx + 14} 36L${cx + 14} 85Q${cx + 14} 91 ${cx + 8} 91L${cx - 8} 91Q${cx - 14} 91 ${cx - 14} 85Z`
}

function dripPath(cx, top) {
  // faixa de calda no topo do rótulo, com gotas escorrendo
  const l = cx - 14
  return `M${l} ${top}h28v5q-2.5 5-5 0q-2.2 7-4.6 0q-2.4 4-4.8 0q-2.4 8-4.8 0q-2.4 4-4.8 0q-2.2 6-4 0z`
}

/** @param {{ selected?: string, className?: string }} props */
export default function SauceBottles({ selected, className = '' }) {
  return (
    <svg viewBox="0 0 120 94" className={className} aria-hidden="true" focusable="false">
      {BOTTLES.map((b, i) => {
        const cx = CENTERS[i]
        const isSelected = selected === b.sauce
        return (
          <g key={b.sauce} className="animate-cup-bob motion-reduce:animate-none" style={{ animationDelay: `${i * 0.45}s` }}>
            {/* a `key` muda quando esta calda é escolhida, o que dispara o pulinho uma vez */}
            <g
              key={isSelected ? 'escolhida' : 'parada'}
              className={
                isSelected
                  ? 'animate-hop [transform-box:fill-box] [transform-origin:50%_100%] motion-reduce:animate-none'
                  : ''
              }
            >
              {/* tampa */}
              <rect x={cx - 7.5} y="3" width="15" height="15" rx="3.5" fill={b.cap} stroke={b.capStroke} strokeWidth="1.8" />
              <path d={`M${cx - 3.5} 6v9M${cx} 6v9M${cx + 3.5} 6v9`} stroke={b.capStroke} strokeWidth="1" opacity=".45" />
              {/* frasco */}
              <path d={bottlePath(cx)} fill="#FBFAF7" />
              {/* rótulo com a calda escorrendo */}
              <rect x={cx - 14} y="47" width="28" height="31" fill={b.label} />
              <path d={dripPath(cx, 47)} fill={b.drip} />
              <path d={`M${cx - 8} 70h16`} stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" />
              {/* contorno e brilho */}
              <path d={bottlePath(cx)} fill="none" stroke="#C9C2CE" strokeWidth="2" strokeLinejoin="round" />
              <path d={`M${cx - 9.5} 34v8M${cx - 9.5} 81v4`} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

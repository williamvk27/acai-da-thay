import { useId } from 'react'

// Três copos de açaí (dois atrás, um na frente), no estilo dos outros ícones.
// Ao aparecer, o açaí sobe e enche os copos; depois eles balançam de leve.
// Para encher de novo (ex.: ao trocar o tamanho), mude a `key` do componente.

const CUPS = [
  { cx: 33, top: 26, bottom: 82, wTop: 36, wBot: 27, fillDelay: 0.15 },
  { cx: 87, top: 26, bottom: 82, wTop: 36, wBot: 27, fillDelay: 0.3 },
  { cx: 60, top: 12, bottom: 90, wTop: 46, wBot: 33, fillDelay: 0 },
]

function cupPath({ cx, top, bottom, wTop, wBot }) {
  const r = 4
  const tl = cx - wTop / 2
  const tr = cx + wTop / 2
  const bl = cx - wBot / 2
  const br = cx + wBot / 2
  return `M${tl} ${top} L${tr} ${top} L${br} ${bottom - r} Q${br} ${bottom} ${br - r} ${bottom} L${bl + r} ${bottom} Q${bl} ${bottom} ${bl} ${bottom - r} Z`
}

/** @param {{ className?: string }} props */
export default function AcaiCups({ className = '' }) {
  // useId pode trazer caracteres como ":" ou "«»", que quebram o url(#...) do clipPath
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <svg viewBox="0 0 120 94" className={className} aria-hidden="true" focusable="false">
      {CUPS.map((cup, i) => {
        const d = cupPath(cup)
        const fillY = cup.top + (cup.bottom - cup.top) * 0.13
        const left = cup.cx - cup.wTop / 2
        const clip = `copo-${id}-${i}`
        return (
          <g key={i} className="animate-cup-bob motion-reduce:animate-none" style={{ animationDelay: `${i * 0.45}s` }}>
            <defs>
              <clipPath id={clip}>
                <path d={d} />
              </clipPath>
            </defs>
            {/* copo transparente */}
            <path d={d} fill="#fff" fillOpacity=".6" />
            {/* açaí (sobe de baixo para cima) */}
            <g clipPath={`url(#${clip})`}>
              {/* o açaí começa abaixo do copo (distância em unidades do SVG) e sobe até o nível final */}
              <g
                className="animate-cup-fill motion-reduce:animate-none"
                style={{ animationDelay: `${cup.fillDelay}s`, '--cup-fill-from': `${cup.bottom - fillY + 4}px` }}
              >
                <rect x={left} y={fillY} width={cup.wTop} height={cup.bottom - fillY} fill="#5B1A4A" />
                <rect
                  x={left}
                  y={fillY + (cup.bottom - fillY) * 0.6}
                  width={cup.wTop}
                  height={(cup.bottom - fillY) * 0.4}
                  fill="#45103C"
                  opacity=".6"
                />
                <ellipse cx={cup.cx} cy={fillY} rx={cup.wTop / 2 - 1.5} ry="3.2" fill="#8A3577" />
                <g fill="#2E0827" opacity=".45">
                  <circle cx={cup.cx - 6} cy={fillY + 14} r="1.2" />
                  <circle cx={cup.cx + 7} cy={fillY + 24} r="1" />
                  <circle cx={cup.cx - 2} cy={fillY + 36} r="1.2" />
                </g>
              </g>
            </g>
            {/* contorno, borda e brilho do plástico */}
            <path d={d} fill="none" stroke="#B8A9C4" strokeWidth="2" strokeLinejoin="round" />
            <ellipse
              cx={cup.cx}
              cy={cup.top}
              rx={cup.wTop / 2 + 1}
              ry="3.4"
              fill="#fff"
              fillOpacity=".7"
              stroke="#B8A9C4"
              strokeWidth="2"
            />
            <path
              d={`M${cup.cx - cup.wTop / 2 + 5} ${cup.top + 9} L${cup.cx - cup.wBot / 2 + 4} ${cup.bottom - 9}`}
              stroke="#fff"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity=".75"
            />
          </g>
        )
      })}
    </svg>
  )
}

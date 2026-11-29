import { useId } from 'react'

// Ilustração do passo 2 (acompanhamentos): pote de jujubas, tigelas de granulado colorido
// e de chocobol e colher de pau com granola — no estilo dos outros ícones.
// O pote balança e a colher mexe; para dar um "pulinho", mude a `key` de quem envolve o componente.

const SPRINKLE_COLORS = ['#E85D8A', '#F5C542', '#4FA3E0', '#7BC043', '#F08A3C', '#B36AD6']
const SPRINKLES = [
  [17, 53, 30], [24, 50, -40], [31, 48, 70], [38, 49, -15], [45, 51, 45], [51, 54, -60],
  [21, 56, 80], [28, 54, 20], [35, 53, -35], [42, 55, 85], [48, 57, 10], [14, 57, -20],
]
const CHOCOBOLS = [
  [96, 54], [103, 51], [110, 50], [117, 51], [124, 54], [100, 57], [107, 55], [114, 55], [121, 57],
]
const JELLIES = [
  [60, 52, '#E8414F'], [70, 53, '#F5C542'], [65, 44, '#5CB85C'], [74, 43, '#F08A3C'],
  [58, 35, '#B36AD6'], [69, 33, '#E8414F'], [62, 25, '#F5C542'], [73, 24, '#5CB85C'],
]

/** @param {{ className?: string }} props */
export default function ToppingsScene({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const jarClip = `pote-${id}`

  return (
    <svg viewBox="0 0 140 92" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={jarClip}>
          <rect x="51" y="15" width="30" height="45" rx="7" />
        </clipPath>
      </defs>

      {/* pote de vidro com jujubas (atrás, no centro) */}
      <g className="animate-cup-bob motion-reduce:animate-none">
        <rect x="51" y="15" width="30" height="45" rx="7" fill="#fff" fillOpacity=".6" />
        <g clipPath={`url(#${jarClip})`}>
          {JELLIES.map(([cx, cy, fill], i) => (
            <path
              key={i}
              d={`M${cx - 5} ${cy + 3}c0-5 2.2-8 5-8s5 3 5 8c-3 1-7 1-10 0z`}
              fill={fill}
              stroke="#00000033"
              strokeWidth="1"
            />
          ))}
        </g>
        <rect x="51" y="15" width="30" height="45" rx="7" fill="none" stroke="#B8A9C4" strokeWidth="2" />
        <path d="M55 21v30" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
        <rect x="49" y="7" width="34" height="10" rx="3" fill="#A9C94B" stroke="#6E8A2A" strokeWidth="1.8" />
        <path d="M56 9.5v5M63 9.5v5M70 9.5v5M77 9.5v5" stroke="#8DAA35" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* tigela de chocobol (direita) */}
      {CHOCOBOLS.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="4.2" fill="#6B3A22" stroke="#3F2012" strokeWidth="1.2" />
          <circle cx={cx - 1.3} cy={cy - 1.4} r="1.1" fill="#fff" opacity=".4" />
        </g>
      ))}
      <path d="M88 57h44c0 13-9.5 21-22 21s-22-8-22-21z" fill="#8E5A3A" stroke="#5E3620" strokeWidth="1.8" />
      <path d="M92 62c3 7 9 11 17 11" stroke="#B07A50" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* tigela de granulado colorido (esquerda) */}
      <path d="M11 56c3-9 39-9 43 0z" fill="#F6E7C8" />
      {SPRINKLES.map(([x, y, r], i) => (
        <rect
          key={i}
          x={x - 3}
          y={y - 1.2}
          width="6"
          height="2.4"
          rx="1.2"
          transform={`rotate(${r} ${x} ${y})`}
          fill={SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]}
        />
      ))}
      <path d="M6 57h53c0 15-11.5 24-26.5 24S6 72 6 57z" fill="#8E5A3A" stroke="#5E3620" strokeWidth="1.8" />
      <path d="M11 62c3 8 10 13 19 13" stroke="#B07A50" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* colher de pau com granola (na frente) */}
      <g className="animate-spoon-rock [transform-box:fill-box] [transform-origin:20%_80%] motion-reduce:animate-none">
        <path d="M22 89L70 76" stroke="#9C6A2E" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M22 89L70 76" stroke="#D9A86A" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="82" cy="72" rx="14" ry="8" transform="rotate(-14 82 72)" fill="#D9A86A" stroke="#9C6A2E" strokeWidth="1.8" />
        <g transform="rotate(-14 82 72)">
          <ellipse cx="77" cy="70" rx="4" ry="2.4" fill="#E8C78B" stroke="#B98E4E" strokeWidth="1" />
          <ellipse cx="85" cy="68.5" rx="4" ry="2.4" fill="#E8C78B" stroke="#B98E4E" strokeWidth="1" />
          <ellipse cx="88" cy="73" rx="3.5" ry="2.2" fill="#A8692F" stroke="#6F421A" strokeWidth="1" />
          <ellipse cx="80" cy="74" rx="3.5" ry="2.2" fill="#E8C78B" stroke="#B98E4E" strokeWidth="1" />
          <circle cx="92" cy="69" r="1.8" fill="#5B2A3A" />
        </g>
      </g>
    </svg>
  )
}

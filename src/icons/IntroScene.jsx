import { useId } from 'react'

// Cena da abertura: copo grande que enche de açaí, monte de açaí por cima, acompanhamentos caindo
// e leite condensado escorrendo. As animações estão em index.css (classes intro-*).

const CUP = { cx: 150, top: 182, bottom: 352, wTop: 156, wBot: 112 }

function cupPath({ cx, top, bottom, wTop, wBot }) {
  const r = 10
  const tl = cx - wTop / 2
  const tr = cx + wTop / 2
  const bl = cx - wBot / 2
  const br = cx + wBot / 2
  return `M${tl} ${top} L${tr} ${top} L${br} ${bottom - r} Q${br} ${bottom} ${br - r} ${bottom} L${bl + r} ${bottom} Q${bl} ${bottom} ${bl} ${bottom - r} Z`
}

/** Pedacinhos que caem em cima do açaí (x, y = onde param; d = atraso em s). */
const TOPPINGS = [
  { kind: 'strawberry', x: 112, y: 150, r: -18, d: 0.95 },
  { kind: 'banana', x: 150, y: 132, r: 0, d: 1.02 },
  { kind: 'strawberry', x: 186, y: 152, r: 20, d: 1.08 },
  { kind: 'granola', x: 132, y: 166, r: 10, d: 1.0 },
  { kind: 'granola', x: 170, y: 168, r: -12, d: 1.12 },
  { kind: 'banana', x: 98, y: 172, r: 0, d: 1.16 },
  { kind: 'chocobol', x: 204, y: 172, r: 0, d: 1.05 },
  { kind: 'chocobol', x: 150, y: 160, r: 0, d: 1.18 },
]

export function Strawberry() {
  return (
    <g>
      <path d="M0 -13 C 11 -13 14 -3 9 6 C 6 12 2 15 0 15 C -2 15 -6 12 -9 6 C -14 -3 -11 -13 0 -13 Z" fill="#E5394B" />
      <path d="M-6 -6 C -3 -10 3 -10 6 -6" stroke="#FF8A8A" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".7" />
      <g fill="#FFE08A">
        <circle cx="-4" cy="0" r="1.1" />
        <circle cx="4" cy="-1" r="1.1" />
        <circle cx="0" cy="6" r="1.1" />
        <circle cx="-5" cy="7" r="1" />
        <circle cx="5" cy="6" r="1" />
      </g>
      <path d="M-7 -13 L-3 -17 L0 -13 L3 -17 L7 -13 Z" fill="#6DB33F" />
    </g>
  )
}

export function Banana() {
  return (
    <g>
      <circle r="12" fill="#F6E7A8" stroke="#E9C95A" strokeWidth="2" />
      <circle r="4" fill="none" stroke="#E3C463" strokeWidth="1.6" strokeDasharray="2 2.2" />
    </g>
  )
}

export function Granola() {
  return (
    <g>
      <path d="M-10 -2 C -9 -9 -1 -11 4 -8 C 10 -6 12 1 8 6 C 4 11 -5 10 -8 6 C -11 3 -11 1 -10 -2 Z" fill="#C98A43" />
      <circle cx="-3" cy="-3" r="2.2" fill="#E3B46A" />
      <circle cx="4" cy="2" r="1.8" fill="#A86B2D" />
      <circle cx="-2" cy="5" r="1.4" fill="#E3B46A" />
    </g>
  )
}

export function Chocobol() {
  return (
    <g>
      <circle r="9" fill="#5A3020" />
      <circle cx="-3" cy="-3" r="3" fill="#8A5636" />
    </g>
  )
}

export function Berry() {
  return (
    <g>
      <circle r="10" fill="#4A1046" />
      <circle cx="-3.5" cy="-3.5" r="3.2" fill="#8A3577" />
    </g>
  )
}

const PIECES = { strawberry: Strawberry, banana: Banana, granola: Granola, chocobol: Chocobol }

/** @param {{ className?: string }} props */
export default function IntroScene({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const d = cupPath(CUP)
  const { cx, top, bottom, wTop, wBot } = CUP
  const left = cx - wTop / 2

  return (
    <svg viewBox="44 78 212 290" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`copo-${id}`}>
          <path d={d} />
        </clipPath>
        <radialGradient id={`brilho-${id}`} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#9A3D80" />
          <stop offset="1" stopColor="#5B1A4A" />
        </radialGradient>
      </defs>

      <g className="intro-cup">
        {/* sombra no chão */}
        <ellipse cx={cx} cy={bottom + 10} rx={wBot / 2 + 18} ry="8" fill="#000" opacity=".18" />

        {/* copo transparente + açaí subindo */}
        <path d={d} fill="#fff" fillOpacity=".55" />
        <g clipPath={`url(#copo-${id})`}>
          <g className="intro-fill">
            <rect x={left} y={top + 6} width={wTop} height={bottom - top} fill="#5B1A4A" />
            <rect x={left} y={top + (bottom - top) * 0.62} width={wTop} height={(bottom - top) * 0.4} fill="#45103C" opacity=".6" />
            <g fill="#2E0827" opacity=".4">
              <circle cx={cx - 30} cy={top + 50} r="3" />
              <circle cx={cx + 26} cy={top + 80} r="2.6" />
              <circle cx={cx - 8} cy={top + 120} r="3" />
              <circle cx={cx + 36} cy={top + 138} r="2.2" />
            </g>
          </g>
        </g>

        {/* monte de açaí acima da borda */}
        <g className="intro-mound">
          <path
            d={`M${left + 4} ${top + 4}
               C ${left - 2} ${top - 30} ${cx - 50} ${top - 62} ${cx - 18} ${top - 64}
               C ${cx - 4} ${top - 78} ${cx + 22} ${top - 76} ${cx + 30} ${top - 60}
               C ${cx + 62} ${top - 58} ${left + wTop + 4} ${top - 28} ${left + wTop - 4} ${top + 4} Z`}
            fill={`url(#brilho-${id})`}
          />
          <path
            d={`M${cx - 44} ${top - 40} C ${cx - 34} ${top - 56} ${cx - 16} ${top - 62} ${cx - 2} ${top - 60}`}
            stroke="#B45A9C"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            opacity=".7"
          />
        </g>

        {/* acompanhamentos caindo */}
        {TOPPINGS.map((t, i) => {
          const Piece = PIECES[t.kind]
          return (
            <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.r})`}>
              <g className="intro-drop" style={{ animationDelay: `${t.d}s` }}>
                <Piece />
              </g>
            </g>
          )
        })}

        {/* leite condensado escorrendo */}
        <path
          className="intro-drizzle"
          d={`M${cx - 58} ${top - 22} C ${cx - 40} ${top - 50} ${cx - 20} ${top - 30} ${cx - 4} ${top - 52}
             C ${cx + 12} ${top - 70} ${cx + 30} ${top - 40} ${cx + 48} ${top - 50}
             C ${cx + 60} ${top - 56} ${cx + 66} ${top - 30} ${cx + 62} ${top - 8}
             L ${cx + 62} ${top + 22}`}
          stroke="#FFF8EC"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="100"
        />

        {/* borda e brilhos do plástico (por cima do açaí) */}
        <path d={d} fill="none" stroke="#D9CBE2" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M${left - 3} ${top} L${left + wTop + 3} ${top}`} stroke="#F2EAF6" strokeWidth="6" strokeLinecap="round" />
        <path
          d={`M${left + 14} ${top + 22} L${cx - wBot / 2 + 12} ${bottom - 22}`}
          stroke="#fff"
          strokeWidth="7"
          strokeLinecap="round"
          opacity=".55"
        />
        <path
          d={`M${left + 30} ${top + 22} L${left + 28} ${top + 56}`}
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".4"
        />
      </g>
    </svg>
  )
}

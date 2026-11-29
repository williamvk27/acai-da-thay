import { useId } from 'react'

// Ícone do passo 4 (adicionais), inspirado em vitrine de doces: selo rosa de borda ondulada
// com um bombom no centro, cercado pelos adicionais (versões genéricas, sem marca) e confeitos.
// Os doces balançam e os confeitos piscam; para o "pulinho", mude a `key` de quem envolve o componente.

const CONFETTI = [
  [8, 42, '#E85D8A'], [13, 8, '#F5C542'], [44, 5, '#4FA3E0'], [77, 5, '#7BC043'], [112, 40, '#B36AD6'],
  [113, 8, '#F08A3C'], [52, 89, '#7BC043'], [80, 90, '#E85D8A'], [6, 88, '#4FA3E0'], [114, 86, '#F5C542'],
  [38, 86, '#F08A3C'], [26, 46, '#4FA3E0'], [96, 50, '#E85D8A'],
]

/** Círculo de borda ondulada (como um selo/etiqueta de doce). */
function scallopPath(cx, cy, r, bumps, depth) {
  let d = ''
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    if (i === 0) {
      d += `M${x.toFixed(2)} ${y.toFixed(2)}`
    } else {
      const m = ((i - 0.5) / bumps) * Math.PI * 2
      const qx = cx + (r + depth) * Math.cos(m)
      const qy = cy + (r + depth) * Math.sin(m)
      d += `Q${qx.toFixed(2)} ${qy.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`
    }
  }
  return `${d}Z`
}

const bob = (delay) => ({ className: 'animate-cup-bob motion-reduce:animate-none', style: { animationDelay: `${delay}s` } })

/** @param {{ className?: string }} props */
export default function ExtrasBadge({ className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const mallowClip = `marsh-${id}`

  return (
    <svg viewBox="0 0 120 94" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={mallowClip}>
          <rect x="95" y="5" width="11" height="26" rx="5.5" transform="rotate(38 100.5 18)" />
        </clipPath>
      </defs>

      {/* confeitos ao fundo (piscando) */}
      {CONFETTI.map(([cx, cy, fill], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="2.6"
          fill={fill}
          className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none"
          style={{ animationDelay: `${(i % 5) * 0.45}s` }}
        />
      ))}

      {/* bombom embrulhado em papel dourado (em cima, à esquerda) */}
      <g {...bob(0.2)}>
        <g transform="translate(11 7)">
        <g transform="rotate(-22 22 21) scale(1.05)">
          <path d="M13 21l-8-6v12z" fill="#F3D27A" stroke="#A57A12" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M31 21l8-6v12z" fill="#F3D27A" stroke="#A57A12" strokeWidth="1.6" strokeLinejoin="round" />
          <ellipse cx="22" cy="21" rx="10" ry="7.5" fill="#E9B949" stroke="#A57A12" strokeWidth="1.8" />
          <path d="M17 17c2-1.6 5-2.2 8-1.6" stroke="#FFF1C2" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
        </g>
      </g>

      {/* marshmallow torcido (em cima, à direita) */}
      <g {...bob(0.7)}>
        <g transform="translate(-12 7)">
        <rect x="95" y="5" width="11" height="26" rx="5.5" transform="rotate(38 100.5 18)" fill="#FBF1DC" />
        <g clipPath={`url(#${mallowClip})`} fill="#EE9DBD">
          <path d="M85 12l30-10v6l-30 10z" />
          <path d="M85 25l30-10v6l-30 10z" />
        </g>
        <rect
          x="95"
          y="5"
          width="11"
          height="26"
          rx="5.5"
          transform="rotate(38 100.5 18)"
          fill="none"
          stroke="#B9809A"
          strokeWidth="1.6"
        />
        </g>
      </g>

      {/* bastão de chocolate na embalagem vermelha (embaixo, à esquerda) */}
      <g {...bob(1.1)}>
        <g transform="translate(13 -6)">
        <g transform="rotate(-38 20 72)">
          <rect x="15.5" y="56" width="9" height="10" rx="4.5" fill="#6B3A22" stroke="#3F2012" strokeWidth="1.5" />
          <path
            d="M14 64l1.6-2.2 1.5 2.2 1.5-2.2 1.5 2.2 1.5-2.2 1.5 2.2 1.5-2.2 1.4 2.2V84a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 14 84z"
            fill="#D9342B"
            stroke="#8E1B15"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="16.5" y="66" width="2.4" height="17" rx="1.2" fill="#F27C70" opacity=".8" />
        </g>
        </g>
      </g>

      {/* wafer coberto de chocolate na embalagem azul (embaixo, à direita) */}
      <g {...bob(1.5)}>
        <g transform="translate(-13 -6)">
        <g transform="rotate(28 100 72)">
          <rect x="93" y="56" width="14" height="5" rx="1" fill="#F0D49B" stroke="#4E2C17" strokeWidth="1.3" />
          <rect x="93" y="60.5" width="14" height="8" fill="#7A4428" stroke="#4E2C17" strokeWidth="1.3" />
          <path
            d="M91.5 67l1.9 2 1.9-2 1.9 2 1.9-2 1.9 2 1.9-2 1.9 2 1.9-2V86a2.5 2.5 0 0 1-2.5 2.5h-11.2A2.5 2.5 0 0 1 91.5 86z"
            fill="#2357C4"
            stroke="#12306E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="94" y="70" width="2.4" height="15" rx="1.2" fill="#6E95E8" opacity=".8" />
        </g>
        </g>
      </g>

      {/* selo rosa com costurinha */}
      <path d={scallopPath(60, 47, 24, 16, 4)} fill="#F7A8C4" stroke="#D9799E" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="60" cy="47" r="18.5" fill="#FFF5F9" />
      <circle cx="60" cy="47" r="20.6" fill="none" stroke="#fff" strokeWidth="1.4" strokeDasharray="2.6 2.4" />

      {/* bombom na forminha vermelha, no centro do selo */}
      <g {...bob(0)}>
        <circle cx="60" cy="44" r="9" fill="#6B3A22" stroke="#3F2012" strokeWidth="1.6" />
        <path
          d="M52.6 40.6c1.8 1.4 3.2-1 5 0s3.2-1 5 0 3.2-1 5 0"
          stroke="#B07A50"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="56.4" cy="38.4" rx="2.3" ry="1.4" fill="#fff" opacity=".4" />
        <path
          d="M49.5 48h21l-2.6 8.2a2.8 2.8 0 0 1-2.7 1.9h-10.4a2.8 2.8 0 0 1-2.7-1.9z"
          fill="#D9342B"
          stroke="#8E1B15"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M54 49.5l1 7M60 49.5v7.6M66 49.5l-1 7" stroke="#F27C70" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  )
}

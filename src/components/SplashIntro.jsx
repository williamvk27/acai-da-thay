import { useEffect, useState } from 'react'
import IntroScene, { Banana, Berry, Chocobol, Granola, Strawberry } from '../icons/IntroScene.jsx'

/** Mesma chave usada pelo script do index.html. */
export const INTRO_KEY = 'acai-da-thay:abertura'

// Pedaços que voam para fora: direção (x, y em % da tela), tamanho final, giro e atraso
const FLYERS = [
  { Piece: Strawberry, x: -46, y: -38, s: 3.2, r: -40, d: 0.95 },
  { Piece: Berry, x: 44, y: -42, s: 2.6, r: 30, d: 1.0 },
  { Piece: Granola, x: -52, y: 8, s: 2.8, r: 60, d: 1.05 },
  { Piece: Banana, x: 50, y: 4, s: 2.7, r: -20, d: 1.1 },
  { Piece: Chocobol, x: -30, y: 44, s: 2.4, r: 0, d: 1.0 },
  { Piece: Strawberry, x: 34, y: 46, s: 2.6, r: 35, d: 1.15 },
  { Piece: Berry, x: -12, y: -52, s: 2.0, r: 0, d: 1.2 },
  { Piece: Granola, x: 18, y: -50, s: 1.8, r: -30, d: 1.08 },
]

const SPRINKLES = ['#A9C94B', '#F7A8C4', '#F5C542', '#7FD3E6', '#FFFFFF', '#F08A3C']

/**
 * Abertura animada (~2,5 s) com o copo de açaí, pedaços "saltando da tela" e o logo.
 * Quem decide se ela aparece é o script do index.html (classe "intro" no <html>):
 * só na 1ª visita, só no celular, e nunca para quem pediu menos animações no aparelho.
 * Para ver de novo, abra o site com ?abertura no fim do endereço.
 * Tocar na tela (ou qualquer tecla) pula.
 * @param {{ logoSrc: string, logoAlt?: string, tagline?: string, duration?: number }} props
 */
export default function SplashIntro({ logoSrc, logoAlt = '', tagline, duration = 2.2 }) {
  const [phase, setPhase] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('intro') ? 'play' : 'done',
  )

  useEffect(() => {
    if (phase !== 'play') return
    try {
      localStorage.setItem(INTRO_KEY, '1')
    } catch {
      // sem armazenamento: só não lembra que já viu
    }
    const timer = setTimeout(() => setPhase('leave'), duration * 1000)
    const skip = () => setPhase('leave')
    window.addEventListener('keydown', skip)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', skip)
    }
  }, [phase, duration])

  useEffect(() => {
    if (phase === 'done') document.documentElement.classList.remove('intro')
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase('leave')}
      onAnimationEnd={(e) => e.target === e.currentTarget && phase === 'leave' && setPhase('done')}
      className={`intro-overlay fixed inset-0 z-50 cursor-pointer overflow-hidden bg-berry select-none ${phase === 'leave' ? 'intro-leave' : ''}`}
    >
      {/* brilho atrás do copo */}
      <div className="intro-glow pointer-events-none absolute top-[38%] left-1/2 h-[120vmin] w-[120vmin] rounded-full bg-[radial-gradient(circle,#9a3d80_0%,#7b285d_32%,transparent_68%)]" />
      <div className="pointer-events-none absolute -bottom-[20vmin] left-1/2 h-[60vmin] w-[140vmin] -translate-x-1/2 rounded-[50%] bg-[#7b285d]" />

      {/* confeitos explodindo */}
      <div className="pointer-events-none absolute top-[30%] left-1/2">
        {Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.2
          const dist = 30 + (i % 5) * 9
          return (
            <span
              key={i}
              className="intro-sprinkle absolute block h-[10px] w-[3.5px] rounded-full"
              style={{
                background: SPRINKLES[i % SPRINKLES.length],
                '--x': `${Math.cos(a) * dist}vmin`,
                '--y': `${Math.sin(a) * dist}vmin`,
                '--r': `${(a * 180) / Math.PI + 90}deg`,
                animationDelay: `${0.85 + (i % 4) * 0.05}s`,
              }}
            />
          )
        })}
      </div>

      {/* copo + logo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-[6vh]">
        <IntroScene className="block h-auto w-[min(78vw,360px)] max-w-none overflow-visible" />
        <img src={logoSrc} alt={logoAlt} className="intro-logo -mt-2 block h-auto w-[min(58vw,250px)]" />
        {tagline && (
          <p className="intro-tag mt-2 mb-0 text-[12px] font-extrabold tracking-[.22em] text-[#cbe282]">{tagline}</p>
        )}
      </div>

      {/* pedaços que "saltam da tela" em direção a quem olha */}
      <div className="pointer-events-none absolute top-[30%] left-1/2 [perspective:600px]">
        {FLYERS.map(({ Piece, x, y, s, r, d }, i) => (
          <svg
            key={i}
            viewBox="-18 -18 36 36"
            className="intro-fly absolute -top-7 -left-7 h-14 w-14 overflow-visible"
            style={{ '--x': `${x}vw`, '--y': `${y}vh`, '--s': s, '--r': `${r}deg`, animationDelay: `${d}s` }}
          >
            <Piece />
          </svg>
        ))}
      </div>

      <span className="intro-tag absolute right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] text-[11px] font-bold tracking-[.08em] text-white/55">
        toque para pular
      </span>
    </div>
  )
}

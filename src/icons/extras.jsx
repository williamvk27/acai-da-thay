// Ícones dos adicionais. Versões genéricas (sem marcas nem logotipos), no mesmo estilo dos acompanhamentos.
// viewBox 48×48; o tamanho vem de quem usa.

const Svg = ({ children }) => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

const CHOCO = '#6B3A22'
const CHOCO_DARK = '#3F2012'

export const extraIcons = {
  // Tartaruguinha de chocolate (vista de lado)
  Tortuguita: (
    <Svg>
      <ellipse cx="14" cy="38" rx="4.5" ry="3" fill="#5E331D" stroke={CHOCO_DARK} strokeWidth="1.6" />
      <ellipse cx="32" cy="38" rx="4.5" ry="3" fill="#5E331D" stroke={CHOCO_DARK} strokeWidth="1.6" />
      <circle cx="40.5" cy="27" r="5.5" fill="#7A4428" stroke={CHOCO_DARK} strokeWidth="1.8" />
      <circle cx="42.5" cy="25.5" r="1.1" fill={CHOCO_DARK} />
      <path d="M5 34c0-11 8.5-19 18.5-19S42 23 42 34z" fill="#7A4428" stroke={CHOCO_DARK} strokeWidth="1.8" />
      <g stroke="#A0613A" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 33c1-7 6-11.5 12.5-11.5S35 26 36 33" />
        <path d="M23.5 21.5V33M16.5 25l-2.5 8M30.5 25l2.5 8" />
      </g>
      <rect x="4" y="32.5" width="39" height="4" rx="2" fill="#5E331D" stroke={CHOCO_DARK} strokeWidth="1.6" />
      <path d="M12 24c2.5-3.5 6-5.5 9.5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".35" />
    </Svg>
  ),

  // Bastão de chocolate com embalagem vermelha aberta
  Baton: (
    <Svg>
      <g transform="rotate(-35 24 24)">
        <rect x="18" y="3" width="12" height="16" rx="6" fill={CHOCO} stroke={CHOCO_DARK} strokeWidth="1.8" />
        <path d="M21 7v6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".35" />
        <path
          d="M16.5 15.5l2-3 1.9 3 1.9-3 1.9 3 1.9-3 1.9 3 1.9-3 2 3V42a3 3 0 0 1-3 3h-9.5a3 3 0 0 1-3-3z"
          fill="#D9342B"
          stroke="#8E1B15"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect x="19.5" y="18" width="3" height="24" rx="1.5" fill="#F27C70" opacity=".75" />
        <path d="M17 24h14M17 37h14" stroke="#B3241C" strokeWidth="1.4" />
      </g>
    </Svg>
  ),

  // Wafer coberto de chocolate saindo da embalagem azul
  Bis: (
    <Svg>
      <g transform="rotate(-30 24 24)">
        <rect x="15" y="3" width="18" height="7" rx="1.5" fill="#F0D49B" stroke="#4E2C17" strokeWidth="1.6" />
        <path d="M15 5.5h18M15 7.8h18" stroke="#B9824A" strokeWidth="1.1" />
        <rect x="15" y="9.5" width="18" height="13" fill="#7A4428" stroke="#4E2C17" strokeWidth="1.6" />
        <path d="M24 9.5v13M15 16h18" stroke="#5A301B" strokeWidth="1.4" />
        <path
          d="M13 21l2.2 2.5 2.2-2.5 2.2 2.5 2.2-2.5 2.2 2.5 2.2-2.5 2.2 2.5 2.2-2.5 2.2 2.5 2.2-2.5V42a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z"
          fill="#2357C4"
          stroke="#12306E"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect x="16" y="25" width="3" height="17" rx="1.5" fill="#6E95E8" opacity=".75" />
      </g>
    </Svg>
  ),

  // Bombom com cobertura numa forminha vermelha
  Bombom: (
    <Svg>
      <circle cx="24" cy="23" r="13" fill={CHOCO} stroke={CHOCO_DARK} strokeWidth="1.8" />
      <path
        d="M13.5 18c2.5 2 4.5-1.5 7 0s4.5-1.5 7 0 4.5-1.5 7 0"
        stroke="#B07A50"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="18.5" cy="14.5" rx="3.2" ry="2" fill="#fff" opacity=".35" />
      <path
        d="M6 28h36l-4.5 12.5A4 4 0 0 1 33.7 43H14.3a4 4 0 0 1-3.8-2.5z"
        fill="#D9342B"
        stroke="#8E1B15"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13 30l2 12M19.5 30l1 13M28.5 30l-1 13M35 30l-2 12" stroke="#F27C70" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M40 8l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#F5C542" />
    </Svg>
  ),

  // Marshmallow torcido rosa e creme
  Marshmallows: (
    <Svg>
      <defs>
        <clipPath id="icone-marshmallow">
          <rect x="16.5" y="3" width="15" height="42" rx="7.5" transform="rotate(-40 24 24)" />
        </clipPath>
      </defs>
      <rect x="16.5" y="3" width="15" height="42" rx="7.5" transform="rotate(-40 24 24)" fill="#FBF1DC" />
      <g clipPath="url(#icone-marshmallow)" fill="#EE9DBD">
        <path d="M0 14L48 0v9L0 23z" />
        <path d="M0 33L48 19v9L0 42z" />
      </g>
      <rect
        x="16.5"
        y="3"
        width="15"
        height="42"
        rx="7.5"
        transform="rotate(-40 24 24)"
        fill="none"
        stroke="#B9809A"
        strokeWidth="1.8"
      />
      <path d="M30 11c2 0 4 1 5 2.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
    </Svg>
  ),

  // Pote de creme de avelã (genérico)
  Nutella: (
    <Svg>
      <path d="M11 17c0-1.7 1.3-3 3-3h20c1.7 0 3 1.3 3 3v21a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5z" fill={CHOCO} stroke={CHOCO_DARK} strokeWidth="1.8" />
      <rect x="12" y="4" width="24" height="10" rx="2.5" fill="#F4F1EC" stroke="#A39A8F" strokeWidth="1.8" />
      <path d="M17 6v6M21.5 6v6M26.5 6v6M31 6v6" stroke="#CFC7BC" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="11" y="21" width="26" height="14" fill="#FBF7F0" stroke={CHOCO_DARK} strokeWidth="1.5" />
      <ellipse cx="24" cy="29.5" rx="4.2" ry="3.8" fill="#B07A35" stroke="#7A4A2B" strokeWidth="1.3" />
      <path d="M19.6 27.6c.6-3.2 8.2-3.2 8.8 0z" fill="#7A4A2B" />
      <path d="M27.5 25.5c2-2.5 5-2.8 6.5-1.8-1 2.2-4 3.2-6.5 1.8z" fill="#7CB342" stroke="#4E8A26" strokeWidth="1" />
      <path d="M15 38v-1.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".35" />
    </Svg>
  ),
}

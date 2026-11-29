// Ícones dos acompanhamentos, desenhados no estilo do logo (formas arredondadas, cores chapadas).
// Todos usam viewBox 48×48 e herdam o tamanho de quem os usa.

const Svg = ({ children }) => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

// Bastõezinhos de granulado (reaproveitado no preto e no colorido)
const SPRINKLES = [
  [10, 14, 30],
  [22, 9, -40],
  [34, 13, 70],
  [15, 25, -15],
  [27, 22, 45],
  [39, 26, -60],
  [9, 36, 80],
  [21, 35, 20],
  [32, 37, -35],
  [26, 43, 85],
]
const sprinkles = (colors) =>
  SPRINKLES.map(([x, y, r], i) => (
    <rect
      key={i}
      x={x - 5}
      y={y - 2}
      width="10"
      height="4"
      rx="2"
      transform={`rotate(${r} ${x} ${y})`}
      fill={colors[i % colors.length]}
    />
  ))

export const toppingIcons = {
  Amendoim: (
    <Svg>
      <g transform="rotate(-35 24 24)">
        <path
          d="M24 5c6 0 9.5 4 9.5 9.5 0 3.5-2 5.5-2 9.5s2 6 2 9.5c0 5.5-3.5 9.5-9.5 9.5s-9.5-4-9.5-9.5c0-3.5 2-5.5 2-9.5s-2-6-2-9.5C14.5 9 18 5 24 5z"
          fill="#D9A05B"
          stroke="#9C6A2E"
          strokeWidth="1.8"
        />
        <g stroke="#B07A35" strokeWidth="1.6" strokeLinecap="round">
          <path d="M20 11h2.5M26 14h2.5M19.5 18h2.5M26.5 21h2.5M20 29h2.5M26.5 32h2.5M20 37h2.5" />
        </g>
        <path d="M18.5 9.5c-1.3 2.2-1.4 4.4-.3 6.6" stroke="#F3CF92" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  ),

  Chocobol: (
    <Svg>
      {[
        [16, 31],
        [32, 31],
        [24, 17],
      ].map(([cx, cy]) => (
        <g key={`${cx}${cy}`}>
          <circle cx={cx} cy={cy} r="10" fill="#6B3A22" stroke="#3F2012" strokeWidth="1.8" />
          <ellipse cx={cx - 3.5} cy={cy - 3.5} rx="3" ry="2" fill="#fff" opacity=".4" />
        </g>
      ))}
    </Svg>
  ),

  Sucrilho: (
    <Svg>
      {[
        'M5 24c3-7 11-9 16-5 2 6-1 12-8 13-6 1-10-3-8-8z',
        'M23 9c6-4 14-2 17 3-1 7-8 10-13 9-5-1-7-7-4-12z',
        'M21 31c6-4 14-1 17 4-2 7-10 9-15 7-5-2-6-8-2-11z',
      ].map((d, i) => (
        <path key={i} d={d} fill="#EBB54E" stroke="#B9802A" strokeWidth="1.8" strokeLinejoin="round" />
      ))}
      <g fill="#FFF6DF">
        <circle cx="11" cy="23" r="1.6" />
        <circle cx="16" cy="27" r="1.3" />
        <circle cx="29" cy="13" r="1.6" />
        <circle cx="34" cy="16" r="1.3" />
        <circle cx="27" cy="36" r="1.6" />
        <circle cx="32" cy="39" r="1.3" />
      </g>
    </Svg>
  ),

  'Flocos de arroz': (
    <Svg>
      {[
        [13, 15, 30],
        [25, 11, -20],
        [36, 16, 40],
        [17, 26, -30],
        [29, 24, 15],
        [39, 30, -40],
        [11, 36, 20],
        [23, 37, -10],
        [33, 40, 30],
      ].map(([cx, cy, r], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="6"
          ry="4.2"
          transform={`rotate(${r} ${cx} ${cy})`}
          fill="#F5E4BE"
          stroke="#C9A96E"
          strokeWidth="1.6"
        />
      ))}
    </Svg>
  ),

  Granola: (
    <Svg>
      <path d="M7 27c1-6 7-8 11-5 3 3 1 9-4 10-4 1-8-1-7-5z" fill="#A8692F" stroke="#6F421A" strokeWidth="1.6" />
      <path d="M27 31c2-5 9-6 12-2 2 4-1 9-6 9-4 0-7-3-6-7z" fill="#A8692F" stroke="#6F421A" strokeWidth="1.6" />
      {[
        [21, 12, -30],
        [33, 14, 25],
        [16, 38, 20],
        [28, 22, -10],
      ].map(([cx, cy, r], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="7"
          ry="4"
          transform={`rotate(${r} ${cx} ${cy})`}
          fill="#E8C78B"
          stroke="#B98E4E"
          strokeWidth="1.6"
        />
      ))}
      <ellipse cx="40" cy="22" rx="3.5" ry="3" fill="#5B2A3A" stroke="#3A1622" strokeWidth="1.4" />
      <ellipse cx="9" cy="16" rx="3.2" ry="2.8" fill="#5B2A3A" stroke="#3A1622" strokeWidth="1.4" />
    </Svg>
  ),

  'Granulado preto': <Svg>{sprinkles(['#4A2A1A', '#5E3622', '#3B2014'])}</Svg>,

  'Granulado colorido': (
    <Svg>{sprinkles(['#E85D8A', '#F5C542', '#4FA3E0', '#7BC043', '#F08A3C', '#B36AD6'])}</Svg>
  ),

  'Leite em pó': (
    <Svg>
      <ellipse cx="24" cy="38" rx="19" ry="4.5" fill="#E9DFCC" />
      <path d="M6 37c2-10 9-19 18-19s16 9 18 19c-6 2.5-30 2.5-36 0z" fill="#FBF5E8" stroke="#CDBB97" strokeWidth="1.8" />
      <path d="M15 27c2-3 5-5 8-5.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <g fill="#D9C9A8">
        <circle cx="12" cy="13" r="1.8" />
        <circle cx="20" cy="9" r="1.4" />
        <circle cx="33" cy="11" r="1.8" />
        <circle cx="38" cy="17" r="1.3" />
        <circle cx="27" cy="31" r="1.2" />
        <circle cx="19" cy="33" r="1.2" />
      </g>
    </Svg>
  ),

  'Coco ralado': (
    <Svg>
      <path d="M6 24c0 10.5 8 18 18 18s18-7.5 18-18z" fill="#7B4A2B" stroke="#4E2C17" strokeWidth="1.8" />
      <ellipse cx="24" cy="24" rx="18" ry="6" fill="#fff" stroke="#4E2C17" strokeWidth="1.8" />
      <ellipse cx="24" cy="24" rx="12.5" ry="3.6" fill="#F3EBDD" />
      <g stroke="#7B4A2B" strokeWidth="1.2" strokeLinecap="round" opacity=".7">
        <path d="M14 33l2 2M22 36l1 2.5M31 34l-1.5 2.5M37 30l-2 1.5" />
      </g>
      <g fill="#fff" stroke="#CDBFA8" strokeWidth="1.2">
        <path d="M12 12c2-2 4-2 5 0-1 2-3 2-5 0z" />
        <path d="M22 7c2-2 4-2 5 0-1 2-3 2-5 0z" />
        <path d="M32 11c2-2 4-2 5 0-1 2-3 2-5 0z" />
      </g>
    </Svg>
  ),

  Paçoca: (
    <Svg>
      <path d="M11 17v17c0 3.5 6 6 13 6s13-2.5 13-6V17z" fill="#C08A4E" stroke="#8E5E2C" strokeWidth="1.8" />
      <ellipse cx="24" cy="17" rx="13" ry="5.5" fill="#D9AE73" stroke="#8E5E2C" strokeWidth="1.8" />
      <g fill="#B07A3E">
        <circle cx="19" cy="16" r="1.3" />
        <circle cx="25" cy="18.5" r="1.1" />
        <circle cx="29" cy="15" r="1.3" />
        <circle cx="16" cy="27" r="1.2" />
        <circle cx="23" cy="31" r="1.2" />
        <circle cx="31" cy="26" r="1.2" />
      </g>
      <g fill="#D9AE73" stroke="#8E5E2C" strokeWidth="1.2">
        <circle cx="6" cy="40" r="2" />
        <circle cx="42" cy="38" r="2.4" />
        <circle cx="40" cy="44" r="1.6" />
      </g>
    </Svg>
  ),

  Jujuba: (
    <Svg>
      {[
        ['M3 39c0-9 4.5-15 10-15s10 6 10 15c-6 2-14 2-20 0z', '#E8414F', '#A81F2B'],
        ['M25 39c0-9 4.5-15 10-15s10 6 10 15c-6 2-14 2-20 0z', '#F5C542', '#B98A12'],
        ['M14 27c0-9 4.5-15 10-15s10 6 10 15c-6 2-14 2-20 0z', '#5CB85C', '#2F7A2F'],
      ].map(([d, fill, stroke], i) => (
        <path key={i} d={d} fill={fill} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      ))}
      <g fill="#fff" opacity=".85">
        <circle cx="20" cy="18" r="1.3" />
        <circle cx="26" cy="21" r="1" />
        <circle cx="9" cy="30" r="1.3" />
        <circle cx="14" cy="34" r="1" />
        <circle cx="31" cy="30" r="1.3" />
        <circle cx="37" cy="34" r="1" />
      </g>
    </Svg>
  ),

  Confete: (
    <Svg>
      {[
        [14, 15, '#E53D3D', '#A82323'],
        [31, 12, '#F6C431', '#B98A12'],
        [38, 27, '#3D8BE5', '#225FA8'],
        [23, 28, '#4CB050', '#2E7A32'],
        [10, 34, '#F28A2E', '#B05A14'],
        [29, 41, '#7A4A2B', '#4E2C17'],
      ].map(([cx, cy, fill, stroke]) => (
        <g key={`${cx}${cy}`}>
          <circle cx={cx} cy={cy} r="7.5" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <ellipse cx={cx - 2.5} cy={cy - 2.8} rx="2.8" ry="1.7" fill="#fff" opacity=".5" />
        </g>
      ))}
    </Svg>
  ),

  Biscoito: (
    <Svg>
      <circle cx="24" cy="24" r="18" fill="#D9A05B" stroke="#9C6A2E" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="13.5" fill="none" stroke="#C08A4E" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
      <g fill="#A06A30">
        <circle cx="24" cy="24" r="1.7" />
        <circle cx="18" cy="19" r="1.5" />
        <circle cx="30" cy="19" r="1.5" />
        <circle cx="18" cy="29" r="1.5" />
        <circle cx="30" cy="29" r="1.5" />
      </g>
      <path d="M13 17c1.5-3 4-5.5 7-6.5" stroke="#F3CF92" strokeWidth="2" fill="none" strokeLinecap="round" />
    </Svg>
  ),
}

/** Ícone da opção "Completo": tigela de açaí transbordando de acompanhamentos, com um brilho. */
export const completeIcon = (
  <Svg>
    {/* montinho de açaí */}
    <path d="M8 25c1.5-11 30.5-11 32 0z" fill="#4A1046" />
    {/* acompanhamentos por cima */}
    <circle cx="15.5" cy="19" r="3.4" fill="#6B3A22" stroke="#3F2012" strokeWidth="1.2" />
    <path d="M27 20c0-4 1.8-6.5 4-6.5s4 2.5 4 6.5c-2.6.8-5.4.8-8 0z" fill="#E8414F" stroke="#A81F2B" strokeWidth="1.2" />
    <rect x="20" y="10.5" width="7" height="6" rx="1.6" fill="#D9AE73" stroke="#8E5E2C" strokeWidth="1.2" />
    <ellipse cx="34.5" cy="22" rx="3.2" ry="2" fill="#E8C78B" stroke="#B98E4E" strokeWidth="1" />
    <g>
      <rect x="10" y="12.5" width="5" height="2" rx="1" transform="rotate(-30 12.5 13.5)" fill="#F5C542" />
      <rect x="21" y="19" width="5" height="2" rx="1" transform="rotate(25 23.5 20)" fill="#4FA3E0" />
      <rect x="28.5" y="10" width="5" height="2" rx="1" transform="rotate(60 31 11)" fill="#7BC043" />
      <rect x="11.5" y="22" width="5" height="2" rx="1" transform="rotate(10 14 23)" fill="#E85D8A" />
    </g>
    {/* tigela */}
    <path d="M5 26h38c0 9.5-8.5 16.5-19 16.5S5 35.5 5 26z" fill="#8A2C86" stroke="#5B1747" strokeWidth="1.8" />
    <path d="M10 32c2.5 4 6.5 6.4 12 6.8" stroke="#A94BA5" strokeWidth="2" fill="none" strokeLinecap="round" />
    <rect x="3.5" y="23" width="41" height="5" rx="2.5" fill="#A9C94B" stroke="#6E8A2A" strokeWidth="1.4" />
    {/* brilho */}
    <path d="M41 3l1.3 3.4 3.4 1.3-3.4 1.3L41 12.4l-1.3-3.4-3.4-1.3 3.4-1.3z" fill="#F5C542" />
  </Svg>
)

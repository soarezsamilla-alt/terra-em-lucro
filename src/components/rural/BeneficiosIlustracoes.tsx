/** Ilustrações SVG dos cards da seção "O que vai mudar na sua propriedade". */
const T = "var(--tf-title)";
const G = "var(--tf-gold)";
const GREEN = "#6a9a4a";
const BLUE = "#8bb8d8";

export function IlustracaoPlaneje() {
  return (
    <svg viewBox="0 0 220 130" className="h-full w-full" aria-hidden>
      <defs>
        <pattern id="grade" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#dfe3d3" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="220" height="130" fill="url(#grade)" />
      <path d="M38 14H182" stroke={T} strokeWidth="1.2" />
      <path d="M38 10V18M182 10V18" stroke={T} strokeWidth="1.2" />
      <rect x="92" y="7" width="36" height="14" fill="var(--tf-soft)" />
      <text x="110" y="17.5" textAnchor="middle" fontSize="8" fontWeight="700" fill={T}>120 m</text>
      <rect x="38" y="28" width="144" height="96" rx="4" fill="#fbfaf4" stroke={T} strokeWidth="2" />
      <path d="M110 28V124" stroke={T} strokeWidth="1.5" />
      <path d="M110 74H182" stroke={T} strokeWidth="1.2" strokeDasharray="4 3" />
      <path d="M52 34L68 24L84 34" fill="none" stroke={T} strokeWidth="1.5" />
      <rect x="49" y="38" width="38" height="26" fill={G} />
      <ellipse cx="68" cy="96" rx="20" ry="11" fill={BLUE} />
      {[40, 50, 60].map((y) => (
        <path key={y} d={`M122 ${y}H172`} stroke={GREEN} strokeWidth="2.5" />
      ))}
      {[[120, 88], [138, 84], [158, 86], [128, 102], [150, 98], [166, 106], [140, 114]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#9db86a" />
      ))}
    </svg>
  );
}

function Pin({ x, y, cor }: { x: number; y: number; cor: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0C-6 -8 -9 -12 -9 -17A9 9 0 0 1 9 -17C9 -12 6 -8 0 0Z" fill={cor} />
      <circle cx="0" cy="-17" r="3.5" fill="#fff" />
    </g>
  );
}

function Rotulo({ x, y, texto }: { x: number; y: number; texto: string }) {
  const w = texto.length * 5.5 + 14;
  return (
    <g>
      <rect x={x} y={y} width={w} height="14" rx="7" fill="#fff" />
      <text x={x + w / 2} y={y + 10} textAnchor="middle" fontSize="7.5" fontWeight="600" fill={T}>{texto}</text>
    </g>
  );
}

export function IlustracaoOnde() {
  return (
    <svg viewBox="0 0 220 130" className="h-full w-full" aria-hidden>
      <rect x="14" y="10" width="192" height="112" rx="10" fill="#cfe0bd" />
      <path d="M14 90C70 70 140 74 206 62" stroke="#e7dcc1" strokeWidth="9" fill="none" />
      <ellipse cx="164" cy="42" rx="20" ry="11" fill={BLUE} />
      <path d="M104 82H132M104 89H132" stroke={GREEN} strokeWidth="2.5" />
      <Rotulo x={30} y={18} texto="Casa" />
      <Rotulo x={98} y={26} texto="Horta" />
      <Rotulo x={152} y={62} texto="Água" />
      <Rotulo x={56} y={98} texto="Curral" />
      <Pin x={60} y={64} cor={T} />
      <Pin x={118} y={72} cor={GREEN} />
      <Pin x={160} y={42} cor="#2f6fa8" />
      <Pin x={40} y={106} cor="#b4531f" />
    </svg>
  );
}

export function IlustracaoTempo() {
  return (
    <svg viewBox="0 0 220 130" className="h-full w-full" aria-hidden>
      <text x="22" y="22" fontSize="7.5" fontWeight="700" fill="#b4531f">SEM PROJETO</text>
      <path d="M28 50C45 40 60 55 75 44S95 30 105 40 100 70 115 60 125 18 135 30 150 60 165 50 178 46 180 50" fill="none" stroke="#b4531f" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="28" cy="50" r="4" fill="#b4531f" />
      <circle cx="190" cy="50" r="8" fill="#f6d6cc" />
      <path d="M186 46L194 54M194 46L186 54" stroke="#b4531f" strokeWidth="1.8" />
      <path d="M16 76H204" stroke="#dfe3d3" />
      <text x="22" y="94" fontSize="7.5" fontWeight="700" fill={T}>COM PROJETO</text>
      <path d="M28 112H184" stroke={T} strokeWidth="2.5" />
      <circle cx="28" cy="112" r="4" fill={T} />
      <circle cx="192" cy="112" r="9" fill={GREEN} />
      <path d="M187 112L191 116L198 108" fill="none" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

export function IlustracaoMinutos() {
  return (
    <svg viewBox="0 0 220 130" className="h-full w-full" aria-hidden>
      <rect x="66" y="8" width="88" height="140" rx="12" fill={T} />
      <rect x="71" y="26" width="78" height="122" rx="4" fill="#f4f1ea" />
      <circle cx="80" cy="17" r="4" fill={G} />
      <path d="M88 15H114M88 20H104" stroke="#fff" strokeWidth="2" />
      <rect x="78" y="36" width="64" height="30" rx="5" fill="#fff" />
      <rect x="83" y="42" width="12" height="16" rx="2" fill="#c8502a" />
      <text x="89" y="52.5" textAnchor="middle" fontSize="4.5" fontWeight="800" fill="#fff">PDF</text>
      <path d="M100 45H130M100 51H124" stroke={T} strokeWidth="2.2" />
      <path d="M122 60L125 62L129 57M126 60L129 62L133 57" fill="none" stroke="#2f6fa8" strokeWidth="1" />
      <rect x="78" y="74" width="46" height="16" rx="5" fill="#dfe8d6" />
      <path d="M83 80H114M83 85H104" stroke={GREEN} strokeWidth="1.8" />
      <circle cx="176" cy="28" r="15" fill={G} />
      <circle cx="176" cy="28" r="10" fill="none" stroke={T} strokeWidth="2" />
      <path d="M176 22V28L180 31" fill="none" stroke={T} strokeWidth="2" />
    </svg>
  );
}

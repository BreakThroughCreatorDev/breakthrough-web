// Generative SVG artwork for project cards (stand-ins until real project images are added).
const palettes = {
  Branding: ['#8e1220', '#e8293a'],
  Website: ['#24173f', '#5b3fa8'],
  'Social Campaign': ['#3d2a6b', '#e8293a'],
  Packaging: ['#1c6a5a', '#6ec9b0'],
  Exhibition: ['#3d2a6b', '#2b8a74'],
};

export default function WorkArt({ art, cat, id }) {
  const [a, b] = palettes[cat] || palettes.Branding;
  const g = `wg-${id}`;
  const W = 'rgba(255,255,255,';
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${g})`} />
      <circle cx="330" cy="60" r="140" fill={`${W}0.09)`} />

      {art === 'rings' && (
        <g fill="none" stroke={`${W}0.35)`} strokeWidth="2">
          <circle cx="200" cy="190" r="60" fill={`${W}0.15)`} />
          <circle cx="200" cy="190" r="95" />
          <circle cx="200" cy="190" r="130" strokeDasharray="4 8" />
          <text x="200" y="207" textAnchor="middle" fontSize="52" fontWeight="800" fill="#fff" stroke="none" fontFamily="sans-serif">B</text>
        </g>
      )}
      {art === 'browser' && (
        <g>
          <rect x="60" y="90" width="280" height="200" rx="14" fill={`${W}0.92)`} />
          <circle cx="82" cy="110" r="5" fill="#f87171" /><circle cx="98" cy="110" r="5" fill="#fbbf24" /><circle cx="114" cy="110" r="5" fill="#34d399" />
          <rect x="80" y="135" width="120" height="14" rx="7" fill="#0f172a" opacity=".8" />
          <rect x="80" y="157" width="90" height="10" rx="5" fill="#94a3b8" />
          <rect x="80" y="180" width="60" height="18" rx="9" fill={b} />
          <rect x="215" y="135" width="105" height="80" rx="10" fill={b} opacity=".55" />
          <rect x="80" y="230" width="70" height="40" rx="8" fill="#e2e8f0" />
          <rect x="165" y="230" width="70" height="40" rx="8" fill="#e2e8f0" />
          <rect x="250" y="230" width="70" height="40" rx="8" fill="#e2e8f0" />
        </g>
      )}
      {art === 'bars' && (
        <g>
          {[60, 110, 85, 150, 125, 190].map((h, i) => (
            <rect key={i} x={70 + i * 45} y={300 - h} width="28" height={h} rx="8" fill={`${W}${0.35 + i * 0.1})`} />
          ))}
          <path d="M70 230 L130 200 L180 215 L230 150 L280 165 L340 100" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="340" cy="100" r="9" fill="#fff" />
        </g>
      )}
      {art === 'boxes' && (
        <g>
          <path d="M130 170 L200 135 L270 170 L200 205 Z" fill={`${W}0.85)`} />
          <path d="M130 170 L200 205 L200 295 L130 260 Z" fill={`${W}0.5)`} />
          <path d="M270 170 L200 205 L200 295 L270 260 Z" fill={`${W}0.3)`} />
          <rect x="285" y="215" width="55" height="75" rx="8" fill={`${W}0.6)`} />
          <rect x="60" y="225" width="50" height="65" rx="10" fill={`${W}0.4)`} />
        </g>
      )}
      {art === 'stage' && (
        <g>
          <rect x="70" y="110" width="260" height="140" rx="10" fill={`${W}0.2)`} stroke={`${W}0.5)`} strokeWidth="2" />
          <rect x="95" y="135" width="120" height="90" rx="8" fill={`${W}0.8)`} />
          <rect x="230" y="135" width="75" height="40" rx="6" fill={`${W}0.5)`} />
          <rect x="230" y="185" width="75" height="40" rx="6" fill={`${W}0.35)`} />
          <rect x="50" y="250" width="300" height="20" rx="6" fill={`${W}0.6)`} />
          <rect x="150" y="270" width="100" height="40" fill={`${W}0.3)`} />
        </g>
      )}
      {art === 'cart' && (
        <g>
          <rect x="120" y="70" width="160" height="270" rx="24" fill="#0b1220" />
          <rect x="132" y="94" width="136" height="230" rx="14" fill="#f8fafc" />
          <rect x="146" y="110" width="108" height="80" rx="10" fill={b} opacity=".7" />
          <rect x="146" y="202" width="70" height="10" rx="5" fill="#0f172a" />
          <rect x="146" y="220" width="45" height="10" rx="5" fill="#94a3b8" />
          <rect x="146" y="282" width="108" height="26" rx="13" fill={a} />
        </g>
      )}
      {art === 'cards' && (
        <g>
          <rect x="85" y="120" width="170" height="105" rx="10" fill={`${W}0.35)`} transform="rotate(-10 170 170)" />
          <rect x="125" y="150" width="170" height="105" rx="10" fill="#fff" transform="rotate(6 210 200)" />
          <rect x="145" y="185" width="40" height="40" rx="8" fill={a} transform="rotate(6 210 200)" />
          <rect x="200" y="190" width="70" height="8" rx="4" fill="#0f172a" transform="rotate(6 210 200)" />
          <rect x="200" y="206" width="50" height="6" rx="3" fill="#94a3b8" transform="rotate(6 210 200)" />
        </g>
      )}
      {art === 'wave' && (
        <g fill="none" strokeLinecap="round">
          <path d="M0 260 C80 200 140 320 220 240 S340 180 400 220" stroke="#fff" strokeWidth="4" />
          <path d="M0 290 C80 240 160 340 230 280 S340 230 400 260" stroke={`${W}0.45)`} strokeWidth="3" />
          <path d="M0 320 C90 280 160 360 240 310 S340 280 400 300" stroke={`${W}0.25)`} strokeWidth="2" />
          <circle cx="220" cy="240" r="10" fill="#fff" />
          <rect x="70" y="90" width="120" height="50" rx="12" fill={`${W}0.85)`} />
          <rect x="86" y="106" width="60" height="8" rx="4" fill={a} />
          <rect x="86" y="120" width="88" height="6" rx="3" fill="#94a3b8" />
        </g>
      )}
      {art === 'road' && (
        <g>
          <rect x="70" y="170" width="200" height="90" rx="14" fill="#fff" />
          <path d="M270 190 h40 l30 30 v40 h-70 z" fill={`${W}0.85)`} />
          <rect x="88" y="190" width="70" height="50" rx="8" fill={a} />
          <rect x="170" y="200" width="80" height="10" rx="5" fill="#0f172a" />
          <rect x="170" y="218" width="55" height="8" rx="4" fill="#94a3b8" />
          <circle cx="120" cy="268" r="20" fill="#0b1220" /><circle cx="120" cy="268" r="8" fill="#cbd5e1" />
          <circle cx="295" cy="268" r="20" fill="#0b1220" /><circle cx="295" cy="268" r="8" fill="#cbd5e1" />
          <rect x="0" y="295" width="400" height="4" fill={`${W}0.3)`} />
        </g>
      )}
    </svg>
  );
}

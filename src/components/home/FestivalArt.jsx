const blocks = [];
// Project a hollow 3×3×3 frame onto the drafting grid, painting back to front.
for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = -1; z <= 1; z++) {
      if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 2) continue;
      blocks.push({ x: (x - y) * 54, y: (x + y) * 30 - z * 60, depth: x + y + z });
    }
  }
}
blocks.sort((a, b) => a.depth - b.depth);

export function Tagline({ className }) {
  return (
    <p className={`festival-tagline items-center font-mono font-medium uppercase tracking-[.1em] ${className}`}>
      Ideas{' '}
      <span aria-hidden="true" className="tagline-line mx-3 h-px flex-1 bg-brand-lime" />
      <span>to <span className="text-brand-lime">implementation</span></span>
    </p>
  );
}

export default function FestivalArt() {
  return (
    <div className="festival-art relative mx-auto hidden w-full max-w-[540px] md:block">
      <svg aria-hidden="true" viewBox="0 0 600 470" className="relative w-full" fill="none">
        <defs>
          <linearGradient id="block-top" x2="1" y2="1">
            <stop stopColor="#ffd099" />
            <stop offset="1" stopColor="#ff803d" />
          </linearGradient>
          <linearGradient id="block-left" x2="0" y2="1">
            <stop stopColor="#ff813d" />
            <stop offset="1" stopColor="#ed4711" />
          </linearGradient>
          <linearGradient id="block-right" x2="1" y2="1">
            <stop stopColor="#cc420c" />
            <stop offset="1" stopColor="#741e06" />
          </linearGradient>
          <g id="block-faces">
            <path d="M0 -56 50 -28 0 0 -50 -28Z" fill="url(#block-top)" />
            <path d="M-50 -28 0 0V56L-50 28Z" fill="url(#block-left)" />
            <path d="M50 -28 0 0V56L50 28Z" fill="url(#block-right)" />
          </g>
          <path id="block-edges" d="M0 -56 50 -28V28L0 56 -50 28V-28Z M-50 -28 0 0 50 -28 M0 0V56" />
        </defs>
        <path stroke="#88898e" d="M21 36h14m-7-7v14 M565 36h14m-7-7v14 M21 434h14m-7-7v14 M565 434h14m-7-7v14" />
        <g transform="translate(300 211)">
          <g stroke="#ff915d" strokeWidth=".85" opacity=".55">
            <path strokeDasharray="4 6" d="M-256 -142 256 142 M256 -142 -256 142 M0 -205V205 M-162 -120V120 M162 -120V120" />
            <path d="M-218 -121v242m-5 -242h10m-10 242h10 M218 -121v242m-5 -242h10m-10 242h10" />
          </g>
          {blocks.map(({ x, y, depth }, i) => (
            <g key={i} transform={`translate(${x} ${y})`} style={{ '--delay': `${(depth + 3) * 110}ms` }}>
              <use href="#block-faces" className="block-solid" />
              <use href="#block-edges" className="block-wire" stroke="#ff995c" strokeWidth="1.3" />
              {[0, 1, 2, 3].map(j => {
                const angle = i * 2.4 + j * 1.57;
                return (
                  <circle key={j} className="blueprint-spark" r={j === 0 ? 3 : 1.7}
                    fill={j === 0 ? '#ffb17c' : '#ff7135'}
                    style={{
                      '--dx': `${Math.cos(angle) * 245 - x}px`,
                      '--dy': `${Math.sin(angle) * (110 + 25 * j) - y}px`,
                    }} />
                );
              })}
            </g>
          ))}
        </g>
      </svg>
      <Tagline className="absolute inset-x-[16%] bottom-[5%] flex text-[clamp(10px,1.1vw,14px)]" />
    </div>
  );
}

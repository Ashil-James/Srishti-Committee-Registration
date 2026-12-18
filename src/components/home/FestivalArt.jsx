import { useEffect, useRef } from 'react';
import { glyphs } from '../common/festivalGlyphs';

function drawLetter(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const shape = new Path2D(glyphs.S);
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Sample the festival logo on a character grid, offsetting each layer
  // down and right to form the darker cut edges of the letter.
  for (let row = 0; row < 47; row++) {
    const y = row * 10 + 5;
    for (let col = 0; col < 100; col++) {
      const x = col * 6 + 3;
      const u = (x - 140 + (y - 210) * 0.19) / 4.25;
      const v = (y - 30) / 4.25;
      let depth = 0;
      while (depth <= 10 && !ctx.isPointInPath(shape, u - depth * 0.94, v - depth)) depth++;
      if (depth > 10) continue;

      const noise = Math.abs(Math.sin(col * 237.1 + row * 93.7) * 43758.5) % 1;
      const shade = (x + y) / 940;
      const chars = depth ? '...::-=+/' : 'SRISHTI//2026#%+*';
      const glyph = chars[Math.floor(noise * chars.length)];
      ctx.fillStyle = depth
        ? `hsl(17 95% ${43 - depth * 2.2 + noise * 6}%)`
        : `hsl(${29 - shade * 18} 100% ${73 - shade * 27 + noise * 10}%)`;
      ctx.fillText(glyph, x * 2, y * 2);
    }
  }
}

export default function FestivalArt() {
  const canvas = useRef(null);
  const light = useRef(null);

  useEffect(() => {
    drawLetter(canvas.current);
    light.current.getContext('2d')?.drawImage(canvas.current, 0, 0);
  }, []);

  return (
    <div aria-hidden="true" className="festival-art relative mx-auto w-full max-w-[270px] md:max-w-[540px]">
      <canvas ref={canvas} width="1200" height="940" className="relative w-full" />
      <canvas ref={light} width="1200" height="940" className="ascii-highlight absolute inset-0 w-full" />
      <svg viewBox="0 0 600 470" className="absolute inset-0 w-full" stroke="#88898e" fill="none">
        <path d="M21 36h14m-7-7v14 M565 36h14m-7-7v14 M21 434h14m-7-7v14 M565 434h14m-7-7v14" />
      </svg>
    </div>
  );
}

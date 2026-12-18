import { useEffect, useRef } from 'react';
import { glyphs } from '../common/festivalGlyphs';

function drawLetter(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return [];
  const cells = [];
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
      const chars = depth ? '...::-=+/' : 'SRISHTI//2027#%+*';
      const glyph = chars[Math.floor(noise * chars.length)];
      ctx.fillStyle = depth
        ? `hsl(17 95% ${43 - depth * 2.2 + noise * 6}%)`
        : `hsl(${29 - shade * 18} 100% ${73 - shade * 27 + noise * 10}%)`;
      ctx.fillText(glyph, x * 2, y * 2);
      // Stagger nearby rows so the leading edge reads as individual characters.
      cells.push({ x: col * 12, y: row * 20, order: row + col * 0.12 + noise * 3 });
    }
  }
  return cells.sort((a, b) => a.order - b.order);
}

export default function FestivalArt() {
  const canvas = useRef(null);
  const light = useRef(null);

  useEffect(() => {
    const target = canvas.current;
    const source = light.current;
    const ctx = target.getContext('2d');
    const cells = drawLetter(source);
    if (!ctx || !cells.length) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duration = Number(getComputedStyle(target).getPropertyValue('--typing-ms'));
    const fade = 140;
    const first = cells[0].order;
    const range = cells.at(-1).order - first;
    const start = performance.now();
    let frame;
    let index = 0;

    function finish() {
      cancelAnimationFrame(frame);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, target.width, target.height);
      ctx.drawImage(source, 0, 0);
    }

    function reveal(now) {
      const elapsed = now - start;
      if (elapsed >= duration) return finish();

      // Only repaint cells still fading. Completed characters stay on the canvas.
      for (let i = index; i < cells.length; i++) {
        const { x, y, order } = cells[i];
        const age = elapsed - (order - first) / range * (duration - fade);
        if (age < 0) break;
        ctx.globalAlpha = Math.min(1, age / fade);
        ctx.clearRect(x, y, 12, 20);
        ctx.drawImage(source, x, y, 12, 20, x, y, 12, 20);
        if (age >= fade) index++;
      }
      frame = requestAnimationFrame(reveal);
    }

    if (motion.matches || !duration) return finish();
    frame = requestAnimationFrame(reveal);
    motion.addEventListener('change', finish);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', finish);
    };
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

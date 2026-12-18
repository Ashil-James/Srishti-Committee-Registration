import { useEffect, useRef } from 'react';

const { sin, cos, hypot, PI } = Math;

// Sample a tube around a trefoil. The horizontal normal and its cross
// product with the tangent form the local axes for each cross-section.
function ring(t) {
  const x = sin(t) + 2 * sin(2 * t);
  const y = cos(t) - 2 * cos(2 * t);
  const z = -1.18 * sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t);
  const dy = -sin(t) + 4 * sin(2 * t);
  const dz = -3.54 * cos(3 * t);
  const h = hypot(dx, dy);
  const length = hypot(h, dz);
  const a = -0.35;

  return Array.from({ length: 44 }, (_, j) => {
    const u = j * PI / 22;
    const nx = -dy / h * cos(u) - dx / h * dz / length * sin(u);
    const ny = dx / h * cos(u) - dy / h * dz / length * sin(u);
    const nz = h / length * sin(u);
    const px = x + 0.74 * nx;
    const py = y + 0.74 * ny;
    return {
      x: px * cos(a) - py * sin(a),
      y: px * sin(a) + py * cos(a),
      z: z + 0.74 * nz,
      light: Math.max(0, 0.74 * nz - 0.63 * ny - 0.23 * nx),
    };
  });
}

function drawKnot(ctx) {
  const rings = Array.from({ length: 176 }, (_, i) => ring(i * PI / 88));
  const points = rings.flat();
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;
  const scale = Math.min(535 / width, 431 / height);
  const faces = [];

  rings.forEach((row, i) => {
    const next = rings[(i + 1) % rings.length];
    row.forEach((p, j) => {
      const k = (j + 1) % row.length;
      const quad = [p, next[j], next[k], row[k]];
      faces.push({ quad, depth: quad.reduce((sum, v) => sum + v.z, 0) / 4 });
    });
  });

  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 600, 470);
  ctx.translate(300 - (left + width / 2) * scale, 235 - (top + height / 2) * scale);
  ctx.lineJoin = 'round';
  // Paint back to front so the mesh hides the strands behind it.
  faces.sort((a, b) => a.depth - b.depth);
  for (const { quad, depth } of faces) {
    const light = quad[0].light;
    const strength = Math.min(1, 0.55 + depth * 0.16 + light * 0.43);
    ctx.beginPath();
    for (const p of quad) ctx.lineTo(p.x * scale, p.y * scale);
    ctx.closePath();
    ctx.fillStyle = `rgb(${17 + 63 * light * strength}, ${12 + 10 * light}, 10)`;
    ctx.fill();
    ctx.strokeStyle = `rgb(${255 * strength}, ${(62 + 95 * light) * strength}, ${(10 + 68 * light) * strength})`;
    ctx.lineWidth = 0.65 + strength * 0.55;
    ctx.stroke();
  }
}

export default function FestivalArt() {
  const canvas = useRef(null);
  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    if (ctx) drawKnot(ctx);
  }, []);

  return (
    <div aria-hidden="true" className="festival-art relative mx-auto w-full max-w-[270px] md:max-w-[540px]">
      <canvas ref={canvas} width="1200" height="940" className="relative w-full" />
      <svg viewBox="0 0 600 470" className="absolute inset-0 w-full" stroke="#88898e" fill="none">
        <path d="M21 36h14m-7-7v14 M565 36h14m-7-7v14 M21 434h14m-7-7v14 M565 434h14m-7-7v14" />
      </svg>
    </div>
  );
}

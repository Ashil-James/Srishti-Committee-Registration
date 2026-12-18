import { glyphs } from './festivalGlyphs';

function Glyph({ d, x, step, typing }) {
  if (!typing) return <path d={d} transform={`translate(${x} 0)`} />;

  return (
    <g transform={`translate(${x} 0)`} style={{ '--step': step }}>
      <rect className="title-caret" width="4" height="87" fill="#FF7135" opacity="0" />
      <path className="title-glyph" d={d} />
    </g>
  );
}

export default function FestivalLettering({ inline = false, typing = false, className }) {
  return (
    <svg aria-hidden="true" viewBox={inline ? "0 0 876 87" : "0 0 494 187"} fill="currentColor" fillRule="evenodd" className={className}>
      {Array.from('SRISHTI', (letter, i) => (
        <Glyph key={i} d={glyphs[letter]} x={[0, 87, 175, 208, 295, 382, 469][i]} step={i} typing={typing} />
      ))}
      <g transform={inline ? "translate(536 0)" : "translate(0 100)"} fill="#FF7135">
        {Array.from('2027', (digit, i) => (
          <Glyph key={i} d={glyphs[digit]} x={87 * i} step={8 + i} typing={typing} />
        ))}
        {!inline && [357, 392, 427].map((x, i) => (
          <Glyph key={x} d="M0 87L45 0H66L21 87Z" x={x} step={12 + i} typing={typing} />
        ))}
      </g>
    </svg>
  );
}

import { glyphs } from './festivalGlyphs';

export default function FestivalLettering({ inline = false, className }) {
  return (
    <svg aria-hidden="true" viewBox={inline ? "0 0 876 87" : "0 0 494 187"} fill="currentColor" fillRule="evenodd" className={className}>
      {Array.from('SRISHTI', (letter, i) => (
        <path key={i} d={glyphs[letter]} transform={`translate(${[0, 87, 175, 208, 295, 382, 469][i]} 0)`} />
      ))}
      <g transform={inline ? "translate(536 0)" : "translate(0 100)"} fill="#FF7135">
        {Array.from('2026', (digit, i) => (
          <path key={i} d={glyphs[digit]} transform={`translate(${87 * i} 0)`} />
        ))}
        {!inline && (
          <path d="M357 87L402 0H423L378 87ZM392 87L437 0H458L413 87ZM427 87L472 0H493L448 87Z" />
        )}
      </g>
    </svg>
  );
}

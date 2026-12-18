// Shared angular letterforms keep the festival lockup independent of web fonts.
const glyphs = {
  S: 'M78 0H13L0 13V43L12 55H55V67H0V87H66L79 74V44L67 32H24V20H78Z',
  R: 'M0 0H65L78 13V46L66 58L82 87H54L39 60H25V87H0ZM25 20V40H53V20Z',
  I: 'M0 0H25V87H0Z',
  H: 'M0 0H25V32H54V0H79V87H54V54H25V87H0Z',
  T: 'M0 0H78V22H52V87H26V22H0Z',
  2: 'M0 0H66L79 13V43L67 55H25V67H79V87H0V47L12 35H54V21H0Z',
  0: 'M0 13L13 0H66L79 13V74L66 87H13L0 74ZM25 21V66H54V21Z',
  6: 'M78 0H13L0 13V74L13 87H66L79 74V43L67 31H25V20H78ZM25 50V67H54V50Z',
};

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

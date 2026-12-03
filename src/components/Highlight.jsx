export default function Highlight({ text, phrase }) {
  const start = phrase ? text.indexOf(phrase) : -1;
  if (start === -1) return text;
  return (
    <>
      {text.slice(0, start)}
      <span className="highlight">{phrase}</span>
      {text.slice(start + phrase.length)}
    </>
  );
}

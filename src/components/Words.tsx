// Splits text into words so each brightens as it scrolls into view (see .sd-words).
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w}{" "}</span>
      ))}
    </>
  );
}

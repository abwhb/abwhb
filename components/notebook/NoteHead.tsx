/** The black "note 03" chip and the grey handwritten label next to it. Use with note() from content/sections. */
export function NoteHead({ n, label }: { n: string; label: string }) {
  return (
    <div className="note-head">
      <span className="note-n">note {n}</span>
      <span className="note-label">{label}</span>
    </div>
  );
}

/** Spiral binding down the left edge. Rings are spaced in CSS; extra ones are clipped on short pages. */
export function Rings() {
  return (
    <div className="rings" aria-hidden>
      {Array.from({ length: 120 }, (_, i) => <span key={i} className="ring" />)}
    </div>
  );
}

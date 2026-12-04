import { dateParts } from "@/lib/thoughts";

/** The date written in the margin, journal style: big red day, small month and weekday. */
export function DateStamp({ iso }: { iso: string }) {
  const p = dateParts(iso);
  return (
    <time className="stamp" dateTime={iso}>
      <span className="stamp-day">{p.day}</span>
      <span className="stamp-month">{p.month}</span>
      <span className="stamp-week">{p.weekday}</span>
    </time>
  );
}

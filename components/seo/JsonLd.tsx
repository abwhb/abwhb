import { personGraph } from "@/lib/structured-data";

/** Renders schema.org data as a <script>. "<" is escaped so the JSON can never close the tag early. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Who this site is about. Used on the home page. */
export function PersonJsonLd() {
  return <JsonLd data={personGraph()} />;
}

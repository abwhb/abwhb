import { apiCatalog } from "@/lib/agents";

// /.well-known/api-catalog (RFC 9727): where agents find the site's APIs.
export const dynamic = "force-static";

export function GET() {
  return Response.json(apiCatalog(), {
    headers: { "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"' },
  });
}

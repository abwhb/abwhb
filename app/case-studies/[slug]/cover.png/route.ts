import { caseImage } from "@/components/studies/CaseCard";
import { findStudy } from "@/content/studies";
import { caseParams } from "@/lib/studies";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = caseParams;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const s = findStudy((await params).slug);
  return s ? caseImage(s, false) : new Response(null, { status: 404 });
}

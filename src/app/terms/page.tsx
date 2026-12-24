import { LegalDocumentBody } from "@/components/sections/shared/legal-document";
import { PageHero } from "@/components/sections/shared/page-hero";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";

export const metadata = buildMetadata({
  title: "Terms of service",
  description:
    "The terms for using scalebyzero.com, working with scalebyzero, and booking with businesses through frontdesk, its WhatsApp booking assistant.",
  path: "/terms",
});

export default function TermsPage() {
  const doc = contentService.getTerms();
  return (
    <>
      <PageHero
        eyebrow={doc.eyebrow}
        meta={<p className="font-mono text-[12px] text-muted">Last updated {doc.updated}</p>}
        title={doc.title}
        description={doc.description}
      />
      <LegalDocumentBody doc={doc} />
    </>
  );
}

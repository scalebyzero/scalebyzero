import { LegalDocumentBody } from "@/components/sections/shared/legal-document";
import { PageHero } from "@/components/sections/shared/page-hero";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description:
    "How scalebyzero collects, uses and protects personal data on its website and in frontdesk, its WhatsApp booking assistant, and the rights you have under the DPDP Act.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const doc = contentService.getPrivacyPolicy();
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

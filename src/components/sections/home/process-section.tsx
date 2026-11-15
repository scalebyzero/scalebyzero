import { Section, SectionHeader } from "@/components/ui/section";
import { contentService } from "@/services/content.service";
import { ProcessTimeline } from "./process-timeline";

export function ProcessSection() {
  const { processSteps } = contentService.getHome();

  return (
    <Section id="process" aria-labelledby="process-title">
      <SectionHeader
        id="process-title"
        eyebrow="How it works"
        title="From first call to launch in weeks, not quarters."
        description="Two-week sprints. Something real ships every time."
      />
      <ProcessTimeline steps={processSteps} />
    </Section>
  );
}

import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Section } from "@/components/ui/section";
import { LinkedInIcon } from "@/components/ui/social-icons";
import { contentService } from "@/services/content.service";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/**
 * The two people a client works with, directly under the hero.
 * Renders nothing until `founders` in `content/home.ts` is filled in.
 */
export function FoundersSection() {
  const { founders } = contentService.getHome();
  if (founders.length === 0) return null;

  return (
    <Section aria-label="Who you'll work with" containerClassName="py-10 md:py-12">
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {founders.map((founder, i) => (
          <li key={founder.name} className="bg-surface">
            <Reveal delay={i * 0.08} className="flex h-full items-center gap-5 p-6 md:p-7">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  width={128}
                  height={128}
                  className="size-16 shrink-0 border border-line object-cover md:size-20"
                />
              ) : (
                <span
                  aria-hidden
                  className="grid size-16 shrink-0 place-items-center border border-line bg-surface-2 font-mono text-lg text-muted md:size-20"
                >
                  {initials(founder.name)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                  {founder.name}
                  {founder.linkedin && (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on LinkedIn`}
                      data-sound="click"
                      className="text-muted transition-colors hover:text-accent"
                    >
                      <LinkedInIcon className="size-4" />
                    </a>
                  )}
                </p>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{founder.role}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{founder.history}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

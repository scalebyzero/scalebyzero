import Link from "next/link";
import { companyNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/ui/social-icons";
import { contentService } from "@/services/content.service";
import type { NavItem } from "@/types/content";
import { CurrentYear } from "./current-year";

const SOCIALS = [
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: siteConfig.social.github, Icon: GitHubIcon },
];

function FooterColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{title}</p>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              data-sound-hover="tick"
              className="text-[14px] text-ink-2 transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const serviceLinks = contentService.getServices().map((s) => ({ label: s.title, href: `/services/${s.slug}` }));
  const productLinks = contentService.getProducts().map((p) => ({ label: p.name, href: `/products/${p.slug}` }));

  return (
    <footer className="border-b border-line">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-5 text-[15px] font-semibold tracking-tight text-ink">{siteConfig.motto}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">{siteConfig.description}</p>
          <a
            href={`mailto:${siteConfig.email}`}
            data-sound="click"
            className="mt-6 inline-block font-mono text-[13px] text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {siteConfig.email}
          </a>
        </div>
        <FooterColumn title="Services" items={serviceLinks} />
        <FooterColumn title="Products" items={productLinks} />
        <FooterColumn title="Company" items={companyNav} />
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[12px] text-muted">
            © <CurrentYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <ul className="flex items-center gap-1">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-sound="click"
                  data-sound-hover="tick"
                  className="grid size-9 place-items-center border border-transparent text-muted transition-colors hover:border-line hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}

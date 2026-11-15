import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

/** Thin accent bar above the header. Configure or disable in `siteConfig.announcement`. */
export function AnnouncementBar() {
  const announcement = siteConfig.announcement;
  if (!announcement) return null;

  return (
    <div className="bg-accent text-accent-ink">
      <Container framed={false}>
        <Link
          href={announcement.href}
          data-sound="click"
          className="group flex h-9 items-center justify-center gap-3 text-[13px]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-80">{announcement.label}</span>
          <span className="h-3 w-px bg-current opacity-40" aria-hidden />
          <span>{announcement.text}</span>
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Container>
    </div>
  );
}

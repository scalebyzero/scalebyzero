import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

/** Four-square mark. One square carries the accent; it rotates on hover. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={cn("transition-transform duration-500 ease-out-expo group-hover:rotate-90", className)}
    >
      <rect x="1.75" y="1.75" width="8.5" height="8.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13" y="1" width="10" height="10" fill="var(--accent)" />
      <rect x="1.75" y="13.75" width="8.5" height="8.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13.75" y="13.75" width="8.5" height="8.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} home`}
      data-sound="click"
      className={cn("group flex items-center gap-2.5 text-ink", className)}
    >
      <LogoMark className="size-[22px]" />
      <span className="text-[17px] font-semibold tracking-[-0.02em]">{siteConfig.name}</span>
    </Link>
  );
}

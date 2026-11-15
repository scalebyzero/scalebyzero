import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { isExternalHref } from "@/utils/url";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-2",
  ghost: "text-ink hover:bg-surface-2",
  inverse: "bg-white text-[#0b0a09] hover:bg-white/90 [--bracket-color:#ffffff]",
};

const SIZES: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}): string {
  return cn(
    "brackets group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Adds a trailing arrow that nudges on hover. External links get ↗. */
  arrow?: boolean;
  children: ReactNode;
}

function Arrow({ external }: { external: boolean }) {
  const Glyph = external ? ArrowUpRight : ArrowRight;
  return (
    <Glyph
      aria-hidden
      className={cn(
        "size-4 transition-transform duration-300 ease-out-expo",
        external ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1",
      )}
    />
  );
}

type ButtonProps = CommonProps & ComponentPropsWithoutRef<"button">;

/** `<button>` with the house style. Plays click/hover sounds via data attributes. */
export function Button({ variant, size, arrow, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      data-sound="click"
      data-sound-hover="tick"
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
      {arrow && <Arrow external={false} />}
    </button>
  );
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/** Link styled as a button. Uses next/link for internal routes, <a target=_blank> for external. */
export function ButtonLink({ href, variant, size, arrow, className, children, ...props }: ButtonLinkProps) {
  const external = isExternalHref(href);
  const shared = {
    "data-sound": "click",
    "data-sound-hover": "tick",
    className: buttonStyles({ variant, size, className }),
    ...props,
  };

  if (external) {
    const opensTab = href.startsWith("http");
    return (
      <a href={href} {...(opensTab && { target: "_blank", rel: "noopener noreferrer" })} {...shared}>
        {children}
        {arrow && <Arrow external={opensTab} />}
      </a>
    );
  }

  return (
    <Link href={href} {...shared}>
      {children}
      {arrow && <Arrow external={false} />}
    </Link>
  );
}

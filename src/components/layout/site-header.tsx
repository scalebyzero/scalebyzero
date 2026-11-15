"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { useSound } from "@/hooks/use-sound";
import { cn } from "@/utils/cn";
import { MobileNav } from "./mobile-nav";
import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";

function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Sticky header in the framed grid: logo, nav, sound + theme cells, and a full-height CTA. */
export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(64);
  const { play } = useSound();

  const toggleMenu = () => {
    play(open ? "toggleOff" : "whoosh");
    if (!open && headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    setOpen((value) => !value);
  };
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <>
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-stretch justify-between pr-0 sm:pr-0">
        <div className="flex items-center gap-10">
          <Logo onClick={closeMenu} />
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      data-sound="click"
                      data-sound-hover="tick"
                      className={cn(
                        "relative px-3 py-2 text-[14px] transition-colors hover:text-ink",
                        active ? "text-ink" : "text-ink-2",
                      )}
                    >
                      {item.label}
                      {active && <span className="absolute inset-x-3 -bottom-[17px] h-px bg-accent" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-stretch">
          <SoundToggle className="w-12 border-l border-line" />
          <ThemeToggle className="hidden w-12 border-l border-line sm:grid" />
          <ButtonLink
            href={siteConfig.bookingHref}
            size="md"
            className="hidden h-full px-6 before:hidden md:inline-flex"
          >
            Book a call
          </ButtonLink>
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid w-14 place-items-center border-l border-line text-ink md:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </Container>
    </header>

    {/* Sibling, not child: the header's backdrop-filter would trap a fixed descendant. */}
    <MobileNav open={open} top={menuTop} pathname={pathname} onNavigate={closeMenu} />
    </>
  );
}

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { padIndex } from "@/utils/format";
import { EASE_OUT_EXPO } from "@/utils/motion";
import { ThemeToggle } from "./theme-toggle";

interface MobileNavProps {
  open: boolean;
  /** Viewport y of the header's bottom edge when the menu opened. */
  top: number;
  pathname: string;
  onNavigate: () => void;
}

/** Full-screen menu for small screens. Locks scroll and closes on Escape. */
export function MobileNav({ open, top, pathname, onNavigate }: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onNavigate();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onNavigate]);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-nav"
          aria-label="Mobile"
          style={{ top }}
          className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-y-auto bg-bg md:hidden"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <ul className="flex flex-col px-5 pt-6">
            {mainNav.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE_OUT_EXPO }}
                className="border-b border-line"
              >
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  data-sound="click"
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex items-baseline gap-4 py-5 text-3xl font-semibold tracking-tight"
                >
                  <span className="font-mono text-xs font-normal text-accent">{padIndex(i + 1)}</span>
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-3 border-t border-line p-5">
            <ButtonLink href={siteConfig.bookingHref} size="lg" arrow className="flex-1" onClick={onNavigate}>
              Book a 30-min call
            </ButtonLink>
            <ThemeToggle className="size-12 border border-line" />
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

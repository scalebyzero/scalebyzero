"use client";

import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { analytics } from "@/services/analytics.service";
import { cn } from "@/utils/cn";

/** Text link to the public inbox. Records `outbound_email_click`. */
export function MailtoLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a
      href={`mailto:${siteConfig.email}`}
      data-sound="click"
      className={cn(className)}
      onClick={() => analytics.track("outbound_email_click")}
    >
      {children ?? siteConfig.email}
    </a>
  );
}

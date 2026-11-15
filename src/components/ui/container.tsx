import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  /** Draw the vertical guide lines at the container edges (the framed look). */
  framed?: boolean;
}

/** Centered content column. All sections share this width so the guide lines align. */
export function Container({ className, framed = true, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[1200px] px-5 sm:px-8",
        framed && "md:border-x md:border-line",
        className,
      )}
      {...props}
    />
  );
}

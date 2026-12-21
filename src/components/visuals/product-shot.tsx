import Image from "next/image";
import type { Product } from "@/types/content";
import { cn } from "@/utils/cn";

interface ProductShotProps {
  product: Product;
  /** Rendered width of the desktop screenshot, for `next/image`. */
  sizes: string;
  /** Load straight away. Set it where the shot is visible without scrolling. */
  eager?: boolean;
  className?: string;
}

/**
 * Real screenshots of a project: the desktop site in a browser frame, the phone
 * version in front, on a backdrop blurred from its own colours.
 * Lifts on hover when a parent has `group/card`.
 */
export function ProductShot({ product, sizes, eager = false, className }: ProductShotProps) {
  const { name, shots, tryUrl } = product;
  const loading = eager ? "eager" : "lazy";

  return (
    <div className={cn("relative isolate grid place-items-center overflow-hidden bg-surface-2", className)}>
      <Image
        src={shots.mobile}
        alt=""
        fill
        sizes="64px"
        loading={loading}
        className="-z-10 scale-150 object-cover opacity-60 blur-2xl saturate-150"
      />

      <div className="relative aspect-[4/3] w-full max-w-2xl">
        <div className="absolute top-[10%] left-[6%] w-[82%] border border-line-strong bg-surface shadow-[0_24px_48px_-20px_rgb(0_0_0/0.5)] transition-transform duration-500 ease-out-expo group-hover/card:-translate-y-1">
          <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-2.5 py-2">
            <span className="size-1.5 bg-line-strong" />
            <span className="size-1.5 bg-line-strong" />
            <span className="size-1.5 bg-accent" />
            {tryUrl && (
              <span className="ml-2 truncate font-mono text-[10px] leading-none text-muted">
                {new URL(tryUrl).hostname.replace(/^www\./, "")}
              </span>
            )}
          </div>
          <Image
            src={shots.desktop}
            alt={`${name} on desktop`}
            width={2560}
            height={1600}
            sizes={sizes}
            loading={loading}
            className="block h-auto w-full"
          />
        </div>

        <div className="absolute right-[5%] bottom-[5%] w-[23%] border-[3px] border-surface shadow-[0_24px_40px_-12px_rgb(0_0_0/0.6)] outline outline-1 outline-line-strong transition-transform duration-500 ease-out-expo group-hover/card:-translate-y-2">
          <Image
            src={shots.mobile}
            alt={`${name} on a phone`}
            width={780}
            height={1688}
            sizes="160px"
            loading={loading}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "navy" | "stone" | "copper" | "duo";

const TONE_BG: Record<Tone, string> = {
  navy: "bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 text-stone-200",
  stone: "bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400 text-navy-700",
  copper: "bg-gradient-to-br from-copper-400 via-copper-600 to-navy-900 text-stone-100",
  duo: "bg-gradient-to-br from-navy-800 via-navy-700 to-copper-700 text-stone-100",
};

export type SmartImageProps = {
  /** Provide a real path (e.g. /images/dr-tushar.jpg) to render an optimized photo. */
  src?: string;
  alt: string;
  /** Used by next/image when a real src is set. */
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Placeholder styling when no src is set yet. */
  tone?: Tone;
  /** Caption shown on the placeholder, e.g. "Treatment room". */
  label?: string;
  rounded?: string;
};

/**
 * Swap-ready image: renders an optimized next/image when `src` is provided,
 * otherwise a tasteful on-brand placeholder. Drop real photos into /public/images
 * and pass `src` to go live — no other code changes needed.
 */
export function SmartImage({
  src,
  alt,
  width = 1200,
  height = 900,
  fill,
  sizes,
  priority,
  className,
  tone = "navy",
  label,
  rounded = "rounded-3xl",
}: SmartImageProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        {...(fill ? { fill: true } : { width, height })}
        sizes={sizes ?? "100vw"}
        priority={priority}
        className={cn("object-cover", rounded, className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "grain relative isolate flex items-center justify-center overflow-hidden",
        TONE_BG[tone],
        rounded,
        fill ? "absolute inset-0 h-full w-full" : "h-full w-full",
        className,
      )}
    >
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur">
          <ImageIcon className="h-5 w-5 opacity-80" aria-hidden />
        </span>
        <span className="text-[0.7rem] font-semibold uppercase tracking-label opacity-80">
          {label ?? "Photo placeholder"}
        </span>
      </div>
      {/* Soft vignette for depth */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_40%,rgba(0,0,0,0.25)_100%)]" />
    </div>
  );
}

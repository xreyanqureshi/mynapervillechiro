"use client";

import { useEffect } from "react";
import { RotateCcw, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

/**
 * App Router error boundary. Shows a friendly, on-brand screen (instead of a
 * raw crash) if a route throws at runtime. `reset()` re-renders the segment.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface it for debugging / monitoring.
    console.error(error);
  }, [error]);

  return (
    <section className="grain relative isolate flex min-h-[70vh] items-center overflow-hidden bg-navy-900 pt-[calc(var(--ann-h,0px)+4.5rem)] text-stone-100">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(72,120,144,0.18),transparent_60%)]"
      />
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <p className="font-display text-[5rem] leading-none text-copper-500">Oops</p>
        <h1 className="mt-2 font-display text-display-sm text-stone-50">Something went wrong on our end.</h1>
        <p className="mx-auto mt-4 max-w-md text-stone-300">
          Sorry about that — a quick refresh usually does the trick. If it keeps happening, give us a
          call and we&apos;ll help you book right over the phone.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={reset} variant="light" size="lg">
            <RotateCcw className="h-4 w-4" aria-hidden /> Try again
          </Button>
          <Button
            href={SITE.contact.phoneHref}
            variant="outline"
            size="lg"
            external
            className="!border-white/30 !text-stone-100 hover:!bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}

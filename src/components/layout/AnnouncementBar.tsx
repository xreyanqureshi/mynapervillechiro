"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

const STORAGE_KEY = "fcw-announcement";

/**
 * Dismissible site-wide announcement bar.
 *
 * The header is `fixed`, so we publish this bar's measured height as the
 * `--ann-h` CSS variable on <html>. The header (`top: var(--ann-h)`) and the
 * page heroes (top padding includes `var(--ann-h)`) read it, so spacing stays
 * correct whether the bar is shown, dismissed, or wraps to two lines.
 */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Re-show if the message text changes (version = the text itself).
  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === SITE.announcement.text) {
        setDismissed(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Keep --ann-h in sync with the actual rendered height.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (dismissed) {
      root.style.setProperty("--ann-h", "0px");
      return;
    }
    const el = ref.current;
    if (!el) return;
    const setVar = () => root.style.setProperty("--ann-h", `${el.offsetHeight}px`);
    setVar();
    const ro = new ResizeObserver(setVar);
    ro.observe(el);
    return () => ro.disconnect();
  }, [dismissed]);

  if (dismissed) return null;

  const onDismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, SITE.announcement.text);
    } catch {
      /* ignore */
    }
    setDismissed(true);
  };

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 top-0 z-[60] bg-navy-900 text-stone-100"
    >
      <div className="grain absolute inset-0 opacity-30" aria-hidden />
      <div className="relative z-10 mx-auto flex max-w-[1240px] items-center justify-center gap-3 px-9 py-2 text-center sm:px-6">
        <p className="text-[0.78rem] leading-snug sm:text-sm">
          <span className="text-stone-200">{SITE.announcement.text}</span>{" "}
          <a
            href={SITE.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-copper-400 underline-offset-2 hover:underline"
          >
            {SITE.announcement.linkLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss announcement"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-white/10 hover:text-stone-100"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

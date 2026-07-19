"use client";

import { CalendarCheck, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Sticky conversion bar pinned to the bottom on mobile only.
 * Always-visible click-to-call + Book actions. Hidden on lg+.
 */
export function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="border-t border-navy-900/10 bg-stone-100/90 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href={SITE.contact.smsHref}
            aria-label="Text the practice"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-navy-800/25 bg-stone-50 font-semibold text-navy-900 transition-colors active:bg-navy-900/5"
          >
            <MessageCircle className="h-4 w-4 text-copper-600" aria-hidden />
            Text
          </a>
          <a
            href={SITE.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-full bg-copper-600 font-semibold text-white shadow-glow transition-colors active:bg-copper-700"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden />
            Work With Me
          </a>
        </div>
      </div>
    </div>
  );
}

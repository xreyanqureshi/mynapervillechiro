"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

// Map JS getDay() (0 = Sunday) to SITE.hours order (Mon-first).
const jsDayToHoursIndex = [6, 0, 1, 2, 3, 4, 5];

/**
 * Office hours card with a "Today" highlight computed on the client, so it
 * reflects the visitor's current weekday rather than the (static) build date.
 * Before mount `today` is null → no row highlighted, matching the server HTML
 * (avoids a hydration mismatch); the correct row lights up after mount.
 */
export function OfficeHours() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  return (
    <div className="rounded-3xl border border-stone-300/70 bg-stone-50 p-7">
      <div className="flex items-center gap-2.5">
        <Clock className="h-5 w-5 text-copper-600" aria-hidden />
        <h2 className="font-display text-xl text-navy-900">Office Hours</h2>
      </div>
      <dl className="mt-5 divide-y divide-stone-300/70">
        {SITE.hours.map((h, i) => {
          const isToday = today !== null && jsDayToHoursIndex[today] === i;
          const closed = !h.open;
          return (
            <div
              key={h.day}
              className={cn(
                "flex items-center justify-between py-2.5 text-sm",
                isToday && "rounded-lg bg-copper-50/70 px-3",
              )}
            >
              <dt className={cn("font-medium", isToday ? "text-copper-700" : "text-navy-800")}>
                {h.day}
                {isToday && <span className="ml-2 text-xs font-semibold uppercase tracking-wide">Today</span>}
              </dt>
              <dd className={cn(closed ? "text-navy-600" : "text-navy-700")}>{h.label}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

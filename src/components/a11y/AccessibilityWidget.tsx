"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Type,
  Contrast,
  CaseSensitive,
  Underline,
  MousePointer2,
  PauseCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Self-hosted accessibility widget — a floating button on every page that opens
 * a panel of on-page adjustments. No third-party service, no account, no external
 * requests: preferences are stored in localStorage and applied to <html> via
 * data-a11y-* attributes (see globals.css). A tiny inline script in the root
 * layout re-applies saved prefs before paint to avoid a flash.
 */

type Prefs = {
  /** Text size step: 0 = default, 1 = 112.5%, 2 = 125%. */
  text: 0 | 1 | 2;
  contrast: boolean;
  font: boolean;
  links: boolean;
  cursor: boolean;
  motion: boolean;
};

const STORAGE_KEY = "fcw-a11y";
const DEFAULTS: Prefs = {
  text: 0,
  contrast: false,
  font: false,
  links: false,
  cursor: false,
  motion: false,
};

function applyPrefs(p: Prefs) {
  const el = document.documentElement;
  const flag = (name: string, on: boolean, value = "on") =>
    on ? el.setAttribute(name, value) : el.removeAttribute(name);

  flag("data-a11y-text", p.text > 0, String(p.text));
  flag("data-a11y-contrast", p.contrast);
  flag("data-a11y-font", p.font);
  flag("data-a11y-links", p.links);
  flag("data-a11y-cursor", p.cursor);
  flag("data-a11y-motion", p.motion, "off");
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sync UI state with whatever the inline no-flash script already applied.
  useEffect(() => {
    setPrefs(loadPrefs());
  }, []);

  const commit = useCallback((next: Prefs) => {
    setPrefs(next);
    applyPrefs(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable — prefs still apply for this session */
    }
  }, []);

  const patch = useCallback(
    (delta: Partial<Prefs>) => commit({ ...prefs, ...delta }),
    [commit, prefs],
  );

  const reset = useCallback(() => commit(DEFAULTS), [commit]);

  // Close on Escape; restore focus to the trigger.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Move focus into the panel when it opens.
  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [open]);

  const anyActive =
    prefs.text > 0 ||
    prefs.contrast ||
    prefs.font ||
    prefs.links ||
    prefs.cursor ||
    prefs.motion;

  return (
    <div className="fixed bottom-[5.5rem] left-4 z-50 print:hidden lg:bottom-6">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Accessibility options"
          className="absolute bottom-full left-0 mb-3 w-[min(19rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-stone-300/70 bg-stone-50 shadow-lift"
        >
          <div className="flex items-center justify-between border-b border-stone-300/70 bg-navy-900 px-4 py-3">
            <span className="flex items-center gap-2 font-display text-sm font-semibold text-stone-50">
              <Accessibility className="h-4 w-4 text-copper-400" aria-hidden />
              Accessibility
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close accessibility options"
              className="flex h-7 w-7 items-center justify-center rounded-full text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div className="p-2">
            <ToggleRow
              icon={Type}
              label="Larger text"
              state={prefs.text === 0 ? "Off" : `${[100, 112, 125][prefs.text]}%`}
              active={prefs.text > 0}
              onClick={() => patch({ text: (((prefs.text + 1) % 3) as Prefs["text"]) })}
            />
            <ToggleRow
              icon={Contrast}
              label="Higher contrast"
              active={prefs.contrast}
              onClick={() => patch({ contrast: !prefs.contrast })}
            />
            <ToggleRow
              icon={CaseSensitive}
              label="Readable font"
              active={prefs.font}
              onClick={() => patch({ font: !prefs.font })}
            />
            <ToggleRow
              icon={Underline}
              label="Highlight links"
              active={prefs.links}
              onClick={() => patch({ links: !prefs.links })}
            />
            <ToggleRow
              icon={MousePointer2}
              label="Bigger cursor"
              active={prefs.cursor}
              onClick={() => patch({ cursor: !prefs.cursor })}
            />
            <ToggleRow
              icon={PauseCircle}
              label="Pause animations"
              active={prefs.motion}
              onClick={() => patch({ motion: !prefs.motion })}
            />
          </div>

          <div className="border-t border-stone-300/70 p-2">
            <button
              type="button"
              onClick={reset}
              disabled={!anyActive}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-900/5 disabled:cursor-not-allowed disabled:text-navy-400 disabled:hover:bg-transparent"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset all
            </button>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Accessibility options"
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lift ring-1 ring-white/10 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-14 sm:w-14",
          anyActive && "ring-2 ring-copper-400",
        )}
      >
        <Accessibility className="h-6 w-6 text-copper-400" aria-hidden />
      </button>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  state,
  active,
  onClick,
}: {
  icon: typeof Type;
  label: string;
  state?: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
        active ? "bg-copper-600/10 text-navy-900" : "text-navy-800 hover:bg-navy-900/5",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          active ? "bg-copper-600 text-white" : "bg-navy-900/5 text-navy-700",
        )}
      >
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <span className="flex-1">{label}</span>
      <span
        className={cn(
          "text-xs font-semibold uppercase tracking-wide",
          active ? "text-copper-700" : "text-navy-600",
        )}
      >
        {state ?? (active ? "On" : "Off")}
      </span>
    </button>
  );
}

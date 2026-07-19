"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { NAV } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Which dropdown is open, keyed by the item's href (null = none).
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Lock scroll when the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close the mobile drawer and any open dropdown on Escape (keyboard users).
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Interior pages open on a dark PageHero, so the header must be solid from the
  // top to keep the (dark) logo + nav legible. Only the homepage's light hero
  // gets the airy transparent header at the top.
  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-[var(--ann-h,0px)] z-50 transition-all duration-300 ease-spring",
        solid
          ? "border-b border-stone-300/70 bg-stone-100/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1240px] items-center justify-between px-5 sm:px-6 lg:px-8 [--header-h:4.5rem]">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const open = openMenu === item.href;
            return item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.href)}
                onMouseLeave={() => setOpenMenu(null)}
                // Keyboard users: open on focus entering the group, close when it leaves.
                onFocus={() => setOpenMenu(item.href)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu(null);
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item.href) ? "text-navy-900" : "text-navy-700 hover:text-navy-900",
                  )}
                  aria-expanded={open}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")}
                    aria-hidden
                  />
                </Link>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-stone-300/70 bg-stone-50 p-2 shadow-lift">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="group flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors hover:bg-navy-900/5"
                          >
                            <span className="text-sm font-semibold text-navy-900">{child.label}</span>
                            {child.description && (
                              <span className="text-xs text-navy-600">{child.description}</span>
                            )}
                          </Link>
                        ))}
                        {item.href === "/services" && (
                          <Link
                            href="/services"
                            className="mt-1 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-stone-100 transition-colors hover:bg-navy-950"
                          >
                            View all services
                            <span aria-hidden>→</span>
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href) ? "text-navy-900" : "text-navy-700 hover:text-navy-900",
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={SITE.booking.url} size="sm" className="hidden sm:inline-flex">
            {SITE.booking.label}
          </Button>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy-900 transition-colors hover:bg-navy-900/5 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[calc(var(--ann-h,0px)+4.5rem)] z-40 overflow-y-auto bg-stone-100 lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Mobile">
              {NAV.map((item) => (
                <div key={item.href} className="border-b border-stone-300/60 last:border-0">
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 font-display text-2xl text-navy-900"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="-mt-1 flex flex-col gap-1 pb-4 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="py-2 text-base text-navy-600"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Button href={SITE.booking.url} size="lg" className="w-full">
                  {SITE.booking.label}
                </Button>
                <Button href={SITE.contact.phoneHref} variant="outline" size="lg" external className="w-full">
                  <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

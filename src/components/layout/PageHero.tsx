import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-navy-900 pt-[calc(var(--ann-h,0px)+4.5rem+3rem)] text-stone-100">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_85%_-10%,rgba(72,120,144,0.18),transparent_55%)]"
      />
      <Container className="pb-16 pt-6 sm:pb-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-stone-400">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-copper-400">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-stone-300">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 text-stone-600" aria-hidden />}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && <span className="eyebrow !text-copper-400">{eyebrow}</span>}
        <h1 className="mt-4 max-w-3xl text-display-lg text-stone-50 text-balance">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-stone-300">{lede}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[70vh] items-center overflow-hidden bg-navy-900 pt-[calc(var(--ann-h,0px)+4.5rem)] text-stone-100">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(72,120,144,0.18),transparent_60%)]"
      />
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <p className="font-display text-[7rem] leading-none text-copper-500">404</p>
        <h1 className="mt-2 font-display text-display-sm text-stone-50">This page took a rest day.</h1>
        <p className="mx-auto mt-4 max-w-md text-stone-300">
          We couldn&apos;t find what you were looking for — but we can definitely help with your back,
          neck, and everything in between.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="light" size="lg">
            <Home className="h-4 w-4" aria-hidden /> Back home
          </Button>
          <Button href={SITE.contact.phoneHref} variant="outline" size="lg" external className="!border-white/30 !text-stone-100 hover:!bg-white/10">
            <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}

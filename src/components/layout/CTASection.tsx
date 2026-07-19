import { Phone, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection({
  eyebrow = "Book your visit",
  title = "Ready to feel like yourself again?",
  lede = "Same-week appointments are usually available. Book online in under a minute — or call and talk to a real person.",
}: {
  eyebrow?: string;
  title?: string;
  lede?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-stone-200 py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="section-dark grain relative isolate overflow-hidden rounded-[2.5rem] bg-navy-900 px-6 py-14 text-center text-stone-100 shadow-lift sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_50%_-10%,rgba(11,148,68,0.20),transparent_60%),radial-gradient(60%_90%_at_15%_120%,rgba(72,120,144,0.18),transparent_55%)]"
            />
            <span className="eyebrow !text-copper-400 mx-auto justify-center">{eyebrow}</span>
            <h2 className="mx-auto mt-5 max-w-2xl text-display-md text-stone-50 text-balance">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-stone-300">{lede}</p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={SITE.booking.url} size="lg">
                {SITE.booking.label}
              </Button>
              <Button href={SITE.contact.phoneHref} variant="light" size="lg" external>
                <Phone className="h-4 w-4" aria-hidden /> {SITE.contact.phone}
              </Button>
            </div>

            <div className="mt-9 flex items-center justify-center gap-2 text-sm text-stone-400">
              <MapPin className="h-4 w-4 text-copper-400" aria-hidden />
              {SITE.address.full}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

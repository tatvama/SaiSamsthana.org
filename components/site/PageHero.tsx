import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LotusDivider, MandalaRing, Om } from "@/components/decor/Ornaments";

// Above-the-fold hero — uses CSS entrance animations (.animate-rise) so it
// paints immediately, with no dependency on JS hydration or scroll observers.
export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumb: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-aura pb-16 pt-32 md:pb-20 md:pt-44">
      <MandalaRing
        className="absolute -right-24 -top-10 h-80 w-80 text-saffron-300/40"
        spin
      />
      <MandalaRing className="absolute -bottom-32 -left-24 h-72 w-72 text-gold-400/30" spin />
      <Om className="absolute right-10 top-28 hidden text-7xl text-maroon-700/5 md:block" />

      <div className="relative mx-auto w-full max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="animate-rise mb-6 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-soft"
          style={{ animationDelay: "0s" }}
        >
          <Link href="/" className="transition-colors hover:text-saffron-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
          <span className="text-maroon-800">{crumb}</span>
        </nav>

        {eyebrow && (
          <p
            className="animate-rise font-script text-2xl text-temple-green sm:text-3xl"
            style={{ animationDelay: "0.08s" }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          className="animate-rise mx-auto mt-1 max-w-4xl text-balance text-4xl leading-tight sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.16s" }}
        >
          {title}
        </h1>
        <div className="animate-rise" style={{ animationDelay: "0.24s" }}>
          <LotusDivider className="mt-6" />
        </div>
        {subtitle && (
          <p
            className="animate-rise mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg"
            style={{ animationDelay: "0.32s" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

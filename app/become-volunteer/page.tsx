import Link from "next/link";
import {
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Mail,
  Music2,
  Phone,
  Sparkles,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import {
  CornerFlourish,
  LotusDivider,
  LotusMark,
  MandalaRing,
  Om,
} from "@/components/decor/Ornaments";
import { site, volunteer } from "@/lib/content";

export const metadata = {
  title: "Become a Volunteer",
  description:
    "Offer your time, skills, and heart in the service of Shirdi Sai Baba. Discover the many ways to serve through seva with Sai Samsthana.",
};

const wayIcons = [
  Utensils, // Serve Annadhana
  HeartHandshake, // Care for Elders
  GraduationCap, // Support Education
  Sparkles, // Goshala Seva
  Music2, // Events & Bhajans
  Stethoscope, // Skills & Outreach
];

const steps = [
  {
    title: "Open Your Heart",
    desc: "Come to us with a willing spirit. No experience is needed — only the wish to serve with love and humility.",
  },
  {
    title: "Choose Your Seva",
    desc: "Pick a way to serve that calls to you — from the kitchen to the Goshala, the classroom to the satsang.",
  },
  {
    title: "Serve with Devotion",
    desc: "Join our family of sevaks and offer your hands, time, and care at the lotus feet of Shirdi Sai Baba.",
  },
];

export default function BecomeVolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow={volunteer.eyebrow}
        title={volunteer.title}
        subtitle={volunteer.lead}
        crumb="Become a Volunteer"
      />

      {/* Intro quote band */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <Om className="mx-auto mb-4 block text-3xl text-saffron-500" />
            <p className="text-balance font-display text-2xl leading-snug text-maroon-800 sm:text-3xl">
              When service is done with love, Sai Baba Himself accepts it.
            </p>
            <LotusDivider className="mt-7" />
          </Reveal>
        </div>
      </section>

      {/* Ways to Serve */}
      <section className="bg-cream-100 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Many Hands, One Heart"
            title="Ways to Serve"
            subtitle="Every offering of time and skill becomes a blessing. Find the seva that speaks to your heart."
          />

          <StaggerGroup className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {volunteer.ways.map((way, i) => {
              const Icon = wayIcons[i % wayIcons.length];
              return (
                <StaggerItem key={way.title}>
                  <article className="group relative h-full overflow-hidden rounded-3xl border border-sand/60 bg-white p-7 shadow-[0_18px_44px_-30px_rgba(58,15,17,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:border-saffron-300 hover:shadow-[0_30px_60px_-30px_rgba(106,29,32,0.45)]">
                    <CornerFlourish className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 text-saffron-300/30" />
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-100 to-saffron-200 text-saffron-600 ring-1 ring-saffron-300/50 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-xl text-maroon-800">
                      {way.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {way.desc}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <MandalaRing className="absolute -left-24 top-10 h-72 w-72 text-saffron-300/25" spin />
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="The Path of Seva"
                title="How You Can Begin"
                align="left"
                subtitle="Seva — selfless service — is the simplest and most beautiful form of worship. To volunteer with Sai Samsthana, you need nothing but a loving heart."
              />
              <Reveal delay={0.1}>
                <blockquote className="mt-6 rounded-2xl border-l-4 border-saffron-500 bg-saffron-50/70 p-5 font-display text-lg italic leading-relaxed text-maroon-800">
                  Rooted in Shraddha and Saburi — faith and patience — every
                  small act of service becomes an offering to the Divine.
                </blockquote>
              </Reveal>
            </Reveal>

            <div className="lg:col-span-7">
              <StaggerGroup className="grid gap-5">
                {steps.map((step, i) => (
                  <StaggerItem key={step.title}>
                    <div className="group flex items-start gap-5 rounded-2xl border border-sand/60 bg-white p-6 transition-colors hover:border-saffron-300">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-700 font-display text-lg font-semibold text-white shadow-[0_10px_24px_-12px_rgba(106,29,32,0.7)]">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg text-maroon-800">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Container>
      </section>

      {/* Why volunteer — maroon band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-800 to-maroon-900 py-20 md:py-28">
        <MandalaRing className="absolute -right-20 -top-16 h-72 w-72 text-gold-400/20" spin />
        <MandalaRing className="absolute -bottom-24 -left-16 h-72 w-72 text-saffron-300/15" spin />
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <LotusMark className="mx-auto h-8 w-14 text-gold-400" />
            <h2 className="mt-4 text-balance text-3xl !text-white sm:text-4xl">
              Why Offer Your Seva?
            </h2>
            <LotusDivider className="mt-5" tone="cream" />
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-7 md:grid-cols-3">
            {[
              {
                title: "Serve the Divine",
                desc: "In every devotee fed and every elder comforted, we serve Baba Himself — for true worship is service to humanity.",
              },
              {
                title: "Grow Within",
                desc: "Selfless service quiets the mind and opens the heart, leading the sevak gently along the path of inner realisation.",
              },
              {
                title: "Join a Family",
                desc: "Every volunteer becomes part of a sacred family of devotees, united by Shraddha, Saburi, and the grace of Sai Baba.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur transition-colors hover:bg-white/[0.1]">
                  <Sparkles className="h-7 w-7 text-gold-300" />
                  <h3 className="mt-4 font-display text-xl !text-gold-300">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/80">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Closing CTA — get in touch */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 py-20 md:py-24">
        <Om className="absolute left-6 top-1/2 -translate-y-1/2 text-[12rem] text-white/10" />
        <MandalaRing className="absolute -bottom-16 -right-16 h-72 w-72 text-white/10" spin />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
          <Reveal>
            <HandHeart className="mx-auto h-9 w-9 text-gold-300" />
            <p className="mt-4 text-balance font-display text-3xl leading-snug sm:text-4xl">
              Ready to lend a hand in seva?
            </p>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/85">
              Reach out to us and our family of sevaks will guide you to the
              service that fits your heart, your skills, and your time. Every
              pair of hands is a blessing.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`tel:${site.helplineTel}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-maroon-800 transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 text-saffron-600" /> Call Us
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 px-7 py-4 text-sm font-semibold text-maroon-900 transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" /> Email Us
              </a>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <HeartHandshake className="h-4 w-4" /> Donate Instead
              </Link>
            </div>

            <p className="mt-6 text-sm text-white/80">
              Call{" "}
              <span className="font-semibold text-white">{site.helpline}</span>{" "}
              or write to{" "}
              <span className="font-semibold text-white">{site.email}</span>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

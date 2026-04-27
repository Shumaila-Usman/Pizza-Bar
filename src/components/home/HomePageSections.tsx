"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DealCard } from "@/components/DealCard";
import { HOME } from "@/data/site-content";
import { HOME_FEATURED_CATEGORIES, PIZZA_DEALS, SITE } from "@/data/menu";
import { Reveal } from "@/components/motion/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function HomePageSections() {
  const previewDeals = PIZZA_DEALS.slice(0, 4);
  return (
    <>
      <section className="border-b border-gold/15 bg-parchment-light py-16 text-umber">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <p className="max-w-3xl font-display text-lg text-charcoal/90 md:text-xl">
              {HOME.heritageLead}
            </p>
            <h2 className="mt-8 font-display text-3xl text-charcoal md:text-4xl">
              A Georgetown landmark since {SITE.established}
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-umber/90 md:text-lg">
              {HOME.heritageBody.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-charcoal py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="font-display text-3xl text-gold md:text-4xl">
              {HOME.experienceTitle}
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 text-cream/80">
              {HOME.experienceBody.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-12" delay={0.08}>
            <h3 className="font-display text-2xl text-cream">{HOME.craftTitle}</h3>
            <p className="mt-3 max-w-3xl text-cream/75">{HOME.craftBody}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-parchment-map py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="font-display text-3xl text-cream md:text-4xl">
              {HOME.nightTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-cream/75">{HOME.nightBody}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOME.quotes.map((q, i) => (
              <Reveal key={q.attribution} delay={0.06 * i}>
                <motion.blockquote
                  whileHover={{ y: -6, transition: { duration: 0.35, ease } }}
                  className="card-lift h-full rounded-lg border border-gold/25 bg-charcoal/75 p-6 shadow-lg"
                >
                  <p className="text-sm italic leading-relaxed text-cream/90">
                    “{q.quote}”
                  </p>
                  <footer className="mt-4 font-display text-xs uppercase tracking-widest text-gold/90">
                    — {q.attribution}
                  </footer>
                </motion.blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-charcoal py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="font-display text-3xl text-gold md:text-4xl">
              Royal favourites
            </h2>
            <p className="mt-3 max-w-3xl text-cream/70">{HOME.favouritesSub}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_FEATURED_CATEGORIES.map((c, i) => (
              <Reveal key={c.id} delay={0.05 * i}>
                <motion.li whileHover={{ y: -4 }} transition={{ duration: 0.35, ease }}>
                  <Link
                    href={c.href}
                    className="card-lift block rounded-lg border border-gold/30 bg-charcoal/80 p-5 font-display text-lg text-cream shadow-md hover:border-gold hover:text-gold"
                  >
                    {c.label}
                  </Link>
                </motion.li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-parchment-map py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 className="font-display text-3xl text-cream md:text-4xl">
                Pickup deals
              </h2>
              <p className="mt-2 max-w-xl text-cream/70">{HOME.dealsSub}</p>
            </Reveal>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/pizza-deals"
                className="inline-block rounded-md border-2 border-gold px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10"
              >
                View all deals
              </Link>
            </motion.div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {previewDeals.map((d, i) => (
              <Reveal key={d.id} delay={0.06 * i}>
                <DealCard deal={d} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-charcoal py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="font-display text-3xl text-gold md:text-4xl">
              Why locals choose Royal
            </h2>
            <p className="mt-3 max-w-3xl text-cream/75">{HOME.whySub}</p>
          </Reveal>
          <motion.div
            className="mt-8"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/why-were-better"
              className="inline-flex rounded-md border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10"
            >
              See why we’re different
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-parchment-map py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <div className="grid gap-10 rounded-lg border border-gold/30 bg-charcoal/85 p-8 shadow-[0_0_80px_rgba(201,154,58,0.12)] md:grid-cols-2 md:p-10">
              <div>
                <h2 className="font-display text-3xl text-gold">Visit the Royal</h2>
                <p className="mt-4 text-cream/85">{SITE.address.full}</p>
                <p className="mt-3 text-sm text-cream/70">
                  <span className="font-semibold text-gold">Hours:</span> {SITE.hours}
                </p>
                <div className="mt-6 flex flex-col gap-2 text-sm">
                  {SITE.phones.map((p) => (
                    <motion.a
                      key={p.href}
                      href={p.href}
                      whileHover={{ x: 4, color: "#c99a3a" }}
                      className="text-gold"
                    >
                      {p.display}
                    </motion.a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center gap-3">
                <motion.a
                  href={SITE.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="ribbon-red rounded-md py-3 text-center font-semibold text-cream"
                >
                  Order Now
                </motion.a>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/contact"
                    className="block rounded-md border-2 border-gold py-3 text-center font-semibold text-gold hover:bg-gold/10"
                  >
                    Contact & directions
                  </Link>
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ABOUT } from "@/data/site-content";
import { SITE } from "@/data/menu";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutPageBody() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,300px)]">
        <div className="space-y-8 text-cream/85">
          <Reveal>
            <div className="space-y-5">
              <p>
                Since {SITE.established}, {SITE.name} — known to many as{" "}
                <span className="text-gold">{SITE.shortName}</span> — has been a gathering
                place where Guelph Street slows down just long enough for a hot slice, a
                loaded sub, and a cold drink with friends.
              </p>
              <p>
                We believe a neighbourhood restaurant should feel rooted: familiar faces
                behind the counter, recipes that reward loyalty, and portions that respect
                hard-working families. Our kitchen focuses on stone-baked pizzas, hearty
                Italian-American classics, wings done right, and the sides that complete a
                real meal — not a stripped-down, one-note menu.
              </p>
              <p>
                Whether you are picking up after the game, feeding a crowd, or treating the
                office, we cook like our reputation rides on every order — because in
                Georgetown, it does.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="font-display text-2xl text-gold md:text-3xl">
              {ABOUT.timelineTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-cream/80">{ABOUT.timelineIntro}</p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {ABOUT.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.08 * i}>
                <motion.article
                  whileHover={{ y: -6, transition: { duration: 0.35, ease } }}
                  className="card-lift h-full rounded-lg border border-gold/25 bg-charcoal/70 p-5 shadow-lg"
                >
                  <h3 className="font-display text-lg text-gold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/80">{pillar.body}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h2 className="font-display text-2xl text-gold">{ABOUT.communityTitle}</h2>
            <div className="mt-4 max-w-3xl space-y-4 text-cream/80">
              {ABOUT.communityBody.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <p className="max-w-3xl border-l-2 border-gold/50 pl-5 text-lg italic text-cream/90">
              {ABOUT.closing}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/menu"
                  className="ribbon-red inline-block rounded-md px-6 py-2.5 text-sm font-semibold text-cream"
                >
                  View menu
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-block rounded-md border border-gold/40 px-6 py-2.5 text-sm text-gold hover:bg-gold/10"
                >
                  Visit us
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </div>

        <Reveal className="flex justify-center md:justify-end" delay={0.1}>
          <motion.div
            className="relative aspect-square w-full max-w-[280px]"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 rounded-full border-gold-double bg-charcoal/60 shadow-[0_0_50px_rgba(201,154,58,0.2)]" />
            <Image
              src="/assets/royal-logo.png"
              alt={`${SITE.name} seal`}
              fill
              className="object-contain p-6"
              sizes="280px"
            />
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/menu";

const ease = [0.22, 1, 0.36, 1] as const;

type HeroProps = {
  variant?: "home" | "inner";
  title?: string;
  subtitle?: string;
};

export function Hero({ variant = "home", title, subtitle }: HeroProps) {
  if (variant === "inner") {
    return (
      <section className="relative overflow-hidden border-b border-gold/20 bg-parchment-map">
        <div className="pointer-events-none absolute inset-0 bg-gold-shine opacity-40" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-royal-red/25 blur-3xl"
          animate={{ opacity: [0.2, 0.4, 0.2], x: [0, -12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-display text-3xl font-semibold tracking-wide text-cream text-engraved md:text-4xl lg:text-5xl"
          >
            {title}
          </motion.h1>
          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
              className="mt-4 max-w-2xl text-base text-cream/80 md:text-lg"
            >
              {subtitle}
            </motion.p>
          ) : null}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 h-px max-w-md origin-left exotic-shimmer-line"
          />
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-parchment-map">
      <div className="pointer-events-none absolute inset-0 bg-gold-shine" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-gold/20 blur-2xl"
        animate={{ y: [0, -18, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[5%] bottom-[15%] h-52 w-52 rounded-full bg-royal-red/20 blur-3xl"
        animate={{ y: [0, 14, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-gold/90"
          >
            Georgetown since {SITE.established}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="mt-4 font-display text-4xl font-semibold leading-tight tracking-wide text-cream text-engraved md:text-5xl lg:text-6xl"
          >
            Eat Well. Drink Well. Live Royal.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 max-w-xl text-base text-cream/85 md:text-lg"
          >
            Stone-baked pizza, loaded subs, wings, pastas, and local favourites in the
            heart of Georgetown — where every pickup feels a little like opening a
            treasure map.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              href={SITE.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(201,154,58,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="ribbon-red inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Order Now
            </motion.a>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-md border-2 border-gold bg-transparent px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                View Menu
              </Link>
            </motion.div>
            <motion.a
              href={SITE.phones[0].href}
              whileHover={{ scale: 1.03, borderColor: "rgba(201,154,58,0.7)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-md border border-cream/25 px-6 py-3 text-sm font-semibold text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Call Us
            </motion.a>
          </motion.div>
        </div>

        <div className="flex justify-center md:justify-end">
          <motion.div
            className="relative aspect-square w-full max-w-[280px] md:max-w-[320px]"
            initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease }}
          >
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full border-gold-double bg-charcoal/40 shadow-[0_0_60px_rgba(201,154,58,0.2)]"
              animate={{
                boxShadow: [
                  "0 0 40px rgba(201,154,58,0.15)",
                  "0 0 70px rgba(201,154,58,0.35)",
                  "0 0 40px rgba(201,154,58,0.15)",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              <Image
                src="/assets/royal-logo.png"
                alt={`${SITE.name} circular seal`}
                fill
                className="object-contain p-4 drop-shadow-xl"
                sizes="(max-width:768px) 280px, 320px"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

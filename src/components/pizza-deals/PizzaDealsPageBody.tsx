"use client";

import { motion } from "framer-motion";
import { DealCard } from "@/components/DealCard";
import { Reveal } from "@/components/motion/Reveal";
import { DEALS } from "@/data/site-content";
import { PIZZA_DEALS, SITE } from "@/data/menu";

export function PizzaDealsPageBody() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Reveal>
        <h2 className="font-display text-2xl text-gold md:text-3xl">{DEALS.introTitle}</h2>
        <div className="mt-4 max-w-3xl space-y-4 text-cream/80">
          {DEALS.introParas.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-12" delay={0.06}>
        <h3 className="font-display text-xl text-cream">{DEALS.policyTitle}</h3>
        <ul className="mt-4 max-w-3xl list-inside list-disc space-y-2 text-sm text-cream/75">
          {DEALS.policyBullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </Reveal>

      <div className="mb-10 mt-14 flex flex-wrap items-center justify-between gap-4">
        <Reveal className="max-w-2xl text-sm text-cream/75">
          Prices and offers may change — confirm when you order online or by phone. Our
          crew can suggest the cleanest swap if an item is temporarily unavailable.
        </Reveal>
        <motion.a
          href={SITE.orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(201,154,58,0.3)" }}
          whileTap={{ scale: 0.97 }}
          className="ribbon-red rounded-md px-6 py-3 text-sm font-semibold text-cream"
        >
          Order deals online
        </motion.a>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {PIZZA_DEALS.map((d, i) => (
          <Reveal key={d.id} delay={0.04 * (i % 4)}>
            <DealCard deal={d} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

"use client";

import type { PizzaDeal } from "@/data/menu";
import { formatCurrency } from "@/lib/format";
import { motion } from "framer-motion";

export function DealCard({ deal }: { deal: PizzaDeal }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        boxShadow: "0 20px 50px rgba(0,0,0,0.35), 0 0 40px rgba(201,154,58,0.15)",
      }}
      className="card-lift bg-parchment-light rounded-lg border border-umber/30 p-5 text-umber shadow-md"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-charcoal">{deal.title}</h3>
        <motion.p
          layout
          className="rounded border border-gold/50 bg-charcoal px-3 py-1 text-lg font-bold text-gold"
          whileHover={{ scale: 1.05 }}
        >
          {formatCurrency(deal.price)}
        </motion.p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-umber/90">{deal.description}</p>
    </motion.article>
  );
}

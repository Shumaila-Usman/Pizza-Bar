"use client";

import type { PizzaPrices, SimpleMenuItem, SpecialtyPizza } from "@/data/menu";
import { formatCurrency } from "@/lib/format";
import { motion } from "framer-motion";

const sizeLabels: { key: keyof PizzaPrices; short: string }[] = [
  { key: "S", short: "S" },
  { key: "M", short: "M" },
  { key: "L", short: "L" },
  { key: "XL", short: "XL" },
  { key: "P", short: "P" },
];

function PriceGrid({ prices }: { prices: PizzaPrices }) {
  return (
    <div className="mt-3 grid grid-cols-5 gap-1 text-center text-xs sm:text-sm">
      {sizeLabels.map(({ key, short }) => (
        <div key={key} className="rounded border border-gold/25 bg-charcoal/50 py-1.5">
          <div className="text-[10px] uppercase text-gold/80">{short}</div>
          <div className="font-semibold text-cream">{formatCurrency(prices[key])}</div>
        </div>
      ))}
    </div>
  );
}

export function SpecialtyPizzaCard({ pizza }: { pizza: SpecialtyPizza }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -5,
        boxShadow: "0 16px 40px rgba(0,0,0,0.4), 0 0 30px rgba(201,154,58,0.12)",
      }}
      className="card-lift border-gold-double rounded-lg bg-charcoal/80 p-5 shadow-lg ring-1 ring-gold/10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-gold">{pizza.name}</h3>
        <p className="text-sm text-cream/70">
          Starting at {formatCurrency(pizza.startingAt)}
        </p>
      </div>
      <dl className="mt-3 space-y-1 text-sm text-cream/85">
        <div>
          <dt className="inline text-gold/90">Sauce: </dt>
          <dd className="inline">{pizza.sauce}</dd>
        </div>
        <div>
          <dt className="inline text-gold/90">Toppings: </dt>
          <dd className="inline">{pizza.toppings}</dd>
        </div>
        {pizza.drizzle ? (
          <div>
            <dt className="inline text-gold/90">Drizzle: </dt>
            <dd className="inline">{pizza.drizzle}</dd>
          </div>
        ) : null}
        {pizza.choiceOfDrizzle ? (
          <div>
            <dt className="inline text-gold/90">Choice of Drizzle: </dt>
            <dd className="inline">{pizza.choiceOfDrizzle}</dd>
          </div>
        ) : null}
      </dl>
      <PriceGrid prices={pizza.prices} />
    </motion.article>
  );
}

export function SimpleItemCard({ item }: { item: SimpleMenuItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-15px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ x: 4, borderColor: "rgba(201,154,58,0.55)" }}
      className="flex flex-col gap-1 rounded-lg border border-gold/25 bg-charcoal/70 p-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div>
        <h3 className="font-display text-lg text-cream">{item.name}</h3>
        {item.description ? (
          <p className="mt-1 text-sm text-cream/75">{item.description}</p>
        ) : null}
      </div>
      <div className="shrink-0 text-right">
        {typeof item.price === "number" ? (
          <p className="font-semibold text-gold">{formatCurrency(item.price)}</p>
        ) : null}
        {item.prices?.map((p) => (
          <p key={p.label} className="text-sm text-gold">
            {p.label}: {formatCurrency(p.amount)}
          </p>
        ))}
      </div>
    </motion.article>
  );
}

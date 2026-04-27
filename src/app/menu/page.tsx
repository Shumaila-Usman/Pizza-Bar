import { Hero } from "@/components/Hero";
import { MenuPageClient } from "@/components/MenuPageClient";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Full menu — specialty pizzas, build your own, subs, pastas, garlic breads, wings, salads, sides, desserts, drinks, and dips at The Royal Pizzeria and Bar, Georgetown.",
};

export default function MenuPage() {
  return (
    <>
      <Hero
        variant="inner"
        title="Menu"
        subtitle="Filter by category, search items, and plan your order before you pick up."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-center text-cream/70">
            Loading menu…
          </div>
        }
      >
        <MenuPageClient />
      </Suspense>
    </>
  );
}

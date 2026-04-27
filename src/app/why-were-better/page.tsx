import { Hero } from "@/components/Hero";
import { WhyPageBody } from "@/components/why/WhyPageBody";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why We’re Better",
  description:
    "Local roots since 1973, stone-baked pizza, full-menu variety, and Georgetown-first service — Royal Pizza and Subs vs ordinary chain pizza.",
};

export default function WhyPage() {
  return (
    <>
      <Hero
        variant="inner"
        title="Why we’re better"
        subtitle="Same town. Same corner. A different standard for freshness, portions, and community."
      />
      <WhyPageBody />
    </>
  );
}

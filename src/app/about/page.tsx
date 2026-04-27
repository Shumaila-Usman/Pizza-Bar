import { AboutPageBody } from "@/components/about/AboutPageBody";
import { Hero } from "@/components/Hero";
import { SITE } from "@/data/menu";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE.name} — serving Georgetown on Guelph Street since ${SITE.established}.`,
};

export default function AboutPage() {
  return (
    <>
      <Hero
        variant="inner"
        title="Our story"
        subtitle="Heritage, hospitality, and honest cooking on one of Georgetown’s most familiar corners."
      />
      <AboutPageBody />
    </>
  );
}

import { ContactPageBody } from "@/components/contact/ContactPageBody";
import { Hero } from "@/components/Hero";
import { SITE } from "@/data/menu";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact / Visit Us",
  description: `Visit ${SITE.name} at ${SITE.address.full}. Hours ${SITE.hours}. Call (905) 877-2277 or (905) 877-2278.`,
};

export default function ContactPage() {
  return (
    <>
      <Hero
        variant="inner"
        title="Contact & visit"
        subtitle="We are easy to find on Guelph Street — order ahead online or give us a call."
      />
      <ContactPageBody />
    </>
  );
}

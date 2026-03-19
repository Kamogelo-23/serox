import type { Metadata } from "next";
import {
  HeroSection,
  ServicesPreviewSection,
  WhyChooseUsSection,
  CTASection,
} from "@/components/sections/HomePageSections";

export const metadata: Metadata = {
  title: "Home - Serox Tradings | Electrical & Solar Solutions",
  description:
    "Welcome to Serox Tradings. Expert electrical and solar solutions with industrial expertise and 24/7 support.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreviewSection />
      <WhyChooseUsSection />
      <CTASection />
    </>
  );
}

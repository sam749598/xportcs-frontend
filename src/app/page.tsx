import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import AboutPreview from "@/components/sections/AboutPreview";
import ProductsTeaser from "@/components/sections/ProductsTeaser";
import WhyUsSection from "@/components/sections/WhyUsSection";
import BlogPreview from "@/components/sections/BlogPreview";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Creative Solution | Trusted Bangladesh Export Agency",
  description:
    "Creative Solution (xportcs) — Honest, committed, and reliable Bangladesh export agency. Connecting international buyers with premium Bangladeshi products.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <ProductsTeaser />
      <WhyUsSection />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}

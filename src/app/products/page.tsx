// src/app/products/page.tsx
import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse export products from Creative Solution — high-quality Bangladeshi goods for international buyers.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Page header */}
      <div
        className="pt-36 pb-16"
        style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}
      >
        <div className="container-site">
          <span className="label-section text-gold-400">
            <span className="h-px w-8 bg-gold-500 inline-block" />
            Our Catalogue
          </span>
          <h1
            className="text-white mt-2"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem,4vw,3.25rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Export Products
          </h1>
          <p className="text-white/50 mt-3 max-w-xl text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Click any product to view full details, specifications, and request a quotation.
          </p>
        </div>
      </div>
      <ProductsClient />
    </>
  );
}

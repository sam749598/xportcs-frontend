// src/components/sections/ProductsTeaser.tsx
import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";

export default function ProductsTeaser() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site text-center">
        <span className="label-section justify-center">
          <span className="gold-rule" />
          What We Export
          <span className="gold-rule" />
        </span>
        <h2 className="heading-section mb-4 mx-auto" style={{ maxWidth: "20ch" }}>
          Products Coming Soon
        </h2>
        <p className="text-lead mx-auto mb-10" style={{ maxWidth: "52ch" }}>
          We are finalising our initial product categories — sourced exclusively from
          Bangladesh&apos;s most trusted producers. Sign up to be notified first.
        </p>
        <div className="max-w-2xl mx-auto bg-cream-100 border border-cream-300 rounded-lg p-10 flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-navy-50 rounded-full flex items-center justify-center">
            <Package className="w-7 h-7 text-navy-400" strokeWidth={1.5} />
          </div>
          <p className="text-sm text-gray-500" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Products are being carefully selected. Check back soon or send us an inquiry.
          </p>
          <Link href="/inquiry" className="btn-primary group">
            Inquire About a Product
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

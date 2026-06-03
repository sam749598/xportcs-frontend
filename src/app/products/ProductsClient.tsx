"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Package, ArrowRight } from "lucide-react";
import { products, type Product } from "@/lib/api";
import { cn } from "@/lib/utils";

function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        "border rounded-lg overflow-hidden transition-all duration-300",
        expanded
          ? "border-gold-300 shadow-gold"
          : "border-gray-200 bg-white hover:border-gold-200 hover:shadow-card-hover"
      )}
    >
      {/* Card header — always visible */}
      <button
        className="w-full flex items-center justify-between p-6 text-left group"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "w-10 h-10 rounded-sm flex items-center justify-center shrink-0 transition-colors",
              expanded ? "bg-gold-100" : "bg-navy-50 group-hover:bg-gold-50"
            )}
          >
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-8 h-8 object-cover rounded"
              />
            ) : (
              <Package
                className={cn("w-5 h-5", expanded ? "text-gold-600" : "text-navy-400")}
                strokeWidth={1.5}
              />
            )}
          </div>
          <div>
            <h2
              className="text-navy-900 font-semibold text-base"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {product.title}
            </h2>
            {product.category && (
              <span className="text-xs text-gray-400 mt-0.5 block" style={{ fontFamily: "var(--font-dm-sans)" }}>
                {product.category}
              </span>
            )}
          </div>
        </div>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300",
            expanded ? "rotate-180 text-gold-500" : ""
          )}
        />
      </button>

      {/* Expanded content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-500",
          expanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-6 pb-6 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            {/* Image */}
            {product.imageUrl && (
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {/* Details */}
            <div className={cn("flex flex-col justify-between gap-6", !product.imageUrl && "md:col-span-2")}>
              <div>
                <p
                  className="text-sm text-gray-600 leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {product.description}
                </p>
              </div>
              <div>
                <p
                  className="text-xs text-gray-400 uppercase tracking-widest mb-3"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Interested?
                </p>
                <Link
                  href={`/inquiry?product=${encodeURIComponent(product.title)}`}
                  className="btn-primary group"
                >
                  {product.ctaTitle}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsClient() {
  const [items, setItems]     = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    products.list()
      .then((r) => setItems(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container-site space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <Package className="w-12 h-12 text-gray-200 mx-auto mb-5" strokeWidth={1} />
            <h3 className="heading-lg text-navy-300 mb-2">Products Coming Soon</h3>
            <p className="text-gray-400 text-sm mb-8" style={{ fontFamily: "var(--font-dm-sans)" }}>
              We are carefully selecting our first product range. Send us your requirements in the meantime.
            </p>
            <Link href="/inquiry" className="btn-primary group">
              Inquire About a Product
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

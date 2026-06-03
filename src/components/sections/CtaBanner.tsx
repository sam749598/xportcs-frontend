// src/components/sections/CtaBanner.tsx
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export default function CtaBanner() {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{ background: "linear-gradient(135deg,#e8a020 0%,#d48512 40%,#b56a09 100%)" }}
    >
      {/* Diagonal texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg,transparent,transparent 40px,rgba(0,0,0,0.08) 40px,rgba(0,0,0,0.08) 41px)",
        }}
      />
      <div className="container-site relative z-10 text-center">
        <h2
          className="text-navy-950 mb-4"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(1.75rem,4vw,3rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Ready to Source from Bangladesh?
        </h2>
        <p
          className="text-navy-800/70 mb-8 mx-auto"
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "1.0625rem",
            maxWidth: "48ch",
            lineHeight: 1.7,
          }}
        >
          Submit your inquiry today. We respond within 24 hours with a tailored
          quotation — no pressure, no obligation.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/inquiry"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy-950 text-white rounded-sm text-sm tracking-wide uppercase font-medium transition-all hover:bg-navy-800 hover:shadow-navy group"
            style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "0.06em", fontSize: "0.8rem" }}
          >
            Request a Quote
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-navy-900/30 text-navy-900 rounded-sm text-sm tracking-wide uppercase font-medium transition-all hover:bg-navy-950/10 group"
            style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "0.06em", fontSize: "0.8rem" }}
          >
            <Mail className="w-4 h-4" />
            Send a Message
          </Link>
        </div>
      </div>
    </section>
  );
}

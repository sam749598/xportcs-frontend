import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — decorative */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Background block */}
              <div className="absolute inset-6 bg-navy-900 rounded-lg" />
              {/* Foreground card */}
              <div className="absolute inset-0 bg-white rounded-lg shadow-card border border-gray-100 p-10 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-gold-50 rounded-sm flex items-center justify-center mb-6">
                    <span className="text-2xl" style={{ fontFamily: "var(--font-playfair)", color: "#e8a020", fontWeight: 700 }}>CS</span>
                  </div>
                  <h3 className="heading-lg text-navy-900 mb-4">
                    Built on Trust,<br />Driven by Commitment
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    Creative Solution was founded with a single belief: that international trade
                    should be built on honesty. We represent Bangladesh's finest products to
                    buyers around the world — transparently, reliably, and with full accountability.
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <div className="h-px flex-1 bg-gray-100" />
                  <span className="text-xs text-gray-400 tracking-widest uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    xportcs.com
                  </span>
                </div>
              </div>
              {/* Gold corner accent */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-gold-400 rounded-sm" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-navy-800 rounded-sm border-2 border-gold-400" />
            </div>
          </div>

          {/* Right — text */}
          <div className="order-1 lg:order-2">
            <span className="label-section">
              <span className="gold-rule w-8" />
              Who We Are
            </span>
            <h2 className="heading-section mb-6">
              A Bangladesh Export Agency You Can Rely On
            </h2>
            <p className="text-lead mb-6">
              Based in Shibganj, Rajshahi, we act as your boots on the ground in Bangladesh.
              We source, verify, and facilitate the export of high-quality Bangladeshi products
              to international markets — with complete transparency at every step.
            </p>
            <p className="text-lead mb-8">
              Whether you are a first-time importer or a seasoned buyer, we bring you the same
              standard: clear communication, verified sourcing, and shipments that arrive as
              promised.
            </p>
            <Link href="/about" className="btn-navy group">
              Our Story
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

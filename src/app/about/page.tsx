// src/app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Handshake, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Creative Solution — a Bangladesh export agency built on honesty, commitment, and reliability.",
};

const values = [
  { icon: ShieldCheck, title: "Honesty First", body: "We never overstate quality, capacity, or timelines. Every claim we make is backed by verification." },
  { icon: Handshake,  title: "Committed Partners", body: "We treat buyers as long-term partners — your success is what grows our business." },
  { icon: Clock,      title: "Reliable Execution", body: "Deadlines are commitments. We plan carefully and communicate proactively if anything changes." },
];

export default function AboutPage() {
  return (
    <>
      <div className="pt-36 pb-16" style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}>
        <div className="container-site max-w-3xl">
          <span className="label-section text-gold-400"><span className="h-px w-8 bg-gold-500 inline-block" />Our Story</span>
          <h1 className="text-white mt-2" style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,4vw,3.25rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            About Creative Solution
          </h1>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl">
          <div className="prose-xportcs">
            <p>
              <strong>Creative Solution</strong> — trading as <strong>xportcs</strong> — is an export agency
              based in Shibganj, Rajshahi, Bangladesh. We were founded with a single conviction:
              that international trade works best when it is built on honesty.
            </p>
            <p>
              Too often, importers deal with agencies that overstate quality, miss deadlines, or disappear
              after payment. We exist to be the opposite of that. Our approach is simple: we represent only
              what we have verified, we communicate everything clearly, and we stand behind every shipment
              we facilitate.
            </p>
            <h2>Our Location Advantage</h2>
            <p>
              Being based in Rajshahi — one of Bangladesh&apos;s most productive agricultural and manufacturing
              regions — gives us direct access to producers across a range of categories. We are on the ground,
              visiting facilities, checking quality, and building real relationships with suppliers so that you
              do not have to.
            </p>
            <h2>Who We Work With</h2>
            <p>
              We work with international importers, trading companies, and retailers who want to source quality
              Bangladeshi products with confidence. Whether you are placing your first order or looking to
              establish a long-term supply chain, we adapt to your needs.
            </p>
          </div>

          {/* Values */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-cream-50 rounded-lg p-6 border border-cream-200">
                <div className="w-10 h-10 rounded-sm bg-gold-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)" }} className="font-semibold text-navy-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/contact" className="btn-primary group">
              Get in Touch <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/inquiry" className="btn-navy group">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// src/components/sections/WhyUsSection.tsx
import { ShieldCheck, Handshake, Clock, Globe2, FileCheck, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Radical Honesty",
    body: "We only represent products we have verified. No inflated claims, no hidden fees. What you see is what you get.",
  },
  {
    icon: Handshake,
    title: "Deep Commitment",
    body: "We treat every buyer relationship as long-term. Your success is our success — from first inquiry to repeat orders.",
  },
  {
    icon: Clock,
    title: "Reliable Timelines",
    body: "We set realistic schedules and we keep them. If anything changes, you hear from us first.",
  },
  {
    icon: Globe2,
    title: "Bangladesh Expertise",
    body: "We are based here. We know the producers, the regulations, the logistics — and we leverage that knowledge for you.",
  },
  {
    icon: FileCheck,
    title: "Full Documentation",
    body: "Every shipment comes with complete, accurate paperwork — certificates, invoices, packing lists — no surprises at customs.",
  },
  {
    icon: HeartHandshake,
    title: "After-Sales Support",
    body: "Our relationship does not end at shipment. We follow up, resolve issues, and are always available for the next order.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="section-padding" style={{ background: "linear-gradient(180deg,#080e24 0%,#0e1638 100%)" }}>
      <div className="container-site">
        <div className="text-center mb-14">
          <span className="label-section justify-center text-gold-400">
            <span className="h-px w-8 bg-gold-500 inline-block" />
            Why Choose Us
            <span className="h-px w-8 bg-gold-500 inline-block" />
          </span>
          <h2
            className="text-white"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.75rem,3.5vw,2.75rem)",
              fontWeight: 600,
              marginTop: "0.5rem",
            }}
          >
            The Difference is in Our Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group bg-white/5 border border-white/8 rounded-lg p-7 hover:bg-white/8 hover:border-gold-500/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-sm bg-gold-500/15 flex items-center justify-center mb-5 group-hover:bg-gold-500/25 transition-colors">
                <Icon className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
              </div>
              <h3
                className="text-white font-semibold mb-2.5 text-base"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

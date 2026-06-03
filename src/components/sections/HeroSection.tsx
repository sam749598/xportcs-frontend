"use client";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, Globe } from "lucide-react";

const pillars = [
  { icon: ShieldCheck, label: "Honest dealings" },
  { icon: Clock,       label: "On-time delivery" },
  { icon: Globe,       label: "Global reach" },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg,#040810 0%,#080e24 40%,#0e1638 70%,#152050 100%)" }}
    >
      {/* Diagonal lines texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg,transparent,transparent 60px,rgba(255,255,255,0.012) 60px,rgba(255,255,255,0.012) 61px)",
        }}
      />

      {/* Gold orb - top right */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.07]"
        style={{ background: "radial-gradient(circle,#e8a020 0%,transparent 70%)" }}
      />
      {/* Navy orb - bottom left */}
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.15]"
        style={{ background: "radial-gradient(circle,#1e2d6b 0%,transparent 70%)" }}
      />

      {/* Gold accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
        style={{ background: "linear-gradient(90deg,transparent,#e8a020,#fbbf24,#e8a020,transparent)" }}
      />

      <div className="container-site relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">

          {/* Label */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <div className="h-px w-12 bg-gold-500" />
            <span
              className="text-gold-400 text-xs tracking-[0.25em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Bangladesh Export Agency
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-white mb-6"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2.8rem,6vw,5rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              fontWeight: 700,
            }}
          >
            Your Trusted{" "}
            <em style={{ fontStyle: "italic", color: "transparent", WebkitTextStroke: "1px rgba(232,160,32,0.7)" }}>
              Source
            </em>{" "}
            from{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#e8a020,#fbbf24,#fcd34d)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Bangladesh
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="text-white/60 mb-10 leading-relaxed"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "clamp(1.05rem,1.5vw,1.2rem)",
              maxWidth: "52ch",
            }}
          >
            We operate on three unbreakable principles —{" "}
            <span className="text-gold-300 font-medium">honesty</span>,{" "}
            <span className="text-gold-300 font-medium">commitment</span>, and{" "}
            <span className="text-gold-300 font-medium">reliability</span>. Every product we
            source, every shipment we manage, reflects these values.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Link href="/inquiry" className="btn-primary group">
              Request a Quote
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/products" className="btn-outline">
              View Products
            </Link>
          </div>

          {/* Pillars */}
          <div className="flex flex-wrap gap-6">
            {pillars.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold-400" strokeWidth={1.5} />
                </div>
                <span
                  className="text-sm text-white/50"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative right-side element */}
        <div className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 w-[420px]">
          <div className="relative">
            {/* Abstract geometric "map" decoration */}
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full opacity-20"
            >
              <circle cx="200" cy="200" r="160" stroke="rgba(232,160,32,0.3)" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="120" stroke="rgba(232,160,32,0.2)" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="80"  stroke="rgba(232,160,32,0.15)" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="4"   fill="#e8a020" />
              {/* Compass lines */}
              <line x1="200" y1="40"  x2="200" y2="360" stroke="rgba(232,160,32,0.1)" strokeWidth="0.5" />
              <line x1="40"  y1="200" x2="360" y2="200" stroke="rgba(232,160,32,0.1)" strokeWidth="0.5" />
              <line x1="87"  y1="87"  x2="313" y2="313" stroke="rgba(232,160,32,0.07)" strokeWidth="0.5" />
              <line x1="313" y1="87"  x2="87"  y2="313" stroke="rgba(232,160,32,0.07)" strokeWidth="0.5" />
              {/* Dots on perimeter */}
              {[0,45,90,135,180,225,270,315].map((deg) => {
                const r = 160;
                const x = 200 + r * Math.cos((deg * Math.PI) / 180);
                const y = 200 + r * Math.sin((deg * Math.PI) / 180);
                return <circle key={deg} cx={x} cy={y} r="3" fill="rgba(232,160,32,0.4)" />;
              })}
              <text x="200" y="28" fill="rgba(232,160,32,0.5)" textAnchor="middle" fontSize="10" fontFamily="var(--font-dm-sans)">N</text>
              <text x="375" y="205" fill="rgba(232,160,32,0.5)" textAnchor="middle" fontSize="10" fontFamily="var(--font-dm-sans)">E</text>
              <text x="200" y="380" fill="rgba(232,160,32,0.5)" textAnchor="middle" fontSize="10" fontFamily="var(--font-dm-sans)">S</text>
              <text x="22" y="205" fill="rgba(232,160,32,0.5)" textAnchor="middle" fontSize="10" fontFamily="var(--font-dm-sans)">W</text>
            </svg>
            {/* Bangladesh marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-gold-400 shadow-glow-gold animate-pulse-gold" />
              <span className="text-[10px] text-gold-400 tracking-wider uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Bangladesh
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/25 tracking-widest uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}

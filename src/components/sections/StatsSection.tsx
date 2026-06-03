// src/components/sections/StatsSection.tsx
"use client";
const stats = [
  { value: "100%",   label: "Transparent Dealing" },
  { value: "24h",    label: "Quote Response Time" },
  { value: "BD",     label: "Sourced from Bangladesh" },
  { value: "∞",      label: "Long-term Partnerships" },
];

export default function StatsSection() {
  return (
    <section className="bg-navy-900 border-y border-white/5">
      <div className="container-site py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-2">
              <span
                className="text-4xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair)",
                  background: "linear-gradient(135deg,#e8a020,#fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {value}
              </span>
              <span className="text-xs text-white/40 tracking-wide uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

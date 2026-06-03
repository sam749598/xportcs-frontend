import Link from "next/link";
import { Anchor, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const quickLinks = [
  { href: "/products", label: "Products" },
  { href: "/gallery",  label: "Gallery" },
  { href: "/blog",     label: "Blog" },
  { href: "/about",    label: "About Us" },
  { href: "/contact",  label: "Contact" },
  { href: "/inquiry",  label: "Request a Quote" },
];

const trustPoints = [
  "Honest dealings, always",
  "Committed to your timeline",
  "Reliable sourcing from BD",
  "Transparent communication",
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="container-site py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Anchor className="w-4 h-4 text-navy-950" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span style={{ fontFamily: "var(--font-playfair)" }} className="text-white text-[15px] font-semibold">
                  Creative Solution
                </span>
                <span style={{ fontFamily: "var(--font-dm-sans)" }} className="text-gold-400 text-[10px] tracking-[0.2em] uppercase">
                  xportcs
                </span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-5" style={{ fontFamily: "var(--font-dm-sans)" }}>
              A Bangladesh-based export agency committed to honest, reliable sourcing for global buyers.
            </p>
            <div className="flex flex-col gap-2">
              {trustPoints.map((t) => (
                <div key={t} className="flex items-center gap-2 text-xs text-white/40" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  <span className="w-1 h-1 rounded-full bg-gold-500 shrink-0" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold-400 mb-5 font-medium" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/50 hover:text-gold-300 transition-colors"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold-400 mb-5 font-medium" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                <span className="text-sm text-white/50" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  Shibganj, Rajshahi<br />Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:info@xportcs.com" className="text-sm text-white/50 hover:text-gold-300 transition-colors" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  info@xportcs.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:+880" className="text-sm text-white/50 hover:text-gold-300 transition-colors" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  +880 — (WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          {/* CTA Box */}
          <div className="bg-navy-800 rounded-lg p-6 border border-white/5">
            <h4 style={{ fontFamily: "var(--font-playfair)" }} className="text-lg font-semibold text-white mb-2">
              Ready to source from Bangladesh?
            </h4>
            <p className="text-sm text-white/50 mb-5 leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Submit your product inquiry and we will respond within 24 hours.
            </p>
            <Link href="/inquiry" className="btn-primary text-[11px] w-full justify-center">
              Request a Quote
            </Link>
            <Link
              href="/contact"
              className="mt-2 flex items-center justify-center gap-1.5 text-xs text-white/30 hover:text-gold-400 transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Or send us a message <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/25" style={{ fontFamily: "var(--font-dm-sans)" }}>
          © {new Date().getFullYear()} Creative Solution · xportcs.com · All rights reserved.
        </p>
        <p className="text-xs text-white/25" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Shibganj, Rajshahi, Bangladesh
        </p>
      </div>
    </footer>
  );
}

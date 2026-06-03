"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Anchor } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/",         label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/gallery",  label: "Gallery" },
  { href: "/blog",     label: "Blog" },
  { href: "/about",    label: "About" },
  { href: "/contact",  label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname                = usePathname();
  const isAdmin                 = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-navy-950/95 backdrop-blur-md shadow-navy py-3"
          : "bg-transparent py-5"
      )}
    >
      <nav className="container-site flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold">
            <Anchor className="w-4 h-4 text-navy-950" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-none">
            <span
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-white text-[15px] font-semibold tracking-tight"
            >
              Creative Solution
            </span>
            <span
              style={{ fontFamily: "var(--font-dm-sans)" }}
              className="text-gold-400 text-[10px] tracking-[0.2em] uppercase"
            >
              xportcs
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "relative text-sm tracking-wide transition-colors duration-200",
                    "after:absolute after:bottom-[-4px] after:left-0 after:h-px after:bg-gold-400",
                    "after:transition-all after:duration-300",
                    active
                      ? "text-gold-400 after:w-full"
                      : "text-white/80 hover:text-white after:w-0 hover:after:w-full"
                  )}
                  style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400 }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/inquiry" className="btn-primary text-[11px] px-5 py-2.5">
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300",
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-navy-950/98 backdrop-blur-md border-t border-white/10 px-4 py-6 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-3 px-4 text-white/80 hover:text-gold-400 hover:bg-white/5 rounded-md transition-colors text-sm"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/inquiry"
            onClick={() => setOpen(false)}
            className="mt-4 btn-primary justify-center"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}

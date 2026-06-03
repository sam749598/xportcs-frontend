// src/app/gallery/page.tsx
import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Visual gallery of Creative Solution — product photos and video showcases from Bangladesh.",
};

export default function GalleryPage() {
  return (
    <>
      <div
        className="pt-36 pb-16"
        style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}
      >
        <div className="container-site">
          <span className="label-section text-gold-400">
            <span className="h-px w-8 bg-gold-500 inline-block" />
            Visual Showcase
          </span>
          <h1
            className="text-white mt-2"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem,4vw,3.25rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Gallery
          </h1>
          <p className="text-white/50 mt-3 max-w-xl text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Photos and videos of our products, processes, and partnerships.
          </p>
        </div>
      </div>
      <GalleryClient />
    </>
  );
}

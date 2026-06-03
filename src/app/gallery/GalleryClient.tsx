"use client";
import { useState, useEffect } from "react";
import { X, Play, ImageOff } from "lucide-react";
import { gallery, type GalleryItem } from "@/lib/api";
import { getYouTubeEmbedUrl, getYouTubeThumbnail, cn } from "@/lib/utils";

function ImageLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        onClick={onClose}
      >
        <X className="w-5 h-5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="max-h-[90vh] max-w-full rounded-md shadow-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

function VideoEmbed({ url, caption }: { url: string; caption?: string }) {
  const embedUrl = getYouTubeEmbedUrl(url);
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-card border border-gray-100">
      <div className="aspect-video w-full">
        <iframe
          src={embedUrl}
          title={caption || "Gallery video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
      {caption && (
        <p className="text-sm text-gray-500 p-4" style={{ fontFamily: "var(--font-dm-sans)" }}>
          {caption}
        </p>
      )}
    </div>
  );
}

type Tab = "all" | "images" | "videos";

export default function GalleryClient() {
  const [items, setItems]       = useState<GalleryItem[]>([]);
  const [loading, setLoading]   = useState(true);
  const [tab, setTab]           = useState<Tab>("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    gallery.all()
      .then((r) => setItems(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = tab === "all"
    ? items
    : items.filter((i) => i.type === tab.toUpperCase());

  const images = filtered.filter((i) => i.type === "IMAGE");
  const videos = filtered.filter((i) => i.type === "VIDEO");

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container-site grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        {/* Tabs */}
        <div className="flex gap-2 mb-10 border-b border-gray-100 pb-4">
          {(["all", "images", "videos"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-5 py-2 rounded-sm text-sm capitalize transition-all",
                tab === t
                  ? "bg-navy-900 text-white"
                  : "text-gray-500 hover:text-navy-700 hover:bg-gray-50"
              )}
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {t}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <ImageOff className="w-12 h-12 text-gray-200 mx-auto mb-4" strokeWidth={1} />
            <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Gallery content coming soon.
            </p>
          </div>
        ) : (
          <>
            {/* Images grid */}
            {images.length > 0 && (
              <div className="columns-2 md:columns-3 gap-4 mb-12">
                {images.map((item) => (
                  <button
                    key={item.id}
                    className="break-inside-avoid mb-4 w-full group relative overflow-hidden rounded-md cursor-zoom-in block"
                    onClick={() => setLightbox(item)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={item.altText || item.caption || "Gallery image"}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-md"
                    />
                    {item.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-b-md">
                        <p className="text-white text-xs" style={{ fontFamily: "var(--font-dm-sans)" }}>
                          {item.caption}
                        </p>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Videos grid */}
            {videos.length > 0 && (
              <>
                {images.length > 0 && (
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-xs text-gray-400 uppercase tracking-widest" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      Videos
                    </span>
                    <div className="flex-1 h-px bg-gray-100" />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {videos.map((item) => (
                    <VideoEmbed key={item.id} url={item.url} caption={item.caption} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <ImageLightbox
          src={lightbox.url}
          alt={lightbox.altText || lightbox.caption || "Gallery image"}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}

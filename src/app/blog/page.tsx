// src/app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles from Creative Solution on export trade, Bangladesh products, and international business.",
};

async function getPosts(page = 1) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blog?page=${page}&limit=9`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return { items: [], totalPages: 0 };
    const data = await res.json();
    return data.data || { items: [], totalPages: 0 };
  } catch {
    return { items: [], totalPages: 0 };
  }
}

export default async function BlogPage() {
  const { items: posts } = await getPosts();

  return (
    <>
      <div
        className="pt-36 pb-16"
        style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}
      >
        <div className="container-site">
          <span className="label-section text-gold-400">
            <span className="h-px w-8 bg-gold-500 inline-block" />
            Insights & Updates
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
            Our Blog
          </h1>
          <p className="text-white/50 mt-3 max-w-xl text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Trade insights, product updates, and Bangladesh export guides.
          </p>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="container-site">
          {posts.length === 0 ? (
            <div className="text-center py-24">
              <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-4" strokeWidth={1} />
              <h3 className="heading-lg text-gray-300 mb-2">No articles yet</h3>
              <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Check back soon for trade insights and product updates.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post: { id: string; slug: string; coverImage?: string; title: string; excerpt?: string; tags?: string[]; publishedAt?: string }) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="card group overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/9] bg-navy-50 overflow-hidden shrink-0">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg,#080e24,#152050)" }}
                      >
                        <BookOpen className="w-8 h-8 text-white/20" strokeWidth={1} />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    {post.tags?.[0] && (
                      <span className="badge-gold mb-3 self-start">{post.tags[0]}</span>
                    )}
                    <h2
                      className="text-navy-900 font-semibold leading-snug mb-3 group-hover:text-gold-700 transition-colors flex-1"
                      style={{ fontFamily: "var(--font-playfair)", fontSize: "1.05rem" }}
                    >
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4" style={{ fontFamily: "var(--font-dm-sans)" }}>
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                      {post.publishedAt && (
                        <span className="text-xs text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>
                          {formatDateShort(post.publishedAt)}
                        </span>
                      )}
                      <span className="text-xs text-gold-600 flex items-center gap-1 group-hover:gap-2 transition-all" style={{ fontFamily: "var(--font-dm-sans)" }}>
                        Read <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

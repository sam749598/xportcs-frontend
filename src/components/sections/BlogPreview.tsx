// src/components/sections/BlogPreview.tsx
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

async function getLatestPosts() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blog?limit=3`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data?.items || [];
  } catch {
    return [];
  }
}

export default async function BlogPreview() {
  const posts = await getLatestPosts();

  return (
    <section className="section-padding bg-cream-50">
      <div className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="label-section">
              <span className="gold-rule w-8" />
              Latest Articles
            </span>
            <h2 className="heading-section mt-1">From Our Blog</h2>
          </div>
          <Link href="/blog" className="btn-navy group text-xs px-5 py-2.5 shrink-0">
            All Articles
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-4" strokeWidth={1} />
            <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Articles coming soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post: { id: string; slug: string; coverImage?: string; title: string; excerpt?: string; tags?: string[]; publishedAt?: string }) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="card group overflow-hidden"
              >
                <div className="aspect-[16/9] bg-navy-100 overflow-hidden">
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
                <div className="p-6">
                  {post.tags?.[0] && (
                    <span className="badge-gold mb-3 inline-block">{post.tags[0]}</span>
                  )}
                  <h3
                    className="text-navy-900 font-semibold text-base leading-snug mb-2 group-hover:text-gold-700 transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-2" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {post.excerpt}
                    </p>
                  )}
                  {post.publishedAt && (
                    <p className="text-xs text-gray-400 mt-4" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {formatDateShort(post.publishedAt)}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

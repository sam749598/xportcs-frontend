// src/app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";

async function getPost(slug: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blog/${slug}`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

// Simple markdown to HTML (no heavy library needed)
function renderMarkdown(text: string): string {
  return text
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/gs, (m) => `<ul>${m}</ul>`)
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(?!<[hublp])(.+)$/gm, (m) => m.trim() ? m : "")
    .replace(/^(?![<\n])(.+)/gm, "<p>$1</p>");
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const bodyHtml = renderMarkdown(post.body || "");

  return (
    <>
      {/* Header */}
      <div
        className="pt-36 pb-16"
        style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}
      >
        <div className="container-site max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/40 hover:text-gold-400 text-sm mb-8 transition-colors"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="flex flex-wrap gap-3 mb-5">
            {post.tags?.map((tag: string) => (
              <span key={tag} className="badge-gold">{tag}</span>
            ))}
          </div>
          <h1
            className="text-white"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.75rem,4vw,3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-white/50 mt-4 text-base leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
              {post.excerpt}
            </p>
          )}
          <div className="flex items-center gap-4 mt-6">
            {post.publishedAt && (
              <span className="flex items-center gap-1.5 text-xs text-white/40" style={{ fontFamily: "var(--font-dm-sans)" }}>
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(post.publishedAt)}
              </span>
            )}
            <span className="flex items-center gap-1.5 text-xs text-white/40" style={{ fontFamily: "var(--font-dm-sans)" }}>
              <Tag className="w-3.5 h-3.5" />
              Creative Solution
            </span>
          </div>
        </div>
      </div>

      {/* Cover image */}
      {post.coverImage && (
        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 mb-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full rounded-lg shadow-card aspect-[16/6] object-cover"
          />
        </div>
      )}

      {/* Body */}
      <article className="section-padding bg-white">
        <div className="container-site max-w-3xl">
          <div
            className="prose-xportcs"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Published by
              </p>
              <p className="text-navy-800 font-medium" style={{ fontFamily: "var(--font-playfair)" }}>
                Creative Solution · xportcs
              </p>
            </div>
            <Link href="/blog" className="btn-navy group text-xs px-5 py-2.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Articles
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

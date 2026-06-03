"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { blog, type BlogPost } from "@/lib/api";
import { formatDateShort, slugify, cn } from "@/lib/utils";
import toast from "react-hot-toast";

// ── Post Form ────────────────────────────────────────────
function PostForm({ post, onSave, onCancel }: {
  post?: BlogPost;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    title:      post?.title || "",
    slug:       post?.slug  || "",
    excerpt:    post?.excerpt || "",
    body:       post?.body || "",
    coverImage: post?.coverImage || "",
    status:     post?.status || "DRAFT",
    tags:       (post?.tags || []).join(", "),
  });
  const [saving, setSaving] = useState(false);

  const handleTitleChange = (title: string) => {
    setForm((f) => ({ ...f, title, ...(!post ? { slug: slugify(title) } : {}) }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };
      if (post) {
        await blog.update(post.id, payload);
        toast.success("Post updated");
      } else {
        await blog.create(payload);
        toast.success("Post created");
      }
      onSave();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
      <h2 className="font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)", fontSize: "1.1rem" }}>
        {post ? "Edit Post" : "New Post"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="label">Title *</label>
          <input className="input" value={form.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Post title" />
        </div>
        <div>
          <label className="label">Slug *</label>
          <input className="input" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} placeholder="post-slug" />
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label">Excerpt</label>
          <textarea className="textarea" rows={2} value={form.excerpt} onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))} placeholder="Short summary shown on listing page" />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Body (Markdown supported)</label>
          <textarea className="textarea font-mono text-sm" rows={16} value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} placeholder="## Heading&#10;&#10;Your content here..." style={{ fontFamily: "var(--font-dm-mono)", fontSize: "0.8125rem" }} />
        </div>
        <div>
          <label className="label">Cover Image URL</label>
          <input className="input" value={form.coverImage} onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))} placeholder="https://..." />
        </div>
        <div>
          <label className="label">Tags (comma separated)</label>
          <input className="input" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} placeholder="export, bangladesh, trade" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? "Saving…" : post ? "Update Post" : "Create Post"}
        </button>
        <button onClick={onCancel} className="px-5 py-2.5 text-sm text-gray-500 hover:text-navy-700 border border-gray-200 rounded-sm transition-colors" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────
export default function AdminBlogPage() {
  const [posts, setPosts]     = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<BlogPost | null | "new">(null);

  const load = () => {
    blog.adminAll()
      .then((r) => setPosts(r.data.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    try {
      await blog.delete(id);
      toast.success("Deleted");
      load();
    } catch { toast.error("Delete failed"); }
  };

  const statusColor = (s: string) =>
    s === "PUBLISHED" ? "badge-green" : s === "DRAFT" ? "badge-gold" : "badge-navy";

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>Blog Posts</h1>
          <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>{posts.length} posts total</p>
        </div>
        {!editing && (
          <button onClick={() => setEditing("new")} className="btn-primary text-xs px-5 py-2.5">
            <Plus className="w-4 h-4" /> New Post
          </button>
        )}
      </div>

      {editing && (
        <div className="mb-8">
          <PostForm
            post={editing === "new" ? undefined : editing}
            onSave={() => { setEditing(null); load(); }}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg border border-gray-100">
          <p className="text-gray-400 text-sm mb-4" style={{ fontFamily: "var(--font-dm-sans)" }}>No posts yet.</p>
          <button onClick={() => setEditing("new")} className="btn-primary text-xs">
            <Plus className="w-4 h-4" /> Write your first post
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
          {posts.map((post) => (
            <div key={post.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={cn("badge text-[10px]", statusColor(post.status))}>
                    {post.status}
                  </span>
                  {post.tags?.slice(0, 2).map((t) => (
                    <span key={t} className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full" style={{ fontFamily: "var(--font-dm-sans)" }}>{t}</span>
                  ))}
                </div>
                <p className="text-sm font-medium text-navy-900 truncate" style={{ fontFamily: "var(--font-dm-sans)" }}>{post.title}</p>
                <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {post.publishedAt ? formatDateShort(post.publishedAt) : "Not published"}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {post.status === "PUBLISHED" && (
                  <Link href={`/blog/${post.slug}`} target="_blank" className="p-2 text-gray-400 hover:text-navy-700 transition-colors rounded-md hover:bg-gray-100">
                    <Eye className="w-4 h-4" />
                  </Link>
                )}
                <button onClick={() => setEditing(post)} className="p-2 text-gray-400 hover:text-gold-600 transition-colors rounded-md hover:bg-gold-50">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(post.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-md hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

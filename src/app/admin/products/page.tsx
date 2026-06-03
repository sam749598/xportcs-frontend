"use client";
import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import { products, type Product } from "@/lib/api";
import { slugify, cn } from "@/lib/utils";
import toast from "react-hot-toast";

function ProductForm({ product, onSave, onCancel }: {
  product?: Product; onSave: () => void; onCancel: () => void;
}) {
  const [form, setForm] = useState({
    title:       product?.title || "",
    slug:        product?.slug  || "",
    ctaTitle:    product?.ctaTitle || "Request a Quote for This Product",
    description: product?.description || "",
    imageUrl:    product?.imageUrl || "",
    category:    product?.category || "",
    isActive:    product?.isActive ?? true,
    order:       product?.order ?? 0,
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (product) {
        await products.update(product.id, form);
        toast.success("Product updated");
      } else {
        await products.create(form);
        toast.success("Product created");
      }
      onSave();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally { setSaving(false); }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4 mb-6">
      <h2 className="font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>
        {product ? "Edit Product" : "New Product"}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Title *</label>
          <input className="input" value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, ...(!product ? { slug: slugify(e.target.value) } : {}) }))}
            placeholder="Product name" />
        </div>
        <div>
          <label className="label">Slug *</label>
          <input className="input" value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            placeholder="product-slug" />
        </div>
        <div className="sm:col-span-2">
          <label className="label">CTA Button Label</label>
          <input className="input" value={form.ctaTitle}
            onChange={(e) => setForm((f) => ({ ...f, ctaTitle: e.target.value }))}
            placeholder="Request a Quote for This Product" />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Description *</label>
          <textarea className="textarea" rows={4} value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Full product description shown in expand mode..." />
        </div>
        <div>
          <label className="label">Image URL (Cloudinary)</label>
          <input className="input" value={form.imageUrl}
            onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
            placeholder="https://res.cloudinary.com/..." />
        </div>
        <div>
          <label className="label">Category</label>
          <input className="input" value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            placeholder="e.g. Textiles, Agriculture" />
        </div>
        <div>
          <label className="label">Display Order</label>
          <input className="input" type="number" value={form.order}
            onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))} />
        </div>
        <div className="flex items-center gap-3 pt-5">
          <button type="button" onClick={() => setForm((f) => ({ ...f, isActive: !f.isActive }))}>
            {form.isActive
              ? <ToggleRight className="w-8 h-8 text-green-500" />
              : <ToggleLeft className="w-8 h-8 text-gray-400" />}
          </button>
          <span className="text-sm text-gray-600" style={{ fontFamily: "var(--font-dm-sans)" }}>
            {form.isActive ? "Active (visible on site)" : "Inactive (hidden)"}
          </span>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={handleSave} disabled={saving} className="btn-primary text-xs">
          {saving ? "Saving…" : product ? "Update" : "Create"}
        </button>
        <button onClick={onCancel} className="px-4 py-2 text-sm text-gray-500 border border-gray-200 rounded-sm hover:bg-gray-50" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function AdminProductsPage() {
  const [items, setItems]     = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null | "new">(null);

  const load = () => {
    products.adminAll()
      .then((r) => setItems(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      await products.delete(id);
      toast.success("Deleted");
      load();
    } catch { toast.error("Delete failed"); }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>Products</h1>
          <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>{items.length} products</p>
        </div>
        {!editing && (
          <button onClick={() => setEditing("new")} className="btn-primary text-xs px-5 py-2.5">
            <Plus className="w-4 h-4" /> New Product
          </button>
        )}
      </div>

      {editing && (
        <ProductForm
          product={editing === "new" ? undefined : editing}
          onSave={() => { setEditing(null); load(); }}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-100">
          <p className="text-gray-400 text-sm mb-4" style={{ fontFamily: "var(--font-dm-sans)" }}>No products yet.</p>
          <button onClick={() => setEditing("new")} className="btn-primary text-xs"><Plus className="w-4 h-4" /> Add first product</button>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
          {items.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4 hover:bg-gray-50">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={cn("badge text-[10px]", p.isActive ? "badge-green" : "badge-navy")}>
                    {p.isActive ? "Active" : "Inactive"}
                  </span>
                  {p.category && <span className="text-[10px] text-gray-400">{p.category}</span>}
                </div>
                <p className="text-sm font-medium text-navy-900 truncate" style={{ fontFamily: "var(--font-dm-sans)" }}>{p.title}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => setEditing(p)} className="p-2 text-gray-400 hover:text-gold-600 rounded-md hover:bg-gold-50 transition-colors"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

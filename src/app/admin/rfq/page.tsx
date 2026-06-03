// src/app/admin/rfq/page.tsx
"use client";
import { useState, useEffect } from "react";
import { Inbox, Trash2, X, ChevronDown } from "lucide-react";
import { rfq, type Inquiry } from "@/lib/api";
import { formatDate, cn } from "@/lib/utils";
import toast from "react-hot-toast";

const STATUS_COLORS: Record<string, string> = {
  NEW:        "bg-gold-100 text-gold-800",
  REVIEWING:  "bg-blue-100 text-blue-800",
  RESPONDED:  "bg-green-100 text-green-800",
  CLOSED:     "bg-gray-100 text-gray-600",
};

function InquiryModal({ item, onClose, onUpdate }: { item: Inquiry; onClose: () => void; onUpdate: () => void }) {
  const [status, setStatus] = useState(item.status);
  const [saving, setSaving] = useState(false);

  const handleStatus = async (s: string) => {
    setStatus(s);
    setSaving(true);
    try {
      await rfq.setStatus(item.id, s);
      toast.success("Status updated");
      onUpdate();
    } catch { toast.error("Update failed"); }
    finally { setSaving(false); }
  };

  const fields: [string, string | undefined][] = [
    ["Name",         item.name],
    ["Email",        item.email],
    ["Company",      item.company],
    ["Country",      item.country],
    ["Phone",        item.phone],
    ["Product",      item.productName],
    ["Quantity",     item.quantity],
    ["Target Price", item.targetPrice],
    ["Delivery Port",item.deliveryPort],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h3 className="font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>
              RFQ: {item.productName}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>{item.name} · {item.country}</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {/* Status */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-gray-400 uppercase tracking-wide" style={{ fontFamily: "var(--font-dm-sans)" }}>Status</span>
            <div className="relative">
              <select
                value={status}
                onChange={(e) => handleStatus(e.target.value)}
                disabled={saving}
                className={cn("text-xs font-medium px-3 py-1.5 rounded-full border-0 outline-none appearance-none pr-7 cursor-pointer", STATUS_COLORS[status])}
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {["NEW","REVIEWING","RESPONDED","CLOSED"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none" />
            </div>
          </div>

          {fields.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <span className="text-xs text-gray-400 w-24 shrink-0 pt-0.5 uppercase tracking-wide" style={{ fontFamily: "var(--font-dm-sans)" }}>{k}</span>
              <span className={cn("text-sm text-navy-800", k === "Product" && "font-semibold text-navy-900")} style={{ fontFamily: "var(--font-dm-sans)" }}>{v}</span>
            </div>
          ))}

          {item.additionalInfo && (
            <div className="border-t border-gray-100 pt-3">
              <span className="text-xs text-gray-400 uppercase tracking-wide block mb-2" style={{ fontFamily: "var(--font-dm-sans)" }}>Additional Info</span>
              <p className="text-sm text-navy-800 whitespace-pre-wrap leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>{item.additionalInfo}</p>
            </div>
          )}
          <p className="text-xs text-gray-400 pt-2" style={{ fontFamily: "var(--font-dm-sans)" }}>Received: {formatDate(item.createdAt)}</p>
        </div>

        <div className="p-4 border-t border-gray-100">
          <a href={`mailto:${item.email}?subject=Re: Your inquiry for ${item.productName}`} className="btn-primary w-full justify-center text-xs py-2.5">
            Reply via Email
          </a>
        </div>
      </div>
    </div>
  );
}

export default function AdminRfqPage() {
  const [items, setItems]       = useState<Inquiry[]>([]);
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filter, setFilter]     = useState<string>("all");

  const load = () => {
    rfq.list(1, filter === "all" ? undefined : filter)
      .then((r) => setItems(r.data.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);// eslint-disable-line react-hooks/exhaustive-deps

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    try { await rfq.delete(id); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  const unread = items.filter((i) => !i.isRead).length;

  return (
    <div className="max-w-3xl">
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>Inquiries / RFQ</h1>
          <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
            {items.length} total {unread > 0 && <span className="text-gold-600 font-medium">· {unread} unread</span>}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {["all","NEW","REVIEWING","RESPONDED","CLOSED"].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={cn("text-xs px-3 py-1.5 rounded-full border transition-all", filter === s ? "border-navy-700 bg-navy-900 text-white" : "border-gray-200 text-gray-500 hover:border-gray-400")}
              style={{ fontFamily: "var(--font-dm-sans)" }}>
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg border border-gray-100">
          <Inbox className="w-10 h-10 text-gray-200 mx-auto mb-3" strokeWidth={1} />
          <p className="text-sm text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>No inquiries yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
          {items.map((item) => (
            <div key={item.id}
              className={cn("flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors", !item.isRead && "bg-gold-50/30")}
              onClick={() => setSelected(item)}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={cn("badge text-[10px]", STATUS_COLORS[item.status])}>{item.status}</span>
                  <span className="text-[10px] text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>{item.country}</span>
                  {!item.isRead && <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
                </div>
                <p className="text-sm font-medium text-navy-900 truncate" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {item.productName} — {item.name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5 truncate" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {item.quantity && `Qty: ${item.quantity} · `}{item.company || item.email}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                  className="p-2 text-gray-300 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <InquiryModal item={selected} onClose={() => setSelected(null)} onUpdate={load} />
      )}
    </div>
  );
}

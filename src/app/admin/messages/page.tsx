// src/app/admin/messages/page.tsx
"use client";
import { useState, useEffect } from "react";
import { Mail, MailOpen, Trash2, X } from "lucide-react";
import { contact, type ContactMessage } from "@/lib/api";
import { formatDate, cn } from "@/lib/utils";
import toast from "react-hot-toast";

function MessageModal({ msg, onClose, onRead }: { msg: ContactMessage; onClose: () => void; onRead: () => void }) {
  useEffect(() => {
    if (!msg.isRead) {
      contact.markRead(msg.id).then(onRead).catch(console.error);
    }
  }, [msg.id, msg.isRead, onRead]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="font-semibold text-navy-900 text-base" style={{ fontFamily: "var(--font-playfair)" }}>
            Message from {msg.name}
          </h3>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3 overflow-y-auto flex-1">
          {[
            ["Name",    msg.name],
            ["Email",   msg.email],
            ["Company", msg.company],
            ["Country", msg.country],
            ["Phone",   msg.phone],
            ["Subject", msg.subject],
          ].filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <span className="text-xs text-gray-400 w-16 shrink-0 pt-0.5 uppercase tracking-wide" style={{ fontFamily: "var(--font-dm-sans)" }}>{k}</span>
              <span className="text-sm text-navy-800" style={{ fontFamily: "var(--font-dm-sans)" }}>{v}</span>
            </div>
          ))}
          <div className="border-t border-gray-100 pt-3">
            <span className="text-xs text-gray-400 uppercase tracking-wide block mb-2" style={{ fontFamily: "var(--font-dm-sans)" }}>Message</span>
            <p className="text-sm text-navy-800 whitespace-pre-wrap leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>{msg.message}</p>
          </div>
          <p className="text-xs text-gray-400 pt-2" style={{ fontFamily: "var(--font-dm-sans)" }}>{formatDate(msg.createdAt)}</p>
        </div>
        <div className="p-4 border-t border-gray-100">
          <a href={`mailto:${msg.email}?subject=Re: ${msg.subject || "Your message"}`} className="btn-primary w-full justify-center text-xs py-2.5">
            Reply via Email
          </a>
        </div>
      </div>
    </div>
  );
}

export default function AdminMessagesPage() {
  const [msgs, setMsgs]       = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => {
    contact.list()
      .then((r) => setMsgs(r.data.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    try {
      await contact.delete(id);
      toast.success("Deleted");
      load();
    } catch { toast.error("Delete failed"); }
  };

  const unreadCount = msgs.filter((m) => !m.isRead).length;

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>Contact Messages</h1>
        <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
          {msgs.length} total · {unreadCount > 0 ? <span className="text-gold-600 font-medium">{unreadCount} unread</span> : "all read"}
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse" />)}</div>
      ) : msgs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg border border-gray-100">
          <Mail className="w-10 h-10 text-gray-200 mx-auto mb-3" strokeWidth={1} />
          <p className="text-sm text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>No messages yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
          {msgs.map((msg) => (
            <div key={msg.id} className={cn("flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors", !msg.isRead && "bg-gold-50/50")}
              onClick={() => setSelected(msg)}>
              <div className="shrink-0">
                {msg.isRead
                  ? <MailOpen className="w-4 h-4 text-gray-300" />
                  : <Mail className="w-4 h-4 text-gold-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm truncate", msg.isRead ? "text-gray-600" : "text-navy-900 font-medium")} style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {msg.name} {msg.company ? `(${msg.company})` : ""} — {msg.country || ""}
                </p>
                <p className="text-xs text-gray-400 truncate mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {msg.subject || msg.message.slice(0, 60)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                  className="p-2 text-gray-300 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <MessageModal msg={selected} onClose={() => setSelected(null)} onRead={load} />
      )}
    </div>
  );
}

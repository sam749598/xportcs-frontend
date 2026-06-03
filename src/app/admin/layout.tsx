"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, FileText, Image, Package,
  MessageSquare, Inbox, LogOut, Anchor, Menu, X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/api";

const navItems = [
  { href: "/admin",           label: "Dashboard",  icon: LayoutDashboard, exact: true },
  { href: "/admin/blog",      label: "Blog Posts", icon: FileText },
  { href: "/admin/gallery",   label: "Gallery",    icon: Image },
  { href: "/admin/products",  label: "Products",   icon: Package },
  { href: "/admin/messages",  label: "Messages",   icon: MessageSquare },
  { href: "/admin/rfq",       label: "Inquiries",  icon: Inbox },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const [ready, setReady]   = useState(false);
  const [open, setOpen]     = useState(false);
  const [email, setEmail]   = useState("");

  // Skip layout for login page
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (isLogin) { setReady(true); return; }
    const token = localStorage.getItem("xportcs_token");
    if (!token) { router.push("/admin/login"); return; }
    auth.me()
      .then((r) => { setEmail(r.data.email); setReady(true); })
      .catch(() => { localStorage.removeItem("xportcs_token"); router.push("/admin/login"); });
  }, [isLogin, router]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-6 h-6 border-2 border-navy-300 border-t-navy-700 rounded-full animate-spin" />
      </div>
    );
  }

  if (isLogin) return <>{children}</>;

  const logout = () => {
    localStorage.removeItem("xportcs_token");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-60 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300",
          "lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-gray-100 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-sm bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <Anchor className="w-3.5 h-3.5 text-navy-950" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-navy-900 text-[13px] font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>xportcs</span>
              <span className="text-gold-600 text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>admin</span>
            </div>
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden text-gray-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href) && href !== "/admin";
            const isActive = exact ? pathname === href : active;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "admin-sidebar-link",
                  isActive ? "active" : ""
                )}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-gray-100">
          <div className="px-4 py-2 mb-2">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest" style={{ fontFamily: "var(--font-dm-sans)" }}>Signed in as</p>
            <p className="text-xs text-navy-700 truncate mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>{email}</p>
          </div>
          <button onClick={logout} className="admin-sidebar-link w-full text-red-500 hover:bg-red-50">
            <LogOut className="w-4 h-4" strokeWidth={1.75} /> Sign Out
          </button>
          <Link href="/" target="_blank" className="admin-sidebar-link mt-1 text-gray-400 text-xs">
            ↗ View Website
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 lg:pl-60 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-100 h-14 flex items-center px-4 sm:px-6 gap-4">
          <button onClick={() => setOpen(true)} className="lg:hidden text-gray-500">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <Link href="/" target="_blank" className="text-xs text-gray-400 hover:text-navy-700 transition-colors" style={{ fontFamily: "var(--font-dm-sans)" }}>
            View site ↗
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import { FileText, Image, Package, MessageSquare, Inbox, ArrowRight } from "lucide-react";

const quickLinks = [
  { href: "/admin/blog/new",  label: "New Blog Post",  icon: FileText,      color: "bg-blue-50 text-blue-600" },
  { href: "/admin/gallery",   label: "Upload Image",   icon: Image,         color: "bg-purple-50 text-purple-600" },
  { href: "/admin/products",  label: "Add Product",    icon: Package,       color: "bg-green-50 text-green-600" },
  { href: "/admin/messages",  label: "View Messages",  icon: MessageSquare, color: "bg-orange-50 text-orange-600" },
  { href: "/admin/rfq",       label: "View Inquiries", icon: Inbox,         color: "bg-gold-50 text-gold-600" },
];

export default function AdminDashboard() {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-navy-900" style={{ fontFamily: "var(--font-playfair)" }}>
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Manage your xportcs website content.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {quickLinks.map(({ href, label, icon: Icon, color }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center gap-4 p-5 bg-white rounded-lg border border-gray-100 hover:border-gold-200 hover:shadow-card-hover transition-all"
          >
            <div className={`w-10 h-10 rounded-md flex items-center justify-center ${color} shrink-0`}>
              <Icon className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <span className="text-sm font-medium text-navy-800 group-hover:text-navy-900" style={{ fontFamily: "var(--font-dm-sans)" }}>
              {label}
            </span>
            <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-gold-500 group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>

      {/* Info box */}
      <div className="bg-gold-50 border border-gold-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-navy-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
          Getting Started
        </h2>
        <ul className="space-y-2 text-sm text-gray-600" style={{ fontFamily: "var(--font-dm-sans)" }}>
          <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">→</span> Add your first products in the Products section</li>
          <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">→</span> Upload images and YouTube links in Gallery</li>
          <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">→</span> Write your first blog post to attract buyers</li>
          <li className="flex items-start gap-2"><span className="text-gold-500 mt-0.5">→</span> Check Messages and Inquiries regularly for new leads</li>
        </ul>
      </div>
    </div>
  );
}

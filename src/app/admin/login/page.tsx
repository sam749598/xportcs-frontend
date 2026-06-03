"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Anchor, Lock } from "lucide-react";
import { auth } from "@/lib/api";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState("admin@xportcs.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await auth.login(email, password);
      localStorage.setItem("xportcs_token", res.data.token);
      toast.success("Welcome back!");
      router.push("/admin");
    } catch {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-950 px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-12 h-12 rounded-md bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mb-4 shadow-gold">
            <Anchor className="w-6 h-6 text-navy-950" strokeWidth={2.5} />
          </div>
          <h1 className="text-white text-xl font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
            xportcs Admin
          </h1>
          <p className="text-white/40 text-sm mt-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Sign in to manage your website
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-lg p-8 space-y-5"
        >
          <div>
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-1.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-sm bg-white/10 border border-white/15 text-white text-sm outline-none focus:border-gold-400 transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
              required
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 uppercase tracking-widest mb-1.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-sm bg-white/10 border border-white/15 text-white text-sm outline-none focus:border-gold-400 transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center"
          >
            <Lock className="w-4 h-4" />
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

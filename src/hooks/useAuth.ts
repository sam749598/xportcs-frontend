"use client";
// src/hooks/useAuth.ts
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/api";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("xportcs_token");
    if (!token) { setIsLoading(false); return; }
    auth.me()
      .then(() => setIsAuthenticated(true))
      .catch(() => { localStorage.removeItem("xportcs_token"); })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await auth.login(email, password);
    localStorage.setItem("xportcs_token", res.data.token);
    setIsAuthenticated(true);
    router.push("/admin");
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem("xportcs_token");
    setIsAuthenticated(false);
    router.push("/admin/login");
  }, [router]);

  return { isAuthenticated, isLoading, login, logout };
}

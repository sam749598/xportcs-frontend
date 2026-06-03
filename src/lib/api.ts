// src/lib/api.ts
// Typed API client for all backend calls

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("xportcs_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || data.message || "Request failed");
  }
  return data;
}

// ── Auth ─────────────────────────────────────────────────
export const auth = {
  login: (email: string, password: string) =>
    request<{ success: boolean; data: { token: string; email: string } }>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ email, password }) }
    ),
  me: () => request<{ success: boolean; data: { id: string; email: string } }>("/auth/me"),
};

// ── Blog ─────────────────────────────────────────────────
export type BlogPost = {
  id: string; title: string; slug: string; excerpt?: string;
  body?: string; coverImage?: string; status: string;
  tags: string[]; publishedAt?: string; createdAt: string;
};

export const blog = {
  list:     (page = 1, limit = 6, tag?: string) =>
    request<{ success: boolean; data: PaginatedResult<BlogPost> }>(
      `/blog?page=${page}&limit=${limit}${tag ? `&tag=${tag}` : ""}`
    ),
  bySlug:   (slug: string) =>
    request<{ success: boolean; data: BlogPost }>(`/blog/${slug}`),
  adminAll: (page = 1, status?: string) =>
    request<{ success: boolean; data: PaginatedResult<BlogPost> }>(
      `/blog/admin/all?page=${page}${status ? `&status=${status}` : ""}`
    ),
  create:   (data: Partial<BlogPost>) =>
    request<{ success: boolean; data: BlogPost }>("/blog", {
      method: "POST", body: JSON.stringify(data),
    }),
  update:   (id: string, data: Partial<BlogPost>) =>
    request<{ success: boolean; data: BlogPost }>(`/blog/${id}`, {
      method: "PATCH", body: JSON.stringify(data),
    }),
  delete:   (id: string) =>
    request<{ success: boolean }>(`/blog/${id}`, { method: "DELETE" }),
};

// ── Products ─────────────────────────────────────────────
export type Product = {
  id: string; title: string; slug: string; ctaTitle: string;
  description: string; imageUrl?: string; category?: string;
  isActive: boolean; order: number; createdAt: string;
};

export const products = {
  list:     () => request<{ success: boolean; data: Product[] }>("/products"),
  bySlug:   (slug: string) => request<{ success: boolean; data: Product }>(`/products/${slug}`),
  adminAll: () => request<{ success: boolean; data: Product[] }>("/products/admin/all"),
  create:   (data: Partial<Product>) =>
    request<{ success: boolean; data: Product }>("/products", {
      method: "POST", body: JSON.stringify(data),
    }),
  update:   (id: string, data: Partial<Product>) =>
    request<{ success: boolean; data: Product }>(`/products/${id}`, {
      method: "PATCH", body: JSON.stringify(data),
    }),
  delete:   (id: string) =>
    request<{ success: boolean }>(`/products/${id}`, { method: "DELETE" }),
  reorder:  (ids: string[]) =>
    request<{ success: boolean }>("/products/reorder", {
      method: "PATCH", body: JSON.stringify({ ids }),
    }),
};

// ── Gallery ──────────────────────────────────────────────
export type GalleryItem = {
  id: string; type: "IMAGE" | "VIDEO"; url: string;
  caption?: string; altText?: string; order: number;
  isActive: boolean; createdAt: string;
};

export const gallery = {
  all:      () => request<{ success: boolean; data: GalleryItem[] }>("/gallery"),
  images:   () => request<{ success: boolean; data: GalleryItem[] }>("/gallery/images"),
  videos:   () => request<{ success: boolean; data: GalleryItem[] }>("/gallery/videos"),
  adminAll: () => request<{ success: boolean; data: GalleryItem[] }>("/gallery/admin/all"),
  uploadImage: async (file: File, caption?: string) => {
    const formData = new FormData();
    formData.append("image", file);
    if (caption) formData.append("caption", caption);
    const token = getToken();
    const res = await fetch(`${BASE}/gallery/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    return res.json();
  },
  addVideo: (url: string, caption?: string) =>
    request<{ success: boolean; data: GalleryItem }>("/gallery/video", {
      method: "POST", body: JSON.stringify({ url, caption }),
    }),
  update:   (id: string, data: Partial<GalleryItem>) =>
    request<{ success: boolean; data: GalleryItem }>(`/gallery/${id}`, {
      method: "PATCH", body: JSON.stringify(data),
    }),
  delete:   (id: string) =>
    request<{ success: boolean }>(`/gallery/${id}`, { method: "DELETE" }),
};

// ── Contact ──────────────────────────────────────────────
export type ContactMessage = {
  id: string; name: string; email: string; company?: string;
  country?: string; phone?: string; subject?: string;
  message: string; isRead: boolean; createdAt: string;
};

export const contact = {
  submit:   (data: Omit<ContactMessage, "id" | "isRead" | "createdAt">) =>
    request<{ success: boolean }>("/contact", {
      method: "POST", body: JSON.stringify(data),
    }),
  list:     (page = 1, unread = false) =>
    request<{ success: boolean; data: PaginatedResult<ContactMessage> }>(
      `/contact?page=${page}${unread ? "&unread=true" : ""}`
    ),
  markRead: (id: string) =>
    request<{ success: boolean }>(`/contact/${id}/read`, { method: "PATCH" }),
  delete:   (id: string) =>
    request<{ success: boolean }>(`/contact/${id}`, { method: "DELETE" }),
};

// ── RFQ ──────────────────────────────────────────────────
export type Inquiry = {
  id: string; name: string; email: string; company?: string;
  country: string; phone?: string; productName: string;
  quantity?: string; targetPrice?: string; deliveryPort?: string;
  additionalInfo?: string; status: string; isRead: boolean; createdAt: string;
};

export const rfq = {
  submit:     (data: Omit<Inquiry, "id" | "status" | "isRead" | "createdAt">) =>
    request<{ success: boolean }>("/rfq", {
      method: "POST", body: JSON.stringify(data),
    }),
  list:       (page = 1, status?: string, unread = false) =>
    request<{ success: boolean; data: PaginatedResult<Inquiry> }>(
      `/rfq?page=${page}${status ? `&status=${status}` : ""}${unread ? "&unread=true" : ""}`
    ),
  byId:       (id: string) => request<{ success: boolean; data: Inquiry }>(`/rfq/${id}`),
  setStatus:  (id: string, status: string) =>
    request<{ success: boolean; data: Inquiry }>(`/rfq/${id}/status`, {
      method: "PATCH", body: JSON.stringify({ status }),
    }),
  delete:     (id: string) =>
    request<{ success: boolean }>(`/rfq/${id}`, { method: "DELETE" }),
};

// ── Pagination type ───────────────────────────────────────
export type PaginatedResult<T> = {
  items: T[]; total: number; page: number; limit: number; totalPages: number;
};

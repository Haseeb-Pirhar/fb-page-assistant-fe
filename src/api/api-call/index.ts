import { clearToken, getToken } from "@/lib/auth";
import type { Analytics, ChatMessage, Idea, Lead, Overview, Post, PostStatus } from "@/types";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003";

async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401 && path !== "/auth/login") {
    clearToken();
    window.location.href = "/login";
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.error || `API error ${res.status} (${path})`);
  return data as T;
}




export const api = {
  login: (password: string) => request<{ token: string }>("/auth/login", "POST", { password }),
  overview: () => request<Overview>("/dashboard/overview"),
  chatHistory: () => request<ChatMessage[]>("/chat"),
  sendChat: (message: string) => request<{ reply: string }>("/chat", "POST", { message }),
  ideas: () => request<Idea[]>("/research"),
  newIdeas: (topic: string) => request<Idea[]>("/research", "POST", { topic }),
  posts: () => request<Post[]>("/posts"),
  createPost: (content: string) => request<Post>("/posts", "POST", { content }),
  updatePost: (id: string, status: PostStatus, scheduledAt?: string) =>
    request<Post>(`/posts/${id}`, "PATCH", { status, scheduledAt }),
    deletePost: (id: string) => request<{ ok: true }>(`/posts/${id}`, "DELETE"),
  analytics: () => request<Analytics>("/analytics"),
  leads: () => request<Lead[]>("/leads"),
  createLead: (name: string, message: string) => request<Lead>("/leads", "POST", { name, message }),
  draftReply: (id: string) => request<Lead>(`/leads/${id}/draft`, "POST"),
  uploadImage: async (id: string, file: File) => {
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`${BASE}/api/posts/${id}/image`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Upload error ${res.status}`);
  return data as Post;
},
};
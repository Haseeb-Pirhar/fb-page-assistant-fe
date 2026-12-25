export type ChatMessage = { role: "user" | "assistant"; content: string };
export type Overview = { followers: number; reach: number; tasks: string[] };
export type Idea = { _id: string; title: string; detail: string };
export type PostStatus = "draft" | "approved" | "scheduled" | "published";
export type Post = { _id: string; content: string; status: PostStatus; scheduledAt?: string; imageName?: string };
export type Analytics = { reach: number; engagement: number; followers: number };
export type Lead = { _id: string; name: string; message: string; draftReply?: string };

"use client";
import { useState } from "react";
import { Button, Card } from "@/component/shared";
import type { Post, PostStatus } from "@/types";

const next = { draft: "approved", approved: "scheduled", scheduled: "published" } as const;
const labels = { draft: "Approve", approved: "Schedule", scheduled: "Publish now" };

export function PostCard({ post, onMove }: { post: Post; onMove: (s: PostStatus, at?: string) => void }) {
  const [at, setAt] = useState("");
  return (
    <Card>
      <p className="whitespace-pre-wrap">{post.content}</p>
      <p className="my-2 text-sm opacity-60">{post.status}</p>
      {post.status === "approved" && (
        <input type="datetime-local" value={at} onChange={(e) => setAt(e.target.value)} className="mr-2 rounded border bg-transparent p-2" />
      )}
      {post.status !== "published" && (
        <Button disabled={post.status === "approved" && !at}
          onClick={() => onMove(next[post.status as keyof typeof next],
            post.status === "approved" ? new Date(at).toISOString() : undefined)}>
          {labels[post.status as keyof typeof labels]}
        </Button>
      )}
    </Card>
  );
}
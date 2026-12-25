"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Check, Send, Trash2 } from "lucide-react";
import type { Post, PostStatus } from "@/types";

const steps = {
  draft: { next: "approved", label: "Approve", Icon: Check },
  approved: { next: "scheduled", label: "Schedule", Icon: CalendarClock },
  scheduled: { next: "published", label: "Publish now", Icon: Send },
} as const;

const tone: Record<PostStatus, string> = {
  draft: "bg-plum/10 text-plum",
  approved: "bg-blush text-rose",
  scheduled: "bg-amber-100 text-amber-800",
  published: "bg-emerald-100 text-emerald-800",
};

type Props = {
  post: Post;
  onMove: (s: PostStatus, at?: string) => Promise<boolean>;
  onDelete: () => Promise<boolean>;
};

export function PostCard({ post, onMove, onDelete }: Props) {
  const [at, setAt] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const step = post.status === "published" ? null : steps[post.status];

  async function run(task: () => Promise<boolean>) {
    setBusy(true);
    await task();
    setBusy(false);
    setConfirming(false);
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="rounded-2xl border border-plum/10 bg-white p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className={`rounded-full px-3 py-1 font-semibold capitalize ${tone[post.status]}`}>
          {post.status}
        </span>
        {post.status === "scheduled" && post.scheduledAt && (
          <span className="opacity-70">
            {new Date(post.scheduledAt).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}
          </span>
        )}
      </div>

      <p className="whitespace-pre-wrap break-words leading-relaxed">{post.content}</p>

      {step && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-plum/10 pt-4">
          {confirming ? (
            <>
              <span className="mr-auto text-sm font-semibold">Are you sure you want to delete this post?</span>
              <button disabled={busy} onClick={() => setConfirming(false)}
                className="rounded-full border border-plum/20 px-4 py-2 text-sm">
                Keep it
              </button>
              <button disabled={busy} onClick={() => run(onDelete)}
                className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                {busy ? "Deleting..." : "Delete"}
              </button>
            </>
          ) : (
            <>
              {post.status === "approved" && (
                <input type="datetime-local" aria-label="Schedule time" value={at}
                  onChange={(e) => setAt(e.target.value)}
                  className="rounded-lg border border-plum/20 px-3 py-2 text-sm" />
              )}
              <button
                disabled={busy || (post.status === "approved" && !at)}
                onClick={() => run(() => onMove(step.next, post.status === "approved" ? new Date(at).toISOString() : undefined))}
                className="flex items-center gap-2 rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-plum disabled:opacity-50">
                <step.Icon size={16} /> {step.label}
              </button>
              <button disabled={busy} onClick={() => setConfirming(true)} aria-label="Delete post"
                className="ml-auto rounded-full p-2 text-plum/60 hover:bg-red-50 hover:text-red-600">
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      )}
    </motion.article>
  );
}
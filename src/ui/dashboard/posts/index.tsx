"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { PostCard } from "@/component/dashboard/posts/PostCard";
import { useLoad } from "@/lib/useLoad";

const tabs = ["all", "draft", "approved", "scheduled", "published"] as const;

export default function PostsScreen() {
  const { data, error, setError, reload } = useLoad(api.posts);
  const [tab, setTab] = useState<(typeof tabs)[number]>("all");
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  const act = (p: Promise<unknown>) =>
    p.then(() => { reload(); return true; })
      .catch((e: Error) => { setError(e.message); return false; });

  async function save() {
    setSaving(true);
    if (await act(api.createPost(text.trim()))) setText("");
    setSaving(false);
  }

  const shown = data?.filter((p) => tab === "all" || p.status === tab);

  return (
    <Page title="Posts" error={error}>
      <div className="rounded-2xl border border-plum/10 bg-white p-4">
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3}
          placeholder="Naya draft likhein..." className="w-full resize-y bg-transparent outline-none" />
        <div className="flex items-center justify-between">
          <span className="text-sm opacity-50">{text.length} characters</span>
          <button onClick={save} disabled={saving || !text.trim()} className="btn !px-5 !py-2 text-sm">
            {saving ? "Saving..." : "Save draft"}
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-plum text-white" : "bg-white"}`}>
            {t} ({data?.filter((p) => t === "all" || p.status === t).length ?? 0})
          </button>
        ))}
      </div>

      <MotionConfig reducedMotion="user">
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {shown?.map((p) => (
              <PostCard key={p._id} post={p}
                onMove={(s, at) => act(api.updatePost(p._id, s, at))}
                onDelete={() => act(api.deletePost(p._id))} />
            ))}
          </AnimatePresence>
        </div>
      </MotionConfig>

      {shown?.length === 0 && (
        <p className="py-8 text-center opacity-60">Yahan koi post nahi. Upar se naya draft banayein.</p>
      )}
    </Page>
  );
}
"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { TextAction } from "@/component/shared/TextAction";
import { PostCard } from "@/component/dashboard/posts/PostCard";
import { useLoad } from "@/lib/useLoad";

export default function PostsScreen() {
  const { data, error, setError, reload } = useLoad(api.posts);
  const act = (p: Promise<unknown>) => p.then(reload).catch((e: Error) => setError(e.message));
  return (
    <Page title="Posts" error={error}>
      <TextAction placeholder="Naya draft..." label="Save draft" onSubmit={async (c) => { await act(api.createPost(c)); }} />
      {data?.map((p) => <PostCard key={p._id} post={p} onMove={(s, at) => act(api.updatePost(p._id, s, at))} />)}
    </Page>
  );
}

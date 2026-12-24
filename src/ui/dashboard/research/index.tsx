"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { TextAction } from "@/component/shared/TextAction";
import { IdeaCard } from "@/component/dashboard/research/IdeaCard";
import { useLoad } from "@/lib/useLoad";

export default function ResearchScreen() {
  const { data, setData, error, setError } = useLoad(api.ideas);
  return (
    <Page title="Research" error={error}>
      <TextAction placeholder="Topic, e.g. winter skin care" label="Ideas" onSubmit={async (t) => {
        try { setData(await api.newIdeas(t)); } catch (e) { setError((e as Error).message); }
      }} />
      {data?.map((i) => <IdeaCard key={i._id} idea={i} />)}
    </Page>
  );
}

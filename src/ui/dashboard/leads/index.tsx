"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { LeadCard } from "@/component/dashboard/leads/LeadCard";
import { useLoad } from "@/lib/useLoad";

export default function LeadsScreen() {
  const { data, error, setError, reload } = useLoad(api.leads);
  return (
    <Page title="Leads" error={error}>
      {data?.map((l) => (
        <LeadCard key={l._id} lead={l} onDraft={() => api.draftReply(l._id).then(reload).catch((e: Error) => setError(e.message))} />
      ))}
    </Page>
  );
}

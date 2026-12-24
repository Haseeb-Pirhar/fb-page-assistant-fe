"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { TextAction } from "@/component/shared/TextAction";
import { LeadCard } from "@/component/dashboard/leads/LeadCard";
import { useLoad } from "@/lib/useLoad";

export default function LeadsScreen() {
  const { data, error, setError, reload } = useLoad(api.leads);
  const act = (p: Promise<unknown>) => p.then(reload).catch((e: Error) => setError(e.message));
  return (
    <Page title="Leads" error={error}>
      <TextAction placeholder="Name: customer ka message" label="Add lead" onSubmit={async (v) => {
        const [name, ...rest] = v.split(":");
        await act(api.createLead(name, rest.join(":")));
      }} />
      {data?.length === 0 && <p className="opacity-60">Abhi koi lead nahi. Upar se pehli lead add karein.</p>}
      {data?.map((l) => <LeadCard key={l._id} lead={l} onDraft={() => act(api.draftReply(l._id))} />)}
    </Page>
  );
}
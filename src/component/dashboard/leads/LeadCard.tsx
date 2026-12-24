import { Button, Card } from "@/component/shared";
import type { Lead } from "@/types";

export const LeadCard = ({ lead, onDraft }: { lead: Lead; onDraft: () => void }) => (
  <Card>
    <h3 className="font-semibold">{lead.name}</h3>
    <p className="mb-2">{lead.message}</p>
    {lead.draftReply && <p className="mb-2 rounded border p-2">{lead.draftReply}</p>}
    <Button onClick={onDraft}>AI reply draft</Button>
  </Card>
);

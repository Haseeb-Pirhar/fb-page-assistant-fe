"use client";
import { api } from "@/api/api-call";
import { Card, Page, Stat } from "@/component/shared";
import { useLoad } from "@/lib/useLoad";

export default function OverviewScreen() {
  const { data, error } = useLoad(api.overview);
  return (
    <Page title="Overview" error={error}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Stat label="Followers" value={data?.followers} />
        <Stat label="Reach" value={data?.reach} />
      </div>
      <Card>
        <h2 className="font-semibold"> Today&apos;s Tasks</h2>
        <ul className="list-disc pl-5">{data?.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
      </Card>
    </Page>
  );
}

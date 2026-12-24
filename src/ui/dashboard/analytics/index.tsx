"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { StatsGrid } from "@/component/dashboard/analytics/StatsGrid";
import { useLoad } from "@/lib/useLoad";

export default function AnalyticsScreen() {
  const { data, error } = useLoad(api.analytics);
  return <Page title="Analytics" error={error}><StatsGrid data={data} /></Page>;
}

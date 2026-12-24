import { Stat } from "@/component/shared";
import type { Analytics } from "@/types";

export const StatsGrid = ({ data }: { data: Analytics | null }) => (
  <div className="grid gap-3 sm:grid-cols-3">
    <Stat label="Reach" value={data?.reach} />
    <Stat label="Engagement" value={data?.engagement} />
    <Stat label="Followers" value={data?.followers} />
  </div>
);

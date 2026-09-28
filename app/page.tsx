export const dynamic = "force-dynamic";

import Dashboard from "@/components/Dashboard";
import { getCargo } from "@/lib/cargoQueries";
import { getETLStatus } from "@/lib/etlQueries";
import { checkETLSchedule } from "@/lib/etlSchedule";

export default async function Home() {
  const [cargoData, etlStatus] = await Promise.all([
    getCargo(),
    getETLStatus(),
  ]);

  const scheduleStatus = checkETLSchedule(
    etlStatus?.completed_at ??
      etlStatus?.started_at ??
      null
  );

  return (
    <Dashboard
      cargoData={cargoData}
      etlStatus={etlStatus}
      scheduleStatus={scheduleStatus}
    />
  );
}

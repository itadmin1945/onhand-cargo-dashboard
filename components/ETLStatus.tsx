import { ETLRun } from "@/types/etl";

interface ETLStatusProps {
  etlStatus: ETLRun | null;
  scheduleStatus: "current" | "failed";
}

export default function ETLStatus({
  etlStatus,
  scheduleStatus
}: ETLStatusProps) {
  if (!etlStatus) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-[#101827] px-4 py-2">
        <span className="h-2 w-2 rounded-full bg-gray-500" />

        <span className="text-sm text-gray-400">
          No ETL data
        </span>
      </div>
    );
  }

  if (etlStatus.status === "failed") {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-900/50 bg-[#101827] px-4 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />

        <span className="text-sm font-medium text-red-400">
          Data update failed
        </span>
      </div>
    );
  }

  if (etlStatus.status === "running") {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-yellow-900/50 bg-[#101827] px-4 py-2">
        <span className="h-2 w-2 rounded-full bg-yellow-400" />

        <span className="text-sm font-medium text-yellow-400">
          Updating data...
        </span>
      </div>
    );
  }

  return (
    <div className="w-fit flex items-center gap-3 rounded-lg border border-gray-800 bg-[#101827] px-3 py-1.5">


      <div className="flex items-center gap-2">
        <span
                className={
                  scheduleStatus === "current"
                    ? "h-2 w-2 rounded-full bg-green-400"
                    : "h-2 w-2 rounded-full bg-red-400"
                }
              />

              <span
                className={
                  scheduleStatus === "current"
                    ? "text-sm font-medium text-green-400"
                    : "text-sm font-medium text-red-400"
                }
              >
                {scheduleStatus === "current"
                  ? "Data current"
                  : "Data update failed"}
          </span>

      </div>

      <span className="text-gray-700">
        |
      </span>

      <span className="text-xs text-white-500">
        Updated{" "}
        {etlStatus.completed_at
          ? new Date(
              etlStatus.completed_at
            ).toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            })
          : "—"}
      </span>

    </div>
  );
}

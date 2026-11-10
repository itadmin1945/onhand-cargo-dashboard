import { Cargo } from "@/types/cargo";
import ProgressBar from "./ProgressBar";
import { getCountryFlag } from "@/lib/countryFlags";

interface CountryCardProps {
  cargo: Cargo;
}

export default function CountryCard({
  cargo,
}: CountryCardProps) {
  const threshold = 22;
  const percentage = Math.min(
    (cargo.volume / threshold) * 100,
    100
  );

  const ready = percentage >= 100;
  const flag = getCountryFlag(cargo.country);

  let statusText: string;
  let statusColor: string;

  if (percentage <= 33.33) {
    statusText = "🔴 BUILDING SHIPMENT";
    statusColor = "text-red-400";
  } else if (ready) {
    statusText = "🟢 READY TO SHIP";
    statusColor = "text-green-400";
  } else {
    statusText = "🟠 BUILDING SHIPMENT";
    statusColor = "text-amber-400";
  }


  return (
    <div className="bg-[#101827] rounded-xl border border-gray-800 p-6">
      <div className="flex justify-between items-center">

        <h3 className="text-xl font-semibold flex items-center gap-3">
          {flag && (
          <span
                className={`fi fi-${flag}`}
                role="img"
                aria-label={`${cargo.country} flag`}
           />
         )}
        {cargo.country} {cargo.modes_of_transportation}
        </h3>

        <span className={`font-bold ${statusColor}`}>
          {statusText}
        </span>
      </div>

      <ProgressBar
        volume={cargo.volume}
        threshold={threshold}
        ready={ready}
      />

      <div className="flex justify-between mt-4 text-sm text-gray-400">
        <span>{cargo.weight.toLocaleString()} KG</span>
        <span>Target: {threshold.toLocaleString()} M³</span>
      </div>

      <div className="mt-2 text-gray-500 text-md">
        {cargo.pieces.toLocaleString()} pieces • {cargo.volume} M³
      </div>
    </div>
  )}
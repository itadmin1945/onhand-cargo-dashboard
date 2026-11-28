
import { Cargo } from "@/types/cargo";
import ProgressBar from "./ProgressBar";
import { getCountryFlag } from "@/lib/countryFlags";

interface CountryCardProps {
  cargo: Cargo;
}

export default function CountryCard({ cargo }: CountryCardProps) {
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
    statusText = "BUILDING SHIPMENT";
    statusColor = "text-red-400";
  } else if (ready) {
    statusText = "READY TO SHIP";
    statusColor = "text-green-400";
  } else {
    statusText = "BUILDING SHIPMENT";
    statusColor = "text-amber-400";
  }

  return (
    <div className="
      bg-[#101827]
      rounded-xl
      border border-gray-800
      p-3
      lg:p-4
      2xl:p-5
      flex flex-col
      gap-2
      2xl:gap-3
      min-w-0
    ">

      {/* Country heading */}
      <div className="flex items-center justify-between gap-2">

        <h3 className="
          text-base
          lg:text-lg
          2xl:text-xl
          font-semibold
          flex items-center
          gap-2
          min-w-0
          truncate
        ">
          {flag && (
            <span
              className={`fi fi-${flag} shrink-0`}
              role="img"
              aria-label={`${cargo.country} flag`}
            />
          )}

          <span className="truncate">
            {cargo.country}
          </span>
        </h3>

        <span className="text-xs text-gray-400 whitespace-nowrap">
          {cargo.modes_of_transportation}
        </span>

      </div>

      {/* Shipment status */}
      <div className={`text-xs lg:text-sm font-bold ${statusColor}`}>
        {statusText}
      </div>

      {/* Volume progress */}
      <ProgressBar
        volume={cargo.volume}
        threshold={threshold}
        ready={ready}
      />

      {/* Shipment statistics */}
      <div className="
        flex
        justify-between
        gap-2
        text-xs
        lg:text-sm
        text-gray-400
      ">
        <span>{cargo.weight.toLocaleString()} KG</span>
        <span>Target: {threshold} M³</span>
      </div>

      <div className="text-xs lg:text-sm text-gray-500">
        {cargo.pieces.toLocaleString()} pieces
        <span className="mx-1">•</span>
        {cargo.volume} M³
      </div>

    </div>
  );
}

import { Cargo } from "@/types/cargo";
import ProgressBar from "./ProgressBar";

interface CountryCardProps {
  cargo: Cargo;
}

export default function CountryCard({
  cargo,
}: CountryCardProps) {

  // Temporary values until i confirm the thresholds
  const threshold = 22;

  const ready = cargo.volume >= threshold;

  // Temporary flag
  const flag = "🌍";

  return (
    <div className="bg-[#101827] rounded-xl border border-gray-800 p-6">

      <div className="flex justify-between items-center">

        <h3 className="text-xl font-semibold">
          {flag} {cargo.country}
        </h3>

        <span
          className={
            ready
              ? "text-red-400 font-bold"
              : "text-green-400 font-bold"
          }
        >
          {ready ? "🔴 READY TO SHIP" : "🟢 BUILDING SHIPMENT"}
        </span>

      </div>

      <ProgressBar
        volume={cargo.volume}
        threshold={threshold}
        ready={ready}
      />

      <div className="flex justify-between mt-4 text-sm text-white-400">

        <span>
          {cargo.weight.toLocaleString()} KG
        </span>

        <span>
          Target: {threshold.toLocaleString()} M³
        </span>

      </div>

      <div className="mt-2 text-white-500 text-md">

        {cargo.pieces.toLocaleString()} pieces • {cargo.volume} M³

      </div>

    </div>
  );
}
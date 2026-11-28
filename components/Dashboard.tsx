
"use client";

import { useState } from "react";

import Header from "@/components/Headers";
import SummaryCard from "@/components/SummaryCard";
import CountryCard from "@/components/CountryCard";
import AutoRefresh from "./AutoRefresh";
import { Cargo } from "@/types/cargo";
import { ETLRun } from "@/types/etl";
import ETLStatus from "./ETLStatus";

interface DashboardProps {
  cargoData: Cargo[];
  etlStatus: ETLRun | null;
  scheduleStatus: "current" | "failed";
}

export default function Dashboard({
  cargoData,
  etlStatus,
  scheduleStatus,
}: DashboardProps) {

  const [search, setSearch] = useState("");

  // Filter countries based on search
  const filteredCargo = cargoData.filter((cargo) =>
    cargo.country.toLowerCase().includes(search.toLowerCase())
  );

  // Calculate summary statistics
  const totalPieces = cargoData.reduce(
    (total, cargo) => total + cargo.pieces,
    0
  );

  const totalWeight = cargoData.reduce(
    (total, cargo) => total + cargo.weight,
    0
  );

  const totalVolume = cargoData.reduce(
    (total, cargo) => total + cargo.volume,
    0
  );

  return (
    <main className="
      min-h-screen
      w-full
      bg-[#0b1220]
      text-white
      px-4 py-3
      lg:px-5 lg:py-4
      2xl:px-6 2xl:py-4
    ">

      {/* Dashboard Header */}
      <Header
        search={search}
        setSearch={setSearch}
      />

      {/* Summary Statistics */}
      <div className="
        grid
        grid-cols-3
        gap-3
        lg:gap-4
        mb-5
        2xl:mb-6
      ">

        <SummaryCard
          title="Total Pieces"
          value={totalPieces.toLocaleString()}
        />

        <SummaryCard
          title="Total Weight"
          value={`${totalWeight.toLocaleString()} KG`}
        />

        <SummaryCard
          title="Total Volume"
          value={`${totalVolume.toLocaleString()} M³`}
        />

      </div>

      {/* Country Readiness Section */}
      <section className="
        bg-[#151d2d]
        rounded-xl
        p-3
        lg:p-4
        2xl:p-5
      ">

        {/* Section Header */}
        <div className="
          flex
          items-center
          justify-between
          gap-3
          mb-4
        ">

          <h2 className="
            text-lg
            lg:text-xl
            2xl:text-2xl
            font-semibold
          ">
            Country Readiness
          </h2>

          <ETLStatus
            etlStatus={etlStatus}
            scheduleStatus={scheduleStatus}
          />

        </div>

        {/* Country Cards */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-2
          xl:grid-cols-3
          2xl:grid-cols-4
          gap-3
          2xl:gap-4
        ">

          {filteredCargo.map((cargo) => (
            <CountryCard
              key={cargo.id}
              cargo={cargo}
            />
          ))}

          {filteredCargo.length === 0 && (
            <div className="
              col-span-full
              text-center
              py-8
              text-gray-400
              text-sm
            ">
              No matching countries found.
            </div>
          )}

        </div>

      </section>

      {/* Automatic Refresh */}
      <AutoRefresh />

    </main>
  );
}

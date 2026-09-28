"use client";

import { useState } from "react";

import Header from "@/components/Headers";
import SummaryCard from "@/components/SummaryCard";
import CountryCard from "@/components/CountryCard";
import AutoRefresh from "./AutoRefresh";





import { Cargo } from "@/types/cargo";
import {ETLRun } from "@/types/etl";
import ETLStatus from "./ETLStatus";

interface DashboardProps {
  cargoData: Cargo[];
  etlStatus: ETLRun| null;
  scheduleStatus: "current" | "failed";
}

export default function Dashboard({
  cargoData,
  etlStatus,
  scheduleStatus,
}: DashboardProps) {

  const [search, setSearch] = useState("");

  const filteredCargo = cargoData.filter((cargo) =>
    cargo.country.toLowerCase().includes(search.toLowerCase())
  );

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
    <main className="min-h-screen bg-[#0b1220] text-white p-8">

      <Header
        search={search}
        setSearch={setSearch}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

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

      <section className="bg-[#151d2d] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-semibold">
              Country Readiness
            </h2>

            <ETLStatus 
              etlStatus={etlStatus} 
              scheduleStatus={scheduleStatus}
            />

          </div>

         

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {filteredCargo.map((cargo) => (
            <CountryCard
              key={cargo.id}
              cargo={cargo}
            />
          ))}

          {filteredCargo.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-400">
              No matching countries found.
            </div>
          )}

        </div>

      </section>

      <AutoRefresh></AutoRefresh>

      
      


        
      
      
    </main>
  );
}
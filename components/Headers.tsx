interface HeaderProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

export default function Header({
  search,
  setSearch,
}: HeaderProps) {
  return (
    <header className="bg-[#101827] rounded-2xl px-8 py-6 shadow-lg mb-10">

      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

        {/* LEFT */}

        <div className="flex items-center gap-5">

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-3xl shadow-lg">
            🚢
          </div>

          <div>

            <h1 className="text-4xl font-bold">
              CCAL Cargo Dashboard
            </h1>

            <p className="text-gray-400 text-lg mt-1">
              Live Cargo Capacity Monitor
            </p>

          </div>

        </div>

        {/* SEARCH */}

        <div className="relative w-full lg:w-150">

          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white-400">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search Country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              bg-[#0f172a]
              border
              border-gray-700
              rounded-xl
              py-3
              pl-12
              pr-4
              text-white
              placeholder:text-gray-500
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              focus:border-blue-500
            "
          />

        </div>

      </div>

    </header>
  );
}
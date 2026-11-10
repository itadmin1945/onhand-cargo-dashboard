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
              On-Hand Cargo Dashboard
            </h1>

            <p className="text-gray-400 text-lg mt-1">
              Live Cargo Capacity Monitor
            </p>

          </div>

        </div>



      </div>

    </header>
  );
}
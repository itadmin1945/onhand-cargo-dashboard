interface ProgressBarProps {
  volume: number;
  threshold: number;
  ready: boolean;
}

export default function ProgressBar({
  volume,
  threshold,
  ready,
}: ProgressBarProps) {
  const percentage = Math.min((volume / threshold) * 100, 100);

  return (
    <div className="mt-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-2">

        <span className="text-sm text-gray-400">
          Container Capacity
        </span>

        <span className="text-sm font-semibold text-white">
          {percentage.toFixed(0)}%
        </span>

      </div>

      {/* Container */}

      <div className="relative h-8 overflow-hidden  border border-gray-600 bg-[#202938] shadow-inner">

        {/* Fill */}

        <div
          className={`absolute left-0 top-0 h-full transition-all duration-700 ${
            percentage >= 50
            ? "bg-amber-500"
            :ready
              ? "bg-red-500"
              : "bg-emerald-500"
  

          }`}
          style={{
            width: `${percentage}%`,
          }}
        />

        {/* Container ribs */}

        <div className="absolute inset-0 flex">

          {Array.from({ length: 20 }).map((_, index) => (

            <div
              key={index}
              className="flex-1 border-r border-gray-700/60"
            />

          ))}

        </div>

      </div>

    </div>
  );
}
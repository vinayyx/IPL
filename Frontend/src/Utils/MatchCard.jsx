import { Link2, Clock } from "lucide-react";

const match = {
  category: "International",
  tournament: "T20 World Cup",
  timeLabel: "Today",
  time: "19:00",
  teamA: {
    name: "New Zealand",
    flag: "https://flagcdn.com/w80/nz.png",
  },
  teamB: {
    name: "India",
    flag: "https://flagcdn.com/w80/in.png",
  },
};

export default function MatchCard() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">

      <div
        className="w-full rounded-xl overflow-hidden transition-all duration-200 hover:shadow-[0_0_25px_rgba(26,143,255,0.18)]"
        style={{
          background: "#141920",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >

        {/* Header */}
        <div
          className="flex items-center gap-2 px-4 py-2 border-b"
          style={{
            borderColor: "rgba(255,255,255,0.05)",
            background: "#0f141b",
          }}
        >
          <Link2 size={13} className="text-slate-500" />

          <span className="text-[11px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wide">
            {match.category}
          </span>

          <span className="text-slate-600 text-xs">›</span>

          <span className="text-[11px] sm:text-xs text-slate-400 font-semibold uppercase tracking-wide">
            {match.tournament}
          </span>
        </div>

        {/* Body */}
        <div className="flex items-center justify-between px-4 sm:px-8 py-6 sm:py-8">

          {/* Team A */}
          <div className="flex flex-col items-center gap-2 w-[30%]">

            <img
              src={match.teamA.flag}
              alt={match.teamA.name}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full object-cover border-2"
              style={{ borderColor: "rgba(255,255,255,0.12)" }}
            />

            <span className="text-white text-xs sm:text-sm md:text-base font-semibold text-center">
              {match.teamA.name}
            </span>

          </div>

          {/* Center Info */}
          <div className="flex flex-col items-center gap-1 w-[40%]">

            <div className="flex items-center gap-1 text-slate-400 text-xs sm:text-sm">
              <Clock size={14} />
              {match.timeLabel}
            </div>

            <span className="text-white text-2xl sm:text-3xl md:text-4xl font-bold">
              {match.time}
            </span>

            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 py-[3px] rounded-full bg-blue-500/10 text-blue-400">
              VS
            </span>

          </div>

          {/* Team B */}
          <div className="flex flex-col items-center gap-2 w-[30%]">

            <img
              src={match.teamB.flag}
              alt={match.teamB.name}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full object-cover border-2"
              style={{ borderColor: "rgba(255,255,255,0.12)" }}
            />

            <span className="text-white text-xs sm:text-sm md:text-base font-semibold text-center">
              {match.teamB.name}
            </span>

          </div>

        </div>
      </div>

    </div>
  );
}
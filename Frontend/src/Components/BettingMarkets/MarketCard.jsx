// Components/BettingMarkets/MarketCard.jsx

import { useState } from "react";
import { Star, ChevronUp } from "lucide-react";

export default function MarketCard({ market }) {

  const [starred, setStarred] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="bg-[#141920] border border-white/10 rounded-xl">

      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3">

        <div className="flex items-center gap-2">

          <button onClick={() => setStarred(!starred)}>
            <Star
              size={16}
              color={starred ? "#ffc107" : "#5a6478"}
              fill={starred ? "#ffc107" : "none"}
            />
          </button>

          <span className="text-white text-sm font-semibold">
            {market.title}
          </span>

        </div>

        <button onClick={() => setCollapsed(!collapsed)}>
          <ChevronUp
            size={16}
            className={`text-slate-400 transition ${collapsed ? "rotate-180" : ""}`}
          />
        </button>

      </div>

      {/* Options */}
      {!collapsed && (
        <div className="grid grid-cols-2 gap-2 p-3">
          {market.options.map((opt, i) => (
            <button
              key={i}
              className="flex justify-between bg-white/5 px-3 py-2 rounded-lg hover:bg-blue-500/20"
            >
              <span className="text-slate-300 text-sm">{opt.label}</span>
              <span className="text-white font-bold">{opt.odds}</span>
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
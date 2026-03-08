import { useState } from "react";
import MarketCard from "./MarketCard";
import { bettingData } from "./bettingData";

export default function BettingMarkets() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredMarkets =
    activeTab === "ALL"
      ? bettingData.markets
      : bettingData.markets.filter((m) => m.category === activeTab);

  return (
    <div className="h-full flex flex-col bg-[#0a0e18]">
      {/* Tabs (Fixed) */}
      <div className="flex gap-2 p-3 border-b border-white/5 flex-wrap">
        {bettingData.tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(tab.label)}
            className={`px-3 py-1 rounded-lg text-sm font-semibold
            ${
              activeTab === tab.label
                ? "bg-blue-500/20 text-white"
                : "text-slate-400 bg-white/5"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Scrollable Markets */}
      <div className="flex-1 overflow-y-auto px-3 py-3 pb-20 min-h-0">
        <div className="flex flex-col gap-3">
          {filteredMarkets.map((market) => (
            <MarketCard key={market.id} market={market} />
          ))}
        </div>
      </div>
    </div>
  );
}

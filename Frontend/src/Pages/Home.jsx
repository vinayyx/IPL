import React from "react";
import Navbar from "../Components/Navbar";
import MatchCard from "../Utils/MatchCard";
import BettingMarkets from "../Components/BettingMarkets/BettingMarkets";

function Home() {
  return (
    <div className="h-screen flex flex-col bg-[#0B0F14] overflow-hidden pt-[56px]">
     
      {/* Match Card */}
      <div className="px-3 pt-3 flex-shrink-0">
        <MatchCard />
      </div>
      {/* Betting Markets Area */}
      <div className="flex-1 min-h-0">
        <BettingMarkets />
      </div>
    </div>
  );
}

export default Home;

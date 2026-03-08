import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import BottomNavbar from "./Components/BottomNavbar";

import Home from "./Pages/Home";
import MyAccount from "./Pages/MyAccount";
import Mybets from "./Pages/Mybets";
import UpcommingMatches from "./Pages/UpcommingMatches";
import Community from "./Pages/Community";

function App() {
  return (
    <div className="h-screen flex flex-col bg-[#0B0F14]">

      {/* Top Navbar */}
      <Navbar />

      {/* Pages */}
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-account" element={<MyAccount />} />
          <Route path="/my-bets" element={<Mybets />} />
          <Route path="/upcoming-matches" element={<UpcommingMatches />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </div>

      {/* Bottom Navbar */}
      <BottomNavbar />

    </div>
  );
}

export default App;
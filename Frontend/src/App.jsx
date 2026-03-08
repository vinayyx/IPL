import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import BottomNavbar from "./Components/BottomNavbar";
import AuthModal from "./Components/Auth/AuthModal";

import Home from "./Pages/Home";
import MyAccount from "./Pages/MyAccount";
import Mybets from "./Pages/Mybets";
import UpcommingMatches from "./Pages/UpcommingMatches";
import Community from "./Pages/Community";

function App() {

  const [authModal, setAuthModal] = useState(null); 

  return (
    <div className="h-screen flex flex-col bg-[#0B0F14] overflow-hidden">

      {/* Navbar */}
      <Navbar
        onLogin={() => setAuthModal("login")}
        onSignup={() => setAuthModal("signup")}
      />

      {/* Pages */}
      <div className="flex-1 min-h-0">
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

      {/* Auth Modal */}
      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
        />
      )}

    </div>
  );
}

export default App;
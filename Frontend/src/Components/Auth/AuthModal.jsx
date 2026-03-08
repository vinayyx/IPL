import { useState } from "react";
import { X, LogIn, UserPlus } from "lucide-react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function AuthModal({ mode, onClose }) {

  const [currentMode, setCurrentMode] = useState(mode);

  const isLogin = currentMode === "login";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >

      {/* Modal */}
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(160deg,#141e2e,#0d1420)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.8)",
          animation: "modalPop 0.25s ease",
        }}
      >

        {/* Top Accent */}
        <div
          className="h-[3px]"
          style={{
            background: isLogin
              ? "linear-gradient(90deg,#1a8fff,#0d6fd4)"
              : "linear-gradient(90deg,#1ecb4f,#138832)",
          }}
        />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4">

          <div>
            <h2 className="text-white text-xl font-bold">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>

            <p className="text-xs text-slate-400 mt-1">
              {isLogin
                ? "Login to continue betting"
                : "Join now and start winning"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition"
          >
            <X size={18} color="#9ca3af" />
          </button>

        </div>

        {/* Tabs */}
        <div className="flex mx-6 mb-5 rounded-xl overflow-hidden bg-[#0a0e18] border border-white/5">

          <button
            onClick={() => setCurrentMode("login")}
            className={`flex-1 py-2 text-sm font-bold transition ${
              isLogin
                ? "bg-blue-500/10 text-blue-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <LogIn size={14} />
              Login
            </div>
          </button>

          <button
            onClick={() => setCurrentMode("signup")}
            className={`flex-1 py-2 text-sm font-bold transition ${
              !isLogin
                ? "bg-green-500/10 text-green-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <UserPlus size={14} />
              Sign Up
            </div>
          </button>

        </div>

        {/* Form */}
        <div className="px-6 pb-6">

          {isLogin ? (
            <LoginForm onSwitch={() => setCurrentMode("signup")} />
          ) : (
            <SignupForm onSwitch={() => setCurrentMode("login")} />
          )}

        </div>

      </div>

      {/* Animation */}
      <style>{`
        @keyframes modalPop {
          0% {
            transform: scale(0.85);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

    </div>
  );
}

export default AuthModal;
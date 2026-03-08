import { useState } from "react";
import { CalendarDays, Users, Home, BookOpen, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const tabs = [
  {
    id: "upcoming",
    label: "Upcoming",
    icon: CalendarDays,
    route: "/upcoming-matches",
  },
  { id: "community", label: "Community", icon: Users, route: "/community" },
  { id: "home", label: "Home", icon: Home, route: "/", center: true },
  { id: "mybets", label: "My Bets", icon: BookOpen, route: "/my-bets" },
  { id: "account", label: "Profile", icon: User, route: "/my-account" },
];

export default function BottomNavbar() {
  const [active, setActive] = useState("home");
  const navigate = useNavigate();

  return (
    <>
      <div className="h-20" />

      <nav
        className="fixed bottom-0 left-0 right-0 z-50"
        style={{
          background: "#0d1420",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          height: "62px",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.5)",
        }}
      >
        {/* Subtle top line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(26,143,255,0.25) 40%, rgba(30,203,79,0.25) 60%, transparent)",
          }}
        />

        <div className="flex items-center justify-around h-full px-1 max-w-lg mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.id;
            const isMyBets = tab.id === "mybets";
            const isCenter = tab.center;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActive(tab.id);
                  navigate(tab.route);
                }}
                className="relative flex flex-col items-center justify-center flex-1 h-full gap-1 focus:outline-none active:scale-95 transition-transform duration-150"
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                {/* Center Home: elevated circle */}
                {isCenter ? (
                  <div className="flex flex-col items-center -mt-5">
                    <div
                      className="flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all duration-200"
                      style={{
                        background: isActive
                          ? "linear-gradient(145deg, #2196ff, #0d6fd4)"
                          : "linear-gradient(145deg, #1a2a3d, #152035)",
                        boxShadow: isActive
                          ? "0 4px 16px rgba(26,143,255,0.45)"
                          : "0 4px 12px rgba(0,0,0,0.4)",
                        border: isActive
                          ? "2px solid rgba(26,143,255,0.4)"
                          : "2px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <Icon
                        size={22}
                        strokeWidth={isActive ? 2.5 : 2}
                        style={{ color: isActive ? "#fff" : "#4a5a72" }}
                      />
                    </div>
                    <span
                      className="text-[0.6rem] font-bold uppercase tracking-wide mt-1"
                      style={{
                        color: isActive ? "#1a8fff" : "#3d4f65",
                        fontFamily: "'Barlow', sans-serif",
                      }}
                    >
                      Home
                    </span>
                  </div>
                ) : isMyBets ? (
                  /* My Bets: green accent, no excessive glow */
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200"
                      style={{
                        background: isActive
                          ? "rgba(30,203,79,0.15)"
                          : "transparent",
                        border: isActive
                          ? "1.5px solid rgba(30,203,79,0.35)"
                          : "1.5px solid transparent",
                      }}
                    >
                      <Icon
                        size={18}
                        strokeWidth={isActive ? 2.5 : 1.8}
                        style={{
                          color: isActive ? "#1ecb4f" : "#4a5a72",
                          transition: "color 0.2s",
                        }}
                      />
                    </div>
                    <span
                      className="text-[0.6rem] font-bold uppercase tracking-wide leading-none"
                      style={{
                        color: isActive ? "#1ecb4f" : "#3d4f65",
                        fontFamily: "'Barlow', sans-serif",
                      }}
                    >
                      My Bets
                    </span>
                    {isActive && (
                      <div
                        className="absolute bottom-1 w-4 h-0.5 rounded-full"
                        style={{ background: "#1ecb4f" }}
                      />
                    )}
                  </div>
                ) : (
                  /* Regular tabs */
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200"
                      style={{
                        background: isActive
                          ? "rgba(26,143,255,0.1)"
                          : "transparent",
                        border: isActive
                          ? "1.5px solid rgba(26,143,255,0.25)"
                          : "1.5px solid transparent",
                      }}
                    >
                      <Icon
                        size={18}
                        strokeWidth={isActive ? 2.5 : 1.8}
                        style={{
                          color: isActive ? "#1a8fff" : "#4a5a72",
                          transition: "color 0.2s",
                        }}
                      />
                    </div>
                    <span
                      className="text-[0.6rem] font-bold uppercase tracking-wide leading-none"
                      style={{
                        color: isActive ? "#1a8fff" : "#3d4f65",
                        fontFamily: "'Barlow', sans-serif",
                      }}
                    >
                      {tab.label}
                    </span>
                    {isActive && (
                      <div
                        className="absolute bottom-1 w-4 h-0.5 rounded-full"
                        style={{ background: "#1a8fff" }}
                      />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

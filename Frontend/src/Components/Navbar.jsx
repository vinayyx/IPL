import { useState, useEffect } from "react";
import { Menu, X, LogIn, UserPlus } from "lucide-react";

const navLinks = [
  { label: "Todays Matches", href: "#", live: true },
  { label: "Upcoming Matches", href: "#" },
];

const IndiaFlag = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 22 22"
    className="rounded-full border border-white/20"
  >
    <clipPath id="fc">
      <circle cx="11" cy="11" r="11" />
    </clipPath>
    <g clipPath="url(#fc)">
      <rect width="22" height="7.33" fill="#FF9933" />
      <rect y="7.33" width="22" height="7.33" fill="#fff" />
      <rect y="14.67" width="22" height="7.33" fill="#138808" />
      <circle
        cx="11"
        cy="11"
        r="2.5"
        fill="none"
        stroke="#000080"
        strokeWidth="0.6"
      />
      <circle cx="11" cy="11" r="0.5" fill="#000080" />
    </g>
  </svg>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className=" bg-[#080c14]">
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "shadow-[0_4px_30px_rgba(0,0,0,0.7)]" : ""
        }`}
        style={{ background: "#0a0e18" }}
      >
        {/* Navbar Content */}
        <div className="flex items-center h-[56px] px-4 lg:px-6 max-w-[1400px] mx-auto">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 mr-4">
            <IndiaFlag size={22} />
            <span className="font-black text-xl tracking-tight">
              <span className="text-[#1a8fff]">IPL</span>
              <span className="text-white">BET</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-1 flex-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`flex items-center gap-1 px-3 h-[56px] text-[13px] font-bold uppercase border-t-2 border-transparent transition ${
                    link.live
                      ? "text-white border-red-500"
                      : "text-slate-400 hover:text-white hover:border-[#1a8fff]"
                  }`}
                >
                  {link.live && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute h-full w-full rounded-full bg-red-500 opacity-75"></span>
                      <span className="relative h-2 w-2 rounded-full bg-red-500"></span>
                    </span>
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Login */}
            <a
              href="#"
              className="flex items-center gap-1 px-3 sm:px-4 h-[34px] rounded-md text-white text-xs sm:text-sm font-bold uppercase"
              style={{
                background: "#1a8fff",
                boxShadow: "0 2px 14px rgba(26,143,255,0.4)",
              }}
            >
              <LogIn size={14} />
              Log In
            </a>

            {/* Register */}
            <a
              href="#"
              className="flex items-center gap-1 px-3 sm:px-4 h-[34px] rounded-md text-white text-xs sm:text-sm font-bold uppercase"
              style={{
                background: "#1ecb4f",
                boxShadow: "0 2px 14px rgba(30,203,79,0.35)",
              }}
            >
              <UserPlus size={14} />
              Register
            </a>

            {/* Hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-9 h-9 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-[#060a10] border-t border-white/10">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block px-5 py-3 text-sm text-slate-400 hover:text-white hover:bg-white/5"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}

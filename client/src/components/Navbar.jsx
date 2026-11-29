import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.clear();
    navigate("/login", { replace: true });
    window.location.reload();
  }

  const closeMenu = () => setMobileMenuOpen(false);

  const desktopNavClass = ({ isActive }) =>
    `relative px-3 py-1.5 rounded-xl text-xs lg:text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-teal-700 text-white shadow-xs"
        : "text-slate-600 hover:text-teal-800 hover:bg-teal-50/80"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
      isActive
        ? "bg-teal-700 text-white shadow-xs"
        : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/95 border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-7xl mx-auto h-[60px] px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-700 to-teal-500 flex items-center justify-center text-white text-base shadow-sm ring-2 ring-teal-600/20 group-hover:scale-105 transition-transform">
            🌸
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-teal-900 leading-tight">
              Sakhi<span className="text-rose-600">Care</span>
            </span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide -mt-0.5">
              Health & Vault
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
          <NavLink to="/" className={desktopNavClass}>
            Dashboard
          </NavLink>
          <NavLink to="/explainer" className={desktopNavClass}>
            🗣️ Explainer
          </NavLink>
          <NavLink to="/vault" className={desktopNavClass}>
            🔐 Vault
          </NavLink>
          <NavLink to="/check" className={desktopNavClass}>
            Symptoms
          </NavLink>
          <NavLink to="/tracker" className={desktopNavClass}>
            Tracker
          </NavLink>
          <NavLink to="/ai-chat" className={desktopNavClass}>
            AI Chat
          </NavLink>

          <button
            onClick={handleLogout}
            className="ml-2 px-3 py-1.5 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-xl transition font-semibold cursor-pointer"
          >
            Logout
          </button>
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center md:hidden gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="p-2 text-slate-700 hover:text-teal-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <span className="text-xl font-bold leading-none">✕</span>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 space-y-1 shadow-lg animate-fade-in">
          <NavLink to="/" onClick={closeMenu} className={mobileNavClass}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/explainer" onClick={closeMenu} className={mobileNavClass}>
            🗣️ Multilingual Explainer & Reports
          </NavLink>
          <NavLink to="/vault" onClick={closeMenu} className={mobileNavClass}>
            🔐 Encrypted Health Vault
          </NavLink>
          <NavLink to="/check" onClick={closeMenu} className={mobileNavClass}>
            🩺 Symptom Checker
          </NavLink>
          <NavLink to="/tracker" onClick={closeMenu} className={mobileNavClass}>
            💧 Daily Health Tracker
          </NavLink>
          <NavLink to="/ai-chat" onClick={closeMenu} className={mobileNavClass}>
            💬 AI Health Chat
          </NavLink>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                closeMenu();
                handleLogout();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm text-rose-600 bg-rose-50 hover:bg-rose-100 font-bold rounded-xl transition cursor-pointer"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

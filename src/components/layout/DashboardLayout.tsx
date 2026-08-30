import { useState } from "react";
import { Outlet } from "react-router-dom";

import { useTheme } from "../../hooks/useTheme";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleOpenMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleNavigate = () => {
    setMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950">
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar onNavigate={handleNavigate} />
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="absolute inset-0 z-40 bg-black/50 md:hidden">
          <div onClick={handleOpenMenu} className="absolute inset-0" />
          <div className="absolute left-0 top-0 z-50 h-screen w-64 bg-white dark:bg-slate-950">
            <Sidebar onNavigate={handleNavigate} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenMenu={handleOpenMenu}
        />

        <main className="flex-1 overflow-auto bg-white p-6 dark:bg-slate-950 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
import Navbar from "../components/Navbar";
import EmergencyButton from "../components/EmergencyButton";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      <Navbar />

      <main className="flex-1 pt-18 pb-12 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        {children || <Outlet />}
      </main>

      <EmergencyButton />
    </div>
  );
}

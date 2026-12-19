import { LayoutDashboard } from "lucide-react";

import { NavbarUser } from "@/components/dashboard/navbar-user";
import { SidebarTrigger } from "@/components/ui/sidebar";

const DashboardNavbar = () => {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-stone-200/80 bg-[#FCFBF7]/95 px-4 backdrop-blur sm:px-6">
      {/* Mobile-e sidebar drawer khole, desktop-e collapse/expand kore. */}
      <SidebarTrigger className="size-9 cursor-pointer rounded-lg border border-stone-200 bg-white text-stone-600 shadow-sm transition hover:bg-emerald-50 hover:text-emerald-900" />

      <span className="h-5 w-px bg-stone-200" aria-hidden="true" />

      {/* Highlighted "Dashboard" badge - chhoto screen-e shudhu icon */}
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-900 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase shadow-sm sm:px-3.5">
        <LayoutDashboard className="size-3.5 text-[#E7C37A]" aria-hidden="true" />
        <span className="hidden sm:inline">Dashboard</span>
      </span>

      <NavbarUser />
    </header>
  );
};

export default DashboardNavbar;

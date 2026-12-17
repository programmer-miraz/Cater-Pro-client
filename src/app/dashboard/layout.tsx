import DashboardNavbar from "@/components/dashboard/dashboard-navber";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Deshboard_Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <DashboardSidebar />
            <SidebarInset className="bg-[#FCFBF7]">
                <DashboardNavbar />
                <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
            </SidebarInset>
        </SidebarProvider>
    )
}

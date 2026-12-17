import DashboardNavbar from "@/components/dashboard/dashboard-navber";
import { Deshboard_Sidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Deshboard_Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Deshboard_Sidebar/>
            <main className="flex-1">
                <DashboardNavbar/>
                {children}
            </main>
        </SidebarProvider>
    )
}

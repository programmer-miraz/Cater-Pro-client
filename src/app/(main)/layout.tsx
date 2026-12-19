
import Navber from "@/components/navber";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { Footer } from "@/components/layout/footer";
import { Suspense } from "react";


export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* usePathname() in the navbar needs a boundary on dynamic routes. */}
            <Suspense fallback={<div className="h-16" />}>
                <Navber/>
            </Suspense>
            <main className="flex-1">
                {children}
            </main>
            <Footer/>
            {/* Public page gulote ekbar-i mount hoy - AI Assistant */}
            <AssistantWidget/>
        </>
    );
}

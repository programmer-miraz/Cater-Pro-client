import React from 'react';
import { SidebarTrigger } from '../ui/sidebar';

const DashboardNavbar = () => {
    return (
        <div>
            <div className="flex items-center gap-3">
                <SidebarTrigger className="size-9 cursor-pointer rounded-lg border border-blue-100 bg-white text-blue-600 shadow-sm transition hover:bg-blue-50 hover:text-blue-700" />
                <span className="hidden h-5 w-px bg-blue-100 sm:block" />
                <span className="hidden size-2 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 sm:block" />


                
                <h1 className="hidden text-base font-semibold tracking-tight text-slate-900 sm:block">
                    Dashboard
                </h1>
            </div>

        </div>
    );
};

export default DashboardNavbar;
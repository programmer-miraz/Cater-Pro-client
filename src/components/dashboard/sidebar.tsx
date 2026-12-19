"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChefHat } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { SidebarSignOut } from "@/components/dashboard/sidebar-sign-out";
import { useSession } from "@/lib/auth-client";
import { dashboardNav, isNavItemActive } from "@/lib/dashboard-nav";
import { normalizeRole } from "@/lib/user-role";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { setOpenMobile, isMobile } = useSidebar();
  const { data: session, isPending } = useSession();

  // Role session theke ase - kokhono hardcode kora hoy na.
  const role = normalizeRole(session?.user);
  const navItems = dashboardNav[role];

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-stone-200/80 [--sidebar:#FCFBF7] [--sidebar-accent:var(--color-emerald-50)] [--sidebar-accent-foreground:var(--color-emerald-900)]"
    >
      <SidebarHeader className="relative border-b border-stone-200/70 px-3 py-4">
        <Link
          href="/"
          className="flex cursor-pointer items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 group-data-[collapsible=icon]:justify-center"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A] shadow-sm ring-1 ring-emerald-950/10">
            <ChefHat className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none group-data-[collapsible=icon]:hidden">
            <span className="text-[15px] font-semibold tracking-tight text-stone-900">
              Cater<span className="text-emerald-800">Pro</span>
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.18em] text-stone-400 uppercase">
              {role} panel
            </span>
          </span>
        </Link>

        {/* Gold hairline - brand accent */}
        <span
          aria-hidden="true"
          className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B8893E]/50 to-transparent"
        />
      </SidebarHeader>

      <SidebarContent className="px-1">
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-stone-400 uppercase">
            <span className="h-px w-4 bg-[#B8893E]" aria-hidden="true" />
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {isPending
                ? // Session load howar age skeleton - jate bhul menu na dekha jay.
                  [0, 1, 2, 3].map((index) => (
                    <SidebarMenuItem key={index}>
                      <div className="h-8 w-full animate-pulse rounded-lg bg-stone-100" />
                    </SidebarMenuItem>
                  ))
                : navItems.map((navItem) => {
                    const Icon = navItem.icon;
                    const isActive = isNavItemActive(pathname, navItem);

                    return (
                      <SidebarMenuItem key={navItem.href}>
                        <SidebarMenuButton
                          render={<Link href={navItem.href} />}
                          isActive={isActive}
                          tooltip={navItem.label}
                          onClick={() => {
                            // Mobile-e navigate korar por sheet bondho hobe.
                            if (isMobile) setOpenMobile(false);
                          }}
                          className="h-9 cursor-pointer rounded-lg transition-colors data-active:shadow-sm data-active:ring-1 data-active:ring-emerald-200"
                        >
                          <Icon aria-hidden="true" />
                          <span>{navItem.label}</span>
                          {/* Active item-e choto gold dot */}
                          {isActive && (
                            <span
                              className="ml-auto size-1.5 rounded-full bg-[#B8893E] group-data-[collapsible=icon]:hidden"
                              aria-hidden="true"
                            />
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-2 border-t border-stone-200/70 p-3">
        {/* Public website-e ferot jaoar shortcut */}
        <Link
          href="/"
          onClick={() => {
            if (isMobile) setOpenMobile(false);
          }}
          className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-200 bg-white text-[13px] font-medium text-stone-600 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:shadow-none"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          <span className="group-data-[collapsible=icon]:hidden">Back to site</span>
        </Link>
        <SidebarSignOut />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

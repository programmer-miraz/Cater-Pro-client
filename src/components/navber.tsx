"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChefHat,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";

import { useSignOut } from "@/hooks/use-sign-out";
import { useSession } from "@/lib/auth-client";
import { getDashboardHref, getProfileHref } from "@/lib/user-role";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function getInitials(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function Brand() {
  return (
    <Link
      href="/"
      className="flex cursor-pointer items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
    >
      <span className="flex size-10 items-center justify-center rounded-2xl bg-emerald-900 text-[#E7C37A] shadow-sm ring-1 ring-emerald-950/10">
        <ChefHat className="size-[22px]" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[18px] font-semibold tracking-tight text-stone-900">
          Cater<span className="text-emerald-800">Pro</span>
        </span>
        <span className="mt-1 hidden text-[9px] font-medium tracking-[0.22em] text-stone-400 uppercase sm:block">
          Catering &amp; Events
        </span>
      </span>
    </Link>
  );
}

function NavLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
      {navigationLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${
              isActive
                ? "bg-emerald-50 text-emerald-900 shadow-[inset_0_0_0_1px_rgba(6,78,59,0.08)]"
                : "text-stone-600 hover:bg-emerald-50/70 hover:text-emerald-900"
            }`}
          >
            {link.label}
            {isActive && (
              <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#B8893E]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function AuthLoading() {
  return (
    <div className="hidden h-9 w-44 items-center justify-end gap-2 md:flex" aria-hidden="true">
      <span className="h-9 w-20 animate-pulse rounded-full bg-stone-100" />
      <span className="h-9 w-24 animate-pulse rounded-full bg-stone-100" />
    </div>
  );
}

function GuestButtons({ inSheet = false }: { inSheet?: boolean }) {
  return (
    <div className={inSheet ? "flex flex-col gap-2" : "hidden items-center gap-2 md:flex"}>
      <Button
        variant="outline"
        size="sm"
        className="cursor-pointer rounded-full border-stone-300 bg-white/70 text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
        render={<Link href="/login" />}
        nativeButton={false}
      >
        Login
      </Button>
      <Button
        size="sm"
        className="rounded-full bg-emerald-900 px-4 text-white shadow-sm hover:bg-emerald-800"
        render={<Link href="/register" />}
        nativeButton={false}
      >
        Register
      </Button>
    </div>
  );
}

function UserMenu({
  name,
  email,
  image,
  dashboardHref,
  profileHref,
  logoutError,
  isLoggingOut,
  onLogout,
  role,
}: {
  name: string;
  email: string;
  image: string | null | undefined;
  dashboardHref: string;
  profileHref: string | undefined;
  logoutError: string;
  isLoggingOut: boolean;
  onLogout: () => Promise<boolean>;
  role: string | undefined;
}) {
  // Menu open/close ami nijei control kori.
  const [menuOpen, setMenuOpen] = useState(false);

  // Sign-out chalte thakle bahir theke click korleo menu bondho hobe na.
  function handleOpenChange(open: boolean) {
    if (!open && isLoggingOut) return;
    setMenuOpen(open);
  }

  async function handleLogoutClick() {
    const success = await onLogout();

    // Sign-out succeed korle menu bondho hobe (tarpor redirect hobe)।
    // Fail korle menu open-i thakbe, jate error message dekhа jay.
    if (success) setMenuOpen(false);
  }

  return (
    <DropdownMenu open={menuOpen} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        className="flex cursor-pointer items-center gap-2.5 rounded-full border border-stone-200 bg-white/80 py-2 pr-6 pl-4 shadow-sm outline-none transition-all hover:border-emerald-300 hover:bg-emerald-50/60 hover:shadow focus-visible:ring-2 focus-visible:ring-emerald-800"
        aria-label="Open account menu"
      >
        <Avatar size="sm" className="ring-2 ring-white">
          <AvatarImage src={image ?? undefined} alt={name} />
          <AvatarFallback className="bg-emerald-100 text-xs font-semibold text-emerald-900">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-32 truncate text-[13px] font-medium text-stone-700 lg:block">
          {name}
        </span>
        <ChevronDown className="hidden size-3.5 text-stone-400 lg:block" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-60 rounded-xl border-stone-200 p-1.5 shadow-lg"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-1 px-2 py-2">
            <span className="truncate text-sm font-semibold text-stone-900">{name}</span>
            <span className="truncate text-xs font-normal text-stone-500">{email}</span>
            {role !== undefined && role !== null && role !== "" && (
              <span className="text-xs font-medium text-emerald-600 truncate">
                {role}
              </span>
            )}
        
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-stone-100" />
        <DropdownMenuItem
          render={<Link href={dashboardHref} />}
          className="rounded-lg px-2 py-2"
        >
          <LayoutDashboard className="size-4 text-emerald-700" aria-hidden="true" />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-stone-100" />
        {profileHref && (
          <DropdownMenuItem
            render={<Link href={profileHref} />}
            className="rounded-lg px-2 py-2"
          >
            <User className="size-4" aria-hidden="true" />
            My Profile
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator className="bg-stone-100" />
        <DropdownMenuItem
          variant="destructive"
          disabled={isLoggingOut}
          // Base UI default-e item click-e menu bondho kore; sign-out somoy seta cai na.
          closeOnClick={false}
          onClick={handleLogoutClick}
          className="rounded-lg px-2 py-2"
        >
          <LogOut aria-hidden="true" />
          {isLoggingOut ? "Signing out..." : "Logout"}
        </DropdownMenuItem>
        {logoutError && (
          <p className="px-2 pb-1 text-xs text-destructive" role="alert">
            {logoutError}
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navber() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  // Sign-out logic shared hook-e - dashboard sidebar-o same hook use kore.
  const { handleSignOut, isSigningOut, signOutError } = useSignOut();
  // Mobile sheet open/close control.
  const [sheetOpen, setSheetOpen] = useState(false);

  const user = session?.user;
  const dashboardHref = getDashboardHref(user);
  const profileHref = getProfileHref(user);

  async function handleMobileLogout() {
    // Sign-out cholakalin sheet khola thakbe; fail korle error ekhane-i dekhabe.
    const success = await handleSignOut();
    if (success) setSheetOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-[#FCFBF7] shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />
        <NavLinks pathname={pathname} />

        <div className="hidden md:flex">
          {isPending ? (
            <AuthLoading />
          ) : user ? (
            <UserMenu
              name={user.name ?? "User"}
              email={user.email ?? ""}
              image={user.image}
              dashboardHref={dashboardHref}
              profileHref={profileHref}
              logoutError={signOutError}
              isLoggingOut={isSigningOut}
              onLogout={handleSignOut}
              role={(user as { role?: string })?.role ?? ""}
            />
          ) : (
            <GuestButtons />
          )}
        </div>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu aria-hidden="true" />
          </SheetTrigger>

          <SheetContent
            side="right"
            showCloseButton={false}
            className="flex w-80 max-w-full flex-col gap-0 border-l border-stone-200 bg-[#FCFBF7] p-0 shadow-2xl"
          >
            {/* Header: brand + close */}
            <SheetHeader className="relative flex-row items-center justify-between gap-2 px-5 py-4">
              <SheetTitle className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A] shadow-sm ring-1 ring-emerald-950/10">
                  <ChefHat className="size-5" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight text-stone-900">
                  Cater<span className="text-emerald-800">Pro</span>
                </span>
              </SheetTitle>
              <SheetDescription className="sr-only">
                Navigation and account menu
              </SheetDescription>

              <SheetClose
                aria-label="Close menu"
                className="cursor-pointer rounded-xl border border-stone-200 bg-white p-2 text-stone-500 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
              >
                <X className="size-4" aria-hidden="true" />
              </SheetClose>

              {/* Gold hairline - brand accent */}
              <span
                aria-hidden="true"
                className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B8893E]/60 to-transparent"
              />
            </SheetHeader>

            {/* Main navigation */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-3 py-4">
              {navigationLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <SheetClose
                    key={link.href}
                    render={<Link href={link.href} />}
                    nativeButton={false}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-all ${
                      isActive
                        ? "bg-emerald-900 font-medium text-white shadow-sm"
                        : "text-stone-700 hover:bg-white hover:shadow-sm"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="size-1.5 rounded-full bg-[#E7C37A]" aria-hidden="true" />
                    )}
                  </SheetClose>
                );
              })}
            </nav>

            {/* Account section */}
            <div className="mt-auto px-3 pb-4">
              <div className="mx-2 mb-3 h-px bg-stone-200" aria-hidden="true" />

              {isPending ? (
                <div className="h-9 w-full animate-pulse rounded-full bg-stone-100" aria-hidden="true" />
              ) : user ? (
                <div className="rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm">
                  <SheetClose
                    render={<Link href={dashboardHref} />}
                    nativeButton={false}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-[15px] text-stone-700 transition hover:bg-stone-50"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <LayoutDashboard className="size-4" aria-hidden="true" />
                    </span>
                    Dashboard
                  </SheetClose>
                  <SheetClose
                    render={<Link href={profileHref} />}
                    nativeButton={false}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-[15px] text-stone-700 transition hover:bg-stone-50"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <User className="size-4" aria-hidden="true" />
                    </span>
                    Update Profile
                  </SheetClose>
                  <button
                    type="button"
                    disabled={isSigningOut}
                    onClick={handleMobileLogout}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left text-[15px] text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
                      <LogOut className="size-4" aria-hidden="true" />
                    </span>
                    {isSigningOut ? "Signing out..." : "Sign Out"}
                  </button>
                  {signOutError && (
                    <p className="px-3 pb-1 text-xs text-destructive" role="alert">
                      {signOutError}
                    </p>
                  )}
                </div>
              ) : (
                <GuestButtons inSheet />
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

"use client"

import { usePathname } from "next/navigation"

import { Breadcrumbs } from "./breadcrumbs"
import { CommandPalette } from "./command-palette"
import { MobileMenu } from "./mobile-menu"
import { NotificationDropdown } from "./notification-dropdown"
import { ThemeToggle } from "./theme-toggle"
import { UserMenu } from "./user-menu"

export function TopNavbar() {
  const pathname = usePathname()

  // Don't show on auth pages
  if (pathname.startsWith("/login") || pathname.startsWith("/select-tenant")) {
    return null
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-md transition-shadow duration-200 supports-[backdrop-filter]:bg-background/60 sm:px-6 shadow-sm hover:shadow-md">
      <div className="flex flex-1 items-center gap-4 md:gap-8">
        <MobileMenu />
        <div className="hidden md:flex animate-in fade-in slide-in-from-left-4 duration-500">
          <Breadcrumbs />
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
        <CommandPalette />
        <div className="h-6 w-px bg-border/60 mx-1 hidden sm:block"></div>
        <ThemeToggle />
        <NotificationDropdown />
        <div className="h-6 w-px bg-border/60 mx-1 hidden sm:block"></div>
        <UserMenu />
      </div>
    </header>
  )
}

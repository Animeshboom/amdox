"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  BarChart3, 
  Briefcase, 
  ChevronLeft, 
  ChevronRight, 
  CreditCard, 
  FileText, 
  Package, 
  Package2, 
  Settings, 
  Users,
  BrainCircuit,
  LogOut
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useSidebarStore } from "@/store/sidebar-store"
import { useAuth } from "@/hooks/use-auth"
import { ScrollArea } from "@/components/ui/scroll-area"

const mainNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "Finance",
    href: "/finance",
    icon: CreditCard,
  },
  {
    title: "HR & Payroll",
    href: "/hr",
    icon: Users,
  },
  {
    title: "Inventory",
    href: "/inventory",
    icon: Package,
  },
  {
    title: "AI Forecasting",
    href: "/ai-forecasting",
    icon: BrainCircuit,
  },
  {
    title: "Projects",
    href: "/projects",
    icon: Briefcase,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: FileText,
  },
]

const bottomNavItems = [
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function Sidebar() {
  const pathname = usePathname()
  const { isCollapsed, toggleCollapse } = useSidebarStore()
  const { logout } = useAuth()

  // Don't render sidebar on auth pages
  if (pathname.startsWith("/login") || pathname.startsWith("/select-tenant")) {
    return null
  }

  return (
    <TooltipProvider delayDuration={150}>
      <aside
        className={cn(
          "relative hidden h-screen flex-col border-r bg-card transition-all duration-300 md:flex z-40 shadow-sm",
          isCollapsed ? "w-[80px]" : "w-[240px] xl:w-[280px]"
        )}
      >
        <div className="flex h-16 items-center border-b px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold group w-full">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <Package2 className="h-5 w-5" />
            </div>
            {!isCollapsed && <span className="truncate text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">Amdox ERP</span>}
          </Link>
        </div>

        <ScrollArea className="flex-1 py-4">
          <nav className="grid gap-1.5 px-3">
            {mainNavItems.map((item, index) => {
              const isActive = pathname.startsWith(item.href) && 
                (item.href === "/dashboard" ? pathname === "/dashboard" : true)
                
              const linkContent = (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 top-0 h-full w-1 bg-white/20 animate-in fade-in slide-in-from-top-full duration-500 rounded-l-md" />
                  )}
                  <item.icon className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200", 
                    isActive ? "text-primary-foreground" : "group-hover:scale-110"
                  )} />
                  {!isCollapsed && <span>{item.title}</span>}
                </Link>
              )

              return isCollapsed ? (
                <Tooltip key={index} placement="right">
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" sideOffset={10} className="font-semibold shadow-md">
                    {item.title}
                  </TooltipContent>
                </Tooltip>
              ) : (
                <div key={index}>{linkContent}</div>
              )
            })}
          </nav>
        </ScrollArea>

        <div className="mt-auto border-t bg-muted/10 p-3">
          <nav className="grid gap-1.5">
            {bottomNavItems.map((item, index) => {
              const isActive = pathname.startsWith(item.href)
              
              const linkContent = (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all group",
                    isActive
                      ? "bg-secondary text-secondary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-45" />
                  {!isCollapsed && <span>{item.title}</span>}
                </Link>
              )
              
              return isCollapsed ? (
                <Tooltip key={`bottom-${index}`} placement="right">
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" sideOffset={10} className="font-semibold shadow-md">
                    {item.title}
                  </TooltipContent>
                </Tooltip>
              ) : (
                <div key={`bottom-${index}`}>{linkContent}</div>
              )
            })}
            
            {isCollapsed ? (
              <Tooltip placement="right">
                <TooltipTrigger asChild>
                  <button
                    onClick={() => logout()}
                    className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/15 hover:text-destructive group"
                  >
                    <LogOut className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={10} className="font-semibold shadow-md text-destructive">
                  Logout
                </TooltipContent>
              </Tooltip>
            ) : (
              <button
                onClick={() => logout()}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/15 hover:text-destructive group"
              >
                <LogOut className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span>Logout</span>
              </button>
            )}
          </nav>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="absolute -right-4 top-20 z-10 hidden h-8 w-8 rounded-full border shadow-md md:flex bg-background hover:bg-muted transition-transform hover:scale-105"
          onClick={toggleCollapse}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </aside>
    </TooltipProvider>
  )
}

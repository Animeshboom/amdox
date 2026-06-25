"use client"

import { Bell, Check, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useNotificationStore } from "@/store/notification-store"
import { cn } from "@/lib/utils"

export function NotificationDropdown() {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotificationStore()

  const getIcon = (type: string) => {
    switch (type) {
      case "info":
        return <div className="h-2 w-2 rounded-full bg-blue-500" />
      case "success":
        return <div className="h-2 w-2 rounded-full bg-success" />
      case "warning":
        return <div className="h-2 w-2 rounded-full bg-warning" />
      case "error":
        return <div className="h-2 w-2 rounded-full bg-error" />
      default:
        return <div className="h-2 w-2 rounded-full bg-primary" />
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-error">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-error opacity-75"></span>
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuHeader className="flex flex-row items-center justify-between border-b px-4 py-2">
          <h4 className="font-semibold">Notifications</h4>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => markAllAsRead()}
            >
              <Check className="mr-1 h-3 w-3" />
              Mark all read
            </Button>
          )}
        </DropdownMenuHeader>
        <ScrollArea className="h-[350px]">
          {notifications.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 mb-3">
                <Bell className="h-6 w-6 text-muted-foreground/50" />
              </div>
              <p className="text-sm font-medium">All caught up</p>
              <p className="text-xs text-muted-foreground mt-1">
                No new notifications
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1 p-2">
              {notifications.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-muted focus:bg-muted",
                    !notification.isRead ? "bg-primary/5 hover:bg-primary/10 border border-primary/10" : "border border-transparent"
                  )}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="mt-1 flex-shrink-0">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex flex-col gap-1.5 overflow-hidden">
                    <p
                      className={cn(
                        "text-sm font-semibold leading-tight",
                        !notification.isRead ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {notification.title}
                    </p>
                    <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
                      {notification.message}
                    </p>
                    <div className="flex items-center text-[10px] font-medium text-muted-foreground mt-0.5">
                      <Clock className="mr-1 h-3 w-3" />
                      {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                    </div>
                  </div>
                  {!notification.isRead && (
                    <div className="ml-auto flex-shrink-0 self-center">
                      <div className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                    </div>
                  )}
                </DropdownMenuItem>
              ))}
            </div>
          )}
        </ScrollArea>
        <div className="border-t p-2">
          <Button variant="ghost" size="sm" className="w-full justify-center" asChild>
            <a href="/notifications">View all notifications</a>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Temporary addition to fix missing export
export function DropdownMenuHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-1.5 text-center sm:text-left",
        className
      )}
      {...props}
    />
  )
}

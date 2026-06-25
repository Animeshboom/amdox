"use client"

import { Bell, Check, CheckCircle2, Clock, Trash2, Filter } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useNotificationStore } from "@/store/notification-store"
import { cn } from "@/lib/utils"

export default function NotificationsPage() {
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
  } = useNotificationStore()

  const getIcon = (type: string) => {
    switch (type) {
      case "info":
        return <div className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
      case "success":
        return <div className="h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
      case "warning":
        return <div className="h-2.5 w-2.5 rounded-full bg-warning shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
      case "error":
        return <div className="h-2.5 w-2.5 rounded-full bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
      default:
        return <div className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Notifications" 
          description="View and manage your system alerts and messages."
        />
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllAsRead} className="shadow-sm hover:bg-primary/5 transition-colors">
            <CheckCircle2 className="mr-2 h-4 w-4" /> Mark all read
          </Button>
          <Button variant="outline" size="icon" className="shadow-sm hover:bg-primary/5 transition-colors">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="border-border/50 shadow-sm overflow-hidden bg-card/50 backdrop-blur-sm">
        <Tabs defaultValue="all" className="w-full">
          <div className="px-6 pt-6 pb-2 border-b bg-muted/10">
            <TabsList className="bg-muted/50 p-1">
              <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">All Notifications</TabsTrigger>
              <TabsTrigger value="unread" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Unread</TabsTrigger>
              <TabsTrigger value="alerts" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">System Alerts</TabsTrigger>
            </TabsList>
          </div>
          
          <CardContent className="p-0">
            <TabsContent value="all" className="m-0 animate-in slide-in-from-bottom-4 duration-500">
              <div className="divide-y divide-border/50">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={cn(
                      "flex items-start gap-4 p-4 sm:p-6 transition-all duration-300 hover:bg-muted/30 group",
                      !notification.isRead && "bg-primary/5"
                    )}
                  >
                    <div className="mt-1.5 shrink-0">
                      {getIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                        <h4 className={cn(
                          "text-sm font-semibold leading-none group-hover:text-primary transition-colors",
                          !notification.isRead ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {notification.title}
                        </h4>
                        <span className="flex items-center text-[10px] sm:text-xs font-medium text-muted-foreground">
                          <Clock className="mr-1 h-3 w-3" />
                          {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed pt-1 font-medium">
                        {notification.message}
                      </p>
                    </div>
                    
                    <div className="flex shrink-0 gap-1 opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100">
                      {!notification.isRead && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-success hover:bg-success/10 transition-colors"
                          onClick={() => markAsRead(notification.id)}
                          title="Mark as read"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        onClick={() => removeNotification(notification.id)}
                        title="Delete notification"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                {notifications.length === 0 && (
                  <div className="py-16 text-center text-muted-foreground flex flex-col items-center justify-center">
                    <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                      <Bell className="h-8 w-8 text-primary opacity-50" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">You&apos;re all caught up!</h3>
                    <p className="text-sm mt-1 max-w-sm">There are no new notifications to display at this time.</p>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="unread" className="m-0">
              <div className="py-16 text-center text-muted-foreground flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-8 w-8 text-success opacity-50" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">No unread notifications!</h3>
                <p className="text-sm mt-1 max-w-sm">You have read all your messages.</p>
              </div>
            </TabsContent>
            <TabsContent value="alerts" className="m-0">
              <div className="py-16 text-center text-muted-foreground flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                  <Bell className="h-8 w-8 text-primary opacity-50" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">No system alerts!</h3>
                <p className="text-sm mt-1 max-w-sm">System is running normally.</p>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  )
}

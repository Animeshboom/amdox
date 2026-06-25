"use client"

import { LogOut, Settings, User as UserIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"

import React from "react"

export const UserMenu = React.memo(function UserMenu() {
  const { user, logout } = useAuth()
  const router = useRouter()

  if (!user) return null

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const initials = `${user.firstName[0]}${user.lastName[0]}`

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:ring-2 hover:ring-primary/20">
          <Avatar className="h-9 w-9 border border-border/50">
            <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} className="object-cover" />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">{initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end" forceMount>
        <DropdownMenuLabel className="font-normal p-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-border/50 shadow-sm">
              <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} className="object-cover" />
              <AvatarFallback className="bg-primary/10 text-primary font-medium">{initials}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col space-y-0.5">
              <p className="text-sm font-semibold leading-none tracking-tight">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs leading-none text-muted-foreground truncate max-w-[140px]" title={user.email}>
                {user.email}
              </p>
              {user.role && (
                <span className="inline-flex mt-1 text-[10px] font-medium uppercase tracking-wider text-primary bg-primary/10 w-fit px-1.5 py-0.5 rounded">
                  {typeof user.role === 'string' ? user.role : user.role.name}
                </span>
              )}
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup className="p-1">
          <DropdownMenuItem onClick={() => router.push("/settings/profile")} className="cursor-pointer transition-colors focus:bg-primary/10 focus:text-primary rounded-md px-3 py-2.5">
            <UserIcon className="mr-2 h-4 w-4" />
            <span className="font-medium">Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/settings")} className="cursor-pointer transition-colors focus:bg-primary/10 focus:text-primary rounded-md px-3 py-2.5">
            <Settings className="mr-2 h-4 w-4" />
            <span className="font-medium">Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <div className="p-1">
          <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive rounded-md px-3 py-2.5">
            <LogOut className="mr-2 h-4 w-4" />
            <span className="font-medium">Log out</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

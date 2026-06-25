"use client"

import Link from "next/link"
import { Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"

export default function SessionExpiredPage() {
  const { logout } = useAuth()

  useEffect(() => {
    // Ensure we actually clear the session when they hit this page
    logout()
  }, [logout])

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 w-full">
      <Card className="w-full border-muted/50 shadow-2xl backdrop-blur-sm bg-card/90 text-center">
        <CardHeader className="space-y-4 pt-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-warning/10 border border-warning/20 animate-[pulse_2s_ease-in-out_infinite]">
            <Clock className="h-10 w-10 text-warning" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold tracking-tight">Session Expired</CardTitle>
            <CardDescription className="text-base mx-auto max-w-[280px]">
              For your security, your session has expired due to inactivity.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="text-sm text-muted-foreground mb-6">
            Please log in again to continue working.
          </p>
          <Button 
            className="w-full h-11 text-base font-medium shadow-md transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.98]" 
            asChild 
          >
            <Link href="/login">Return to Login</Link>
          </Button>
        </CardContent>
        <CardFooter className="justify-center pb-8 bg-muted/20 border-t mt-4 pt-6">
          <p className="text-xs text-muted-foreground">
            Any unsaved work may have been lost.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

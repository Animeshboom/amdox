"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/shared/form-field"
import { Form } from "@/components/ui/form"
import { useAuth } from "@/hooks/use-auth"

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const returnUrl = searchParams.get("returnUrl") || "/dashboard"

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@amdox.com",
      password: "Admin@123",
    },
  })

  if (!mounted) {
    return (
      <div className="w-full flex items-center justify-center p-12 bg-card border rounded-lg shadow-sm">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const result = await login(data.email, data.password)
      
      if (result && result.mfaRequired) {
        router.push("/mfa")
        return
      }
      
      // Successful login, redirect to dashboard or requested URL
      router.push(returnUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 w-full">
      <Card className="w-full border-muted/50 shadow-2xl backdrop-blur-sm bg-card/90">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight text-center">Welcome back</CardTitle>
          <CardDescription className="text-center">
            Sign in to your enterprise account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  label="Email Address"
                  type="email"
                  placeholder="name@amdox.com"
                />
                
                <div className="space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <FormField
                    control={form.control}
                    name="password"
                    label=""
                    type="password"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              
              {error && (
                <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20 animate-in fade-in zoom-in-95 flex items-start gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                  <span>{error}</span>
                </div>
              )}
              
              <Button 
                className="w-full h-11 text-base font-medium shadow-md transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.98]" 
                type="submit" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Authenticating...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 bg-muted/20 border-t p-6">
          <div className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="#"
              className="font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Contact administrator
            </Link>
          </div>
          
          <div className="rounded-lg bg-background p-4 text-xs text-muted-foreground border shadow-sm">
            <p className="font-semibold mb-2 text-foreground flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div>
                <span className="block text-[10px] uppercase text-muted-foreground/70">Admin</span>
                admin@amdox.com
              </div>
              <div>
                <span className="block text-[10px] uppercase text-muted-foreground/70">Manager</span>
                manager@amdox.com
              </div>
              <div className="col-span-2 pt-1 border-t mt-1">
                <span className="block text-[10px] uppercase text-muted-foreground/70">Password</span>
                Admin@123
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

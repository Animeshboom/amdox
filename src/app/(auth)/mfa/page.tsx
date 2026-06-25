"use client"

import { useState, useRef, ElementRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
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
import { useAuth } from "@/hooks/use-auth"

export default function MFAPage() {
  const router = useRouter()
  const { verifyMfa, tempToken } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [code, setCode] = useState(["", "", "", "", "", ""])
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value
    if (/[^0-9]/.test(value)) return

    const newCode = [...code]
    // If pasting multiple digits
    if (value.length > 1) {
      const pastedData = value.slice(0, 6).split("")
      for (let i = 0; i < pastedData.length; i++) {
        if (index + i < 6) {
          newCode[index + i] = pastedData[i]
        }
      }
      setCode(newCode)
      // Focus on the next empty input or the last one
      const nextIndex = Math.min(index + pastedData.length, 5)
      inputs.current[nextIndex]?.focus()
      return
    }

    // Single digit input
    newCode[index] = value
    setCode(newCode)

    // Move to next input if value is entered
    if (value && index < 5) {
      inputs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Move to previous input on backspace if current is empty
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const fullCode = code.join("")
    
    if (fullCode.length !== 6) {
      setError("Please enter all 6 digits.")
      return
    }

    setIsLoading(true)
    setError(null)
    
    try {
      await verifyMfa(fullCode)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid verification code. Please try again.")
      setCode(["", "", "", "", "", ""])
      inputs.current[0]?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!tempToken) {
      router.push("/login")
    }
  }, [tempToken, router])

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 w-full">
      <Card className="w-full border-muted/50 shadow-2xl backdrop-blur-sm bg-card/90">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">Two-Factor Authentication</CardTitle>
          <CardDescription className="text-center text-balance">
            Enter the 6-digit code sent to your authentication device.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="flex justify-center gap-2 sm:gap-4">
              {code.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el) => {
                    inputs.current[index] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="\d{1}"
                  maxLength={6} // Allow pasting
                  className={`h-12 w-12 text-center text-lg sm:h-14 sm:w-14 sm:text-2xl font-bold transition-all duration-200 border-2 ${digit ? 'border-primary/50 shadow-[0_0_10px_rgba(37,99,235,0.2)]' : 'border-input focus:border-primary focus:shadow-[0_0_10px_rgba(37,99,235,0.2)]'}`}
                  value={digit}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>
            
            {error && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20 animate-in fade-in zoom-in-95 flex items-start gap-2 justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                <span>{error}</span>
              </div>
            )}
            
            <Button 
              className="w-full h-11 text-base font-medium shadow-md transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.98]" 
              type="submit" 
              disabled={isLoading || code.join("").length !== 6}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Verifying...
                </span>
              ) : (
                "Verify Code"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 bg-muted/20 border-t p-6">
          <div className="text-center text-sm text-muted-foreground">
            Didn&apos;t receive a code?{" "}
            <button
              className="font-semibold text-primary hover:text-primary/80 transition-colors"
              onClick={() => alert("New code sent!")}
              type="button"
            >
              Resend
            </button>
          </div>
          
          <div className="w-full text-center text-sm">
            <Link
              href="/login"
              className="font-medium text-muted-foreground hover:text-foreground hover:underline transition-colors"
            >
              Back to login
            </Link>
          </div>
          
          <div className="rounded-md bg-background border shadow-sm p-3 text-center text-xs text-muted-foreground">
            Demo: Enter <strong className="text-foreground">123456</strong>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

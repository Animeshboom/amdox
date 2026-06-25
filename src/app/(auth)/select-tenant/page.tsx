"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Building2, CheckCircle2, ChevronRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { authService } from "@/services/auth.service"
import { cn } from "@/lib/utils"

export default function SelectTenantPage() {
  const router = useRouter()
  const { selectTenant } = useAuth()
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [tenants, setTenants] = useState<any[]>([])
  const [fetchLoading, setFetchLoading] = useState(true)

  useEffect(() => {
    let active = true;
    async function loadTenants() {
      try {
        const data = await authService.getTenants()
        if (active) setTenants(data)
      } catch (err) {
        console.error("Error loading tenants", err)
      } finally {
        if (active) setFetchLoading(false)
      }
    }
    loadTenants()
    return () => { active = false }
  }, [])

  const handleSelect = async (tenantId: string) => {
    setSelectedTenant(tenantId)
    setIsLoading(true)

    try {
      await selectTenant(tenantId)
      router.push("/dashboard")
    } catch (err) {
      console.error("Failed to switch organization", err)
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-muted/50 shadow-lg">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold">Select Organization</CardTitle>
        <CardDescription>
          Choose the organization you want to access
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {fetchLoading ? (
          <div className="flex flex-col items-center justify-center p-8 text-muted-foreground gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span>Loading organizations...</span>
          </div>
        ) : tenants.length === 0 ? (
          <div className="text-center p-6 text-muted-foreground">
            No organizations found for this account.
          </div>
        ) : (
          tenants.map((tenant) => (
            <div
              key={tenant.id}
              className={cn(
                "relative flex cursor-pointer items-center justify-between rounded-lg border p-4 shadow-sm transition-all hover:border-primary hover:shadow-md",
                selectedTenant === tenant.id ? "border-primary bg-primary/5" : "bg-card"
              )}
              onClick={() => handleSelect(tenant.id)}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div className="grid gap-1">
                  <h3 className="font-medium leading-none">{tenant.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{tenant.plan || "Enterprise"}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
                    <span>{tenant.timezone || "UTC"}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center text-muted-foreground">
                {selectedTenant === tenant.id ? (
                  isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  )
                ) : (
                  <ChevronRight className="h-5 w-5" />
                )}
              </div>
            </div>
          ))
        )}
        
        <div className="mt-4 flex justify-between border-t pt-4">
          <Button variant="ghost" size="sm" onClick={() => router.push("/login")}>
            Sign out
          </Button>
          <Button variant="outline" size="sm">
            Create new organization
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

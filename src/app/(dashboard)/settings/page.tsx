"use client"

import Link from "next/link"
import { 
  Bell, 
  Building2, 
  Key, 
  Link as LinkIcon, 
  Paintbrush, 
  ShieldCheck, 
  User 
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const settingsSections = [
  {
    title: "Account Preferences",
    items: [
      {
        title: "Profile",
        description: "Manage your personal information and avatar",
        icon: User,
        href: "/settings/profile",
      },
      {
        title: "Appearance",
        description: "Customize the UI theme, density, and colors",
        icon: Paintbrush,
        href: "/settings/theme",
      },
      {
        title: "Notifications",
        description: "Configure email and push notification preferences",
        icon: Bell,
        href: "/settings/notifications",
      },
    ]
  },
  {
    title: "Organization & Security",
    items: [
      {
        title: "Organization",
        description: "Manage tenant details, billing, and subscription",
        icon: Building2,
        href: "/settings/tenant",
      },
      {
        title: "Security & MFA",
        description: "Password settings, 2FA, and active sessions",
        icon: ShieldCheck,
        href: "/settings/security",
      },
      {
        title: "API & Integrations",
        description: "Manage API keys and third-party connected apps",
        icon: LinkIcon,
        href: "/settings/integrations",
      },
      {
        title: "Roles & Permissions",
        description: "Configure RBAC and user access levels",
        icon: Key,
        href: "/settings/roles",
      },
    ]
  }
]

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
        <div className="absolute -inset-x-4 -top-4 -z-10 h-32 w-full bg-gradient-to-r from-primary/10 via-accent/5 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        <PageHeader 
          title="Settings" 
          description="Manage your account settings and preferences."
        />
      </div>

      <div className="grid gap-10">
        {settingsSections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-lg font-semibold tracking-tight">{section.title}</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item, itemIdx) => (
                <Link key={itemIdx} href={item.href} className="focus:outline-none group">
                  <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:bg-card hover:border-primary/30">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-primary/10 rounded-lg group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 text-primary">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-base group-hover:text-primary transition-colors">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm font-medium mt-1 group-hover:text-muted-foreground/80 transition-colors">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

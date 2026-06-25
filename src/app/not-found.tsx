import Link from "next/link"
import { ErrorState } from "@/components/shared/error-state"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <span className="text-2xl font-bold text-muted-foreground">404</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold">Page Not Found</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button variant="outline" asChild className="mt-6">
          <Link href="/">
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  )
}

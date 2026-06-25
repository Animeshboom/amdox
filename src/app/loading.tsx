import { LoadingState } from "@/components/shared/loading-state"

export default function RootLoading() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <LoadingState />
    </div>
  )
}

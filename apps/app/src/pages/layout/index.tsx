import { Separator } from "@chessgo/ui/separator"
import { Outlet } from "react-router"
import { Suspense, useState } from "react"
import { InternalServerError } from "@/components/errors/InternalServerError"
import { ErrorBoundary } from "@/components/errors/ErrorBoundary"
import { Navbar } from "./Navbar"
import { useEventListener } from "@/hooks/useEventListener"

export default function Layout() {
  const [hidden, setHidden] = useState(false)

  useEventListener("keydown", (event: KeyboardEvent) => {
    if (event.ctrlKey && event.key.toLowerCase() === "s") {
      setHidden((prevHidden) => !prevHidden)
    }
  })

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {!hidden && (
        <>
          <Navbar />
          <Separator />
        </>
      )}
      <main className="min-h-0 flex-1 overflow-hidden p-4">
        <ErrorBoundary fallback={<InternalServerError />}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}

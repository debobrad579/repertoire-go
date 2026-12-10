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
    <div className="flex flex-col">
      {!hidden && (
        <>
          <Navbar />
          <Separator />
        </>
      )}
      <main className="flex-1 p-4">
        <ErrorBoundary fallback={<InternalServerError />}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}

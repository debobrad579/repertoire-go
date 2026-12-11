import { useLichessAccount } from "@/context/LichessContext"
import { useUser } from "@/context/UserContext"
import { API_BASE } from "@/lib/api"
import { Button } from "@chessgo/ui/button"
import { Input } from "@chessgo/ui/input"
import { Label } from "@chessgo/ui/label"
import { useState } from "react"

export function AccountSettings() {
  const user = useUser()
  const lichessAccount = useLichessAccount()

  const [displayName, setDisplayName] = useState(user.name)

  return (
    <div className="grid auto-rows-[1.6rem] grid-cols-[2fr_3fr] items-center gap-4">
      <Label htmlFor="display-name">Display Name:</Label>
      <Input
        id="display-name"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        disabled
      />
      {!lichessAccount.connected ? (
        <Button
          className="col-span-2 w-full"
          disabled={lichessAccount.connected}
          onClick={() => {
            fetch(`${API_BASE}/lichess/tokens`, {
              method: "POST",
              credentials: "include",
            })
              .then((res) => res.json())
              .then((data) => {
                const authURL = data.authURL
                if (typeof authURL === "string") {
                  window.location.href = authURL
                }
              })
          }}
        >
          Link Lichess Account
        </Button>
      ) : (
        <Button
          variant="destructive"
          className="col-span-2 w-full"
          onClick={() => {
            fetch(`${API_BASE}/lichess/tokens`, {
              method: "DELETE",
              credentials: "include",
            })
          }}
        >
          Unlink Lichess Account
        </Button>
      )}
    </div>
  )
}

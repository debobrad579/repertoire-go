import { useUser } from "@/context/UserContext"
import { Button } from "@chessgo/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@chessgo/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chessgo/ui/tabs"
import { Settings } from "lucide-react"
import { AccountSettings } from "./AccountSettings"
import { GameSettings } from "./GameSettings"
import { CustomizationSettings } from "./CustomizationSettings"

export function SettingsButton({ mobile = false }: { mobile?: boolean }) {
  const user = useUser()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className={mobile ? "px-1 py-0" : undefined}>
          <Settings />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="ui">
          <TabsList variant="line" className="w-full">
            <TabsTrigger value="ui">Customization</TabsTrigger>
            <TabsTrigger value="game">Game</TabsTrigger>
            {user.email && <TabsTrigger value="account">Account</TabsTrigger>}
          </TabsList>
          <div className="min-h-60">
            <TabsContent value="ui">
              <CustomizationSettings />
            </TabsContent>
            <TabsContent value="game">
              <GameSettings />
            </TabsContent>
            <TabsContent value="account">
              <AccountSettings />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

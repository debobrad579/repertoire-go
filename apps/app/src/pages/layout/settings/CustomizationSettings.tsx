import { useSettings } from "@/context/SettingsContext"
import { useTheme } from "@/context/ThemeContext"
import { Kbd, KbdGroup } from "@chessgo/ui/kbd"
import { Label } from "@chessgo/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@chessgo/ui/select"
import { Separator } from "@chessgo/ui/separator"
import { Switch } from "@chessgo/ui/switch"

export function CustomizationSettings() {
  const { theme, setTheme } = useTheme()
  const { showBoardCoordinates, setShowBoardCoordinates } = useSettings()

  return (
    <div className="grid auto-rows-[1.6rem] grid-cols-[2fr_3fr] items-center gap-4">
      <div className="col-span-2 text-center text-xl font-bold">
        <h2>Appearance</h2>
        <Separator />
      </div>
      <Label>Theme:</Label>
      <Select value={theme} onValueChange={setTheme}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="system">System</SelectItem>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="onedark">Atom One Dark</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Label htmlFor="coords-switch">Board Coordinates:</Label>
      <Switch
        id="coords-switch"
        checked={showBoardCoordinates}
        onCheckedChange={setShowBoardCoordinates}
      />
      <div className="col-span-2 text-center text-xl font-bold">
        <h2>Keyboard Shortcuts</h2>
        <Separator />
      </div>
      <Label>Toggle Navbar:</Label>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>+<Kbd>S</Kbd>
      </KbdGroup>
      <Label>Flip Board:</Label>
      <KbdGroup>
        <Kbd>F</Kbd>
      </KbdGroup>
    </div>
  )
}

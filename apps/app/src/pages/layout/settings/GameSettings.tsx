import { useSettings } from "@/context/SettingsContext"
import { Input } from "@chessgo/ui/input"
import { Label } from "@chessgo/ui/label"
import { Separator } from "@chessgo/ui/separator"
import { Switch } from "@chessgo/ui/switch"

export function GameSettings() {
  const {
    allowPremoves,
    setAllowPremoves,
    showGameOverModal,
    setShowGameOverModal,
    playPieceSounds,
    setPlayPieceSounds,
    playGameOverSound,
    setPlayGameOverSound,
    playLowTimeSound,
    setPlayLowTimeSound,
    lowTimeSoundThreshold,
    setLowTimeSoundThreshold,
  } = useSettings()

  return (
    <div className="grid auto-rows-[1.6rem] grid-cols-[2fr_1fr_2fr_1fr] items-center gap-4">
      <div className="col-span-4 text-center text-xl font-bold">
        <h2>Behavior</h2>
        <Separator />
      </div>
      <Label htmlFor="premoves-switch">Premoves:</Label>
      <Switch
        id="premoves-switch"
        checked={allowPremoves}
        onCheckedChange={setAllowPremoves}
      />
      <Label htmlFor="game-over-modal-switch">Result Modal:</Label>
      <Switch
        id="game-over-modal-switch"
        checked={showGameOverModal}
        onCheckedChange={setShowGameOverModal}
      />
      <div className="col-span-4 text-center text-xl font-bold">
        <h2>Sounds</h2>
        <Separator />
      </div>
      <Label htmlFor="piece-sounds-switch">Pieces:</Label>
      <Switch
        id="piece-sounds-switch"
        checked={playPieceSounds}
        onCheckedChange={setPlayPieceSounds}
      />
      <Label htmlFor="game-over-sound-switch">Game Over:</Label>
      <Switch
        id="game-over-sound-switch"
        checked={playGameOverSound}
        onCheckedChange={setPlayGameOverSound}
      />
      <Label htmlFor="low-time-sound-switch">Low Time:</Label>
      <Switch
        id="low-time-sound-switch"
        checked={playLowTimeSound}
        onCheckedChange={setPlayLowTimeSound}
      />
      {playLowTimeSound && (
        <div className="flex items-center gap-2">
          <Input
            className="w-12"
            value={lowTimeSoundThreshold}
            onChange={(e) => {
              const raw = e.target.value

              if (raw.length > 3) return

              if (raw === "") {
                setLowTimeSoundThreshold(0)
                return
              }

              let num = NaN

              if (raw[0] === "0") {
                num = parseInt(raw[1])
              } else {
                num = parseInt(raw)
              }

              if (!isNaN(num)) setLowTimeSoundThreshold(num)
            }}
          />
          <div>s</div>
        </div>
      )}
    </div>
  )
}

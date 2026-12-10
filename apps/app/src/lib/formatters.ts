import type { TimeControl } from "@/types/chess"

export function formatMilliseconds(ms: number) {
  if (ms <= 0) return "00:00"

  const totalSeconds = Math.floor(ms / 1000)
  const totalMinutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  if (totalMinutes < 60) {
    return `${totalMinutes}:${seconds.toString().padStart(2, "0")}`
  }

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
}

export function formatTimeControl(timeControl: TimeControl): string {
  const baseMinutes = Math.floor(timeControl.base / 60000)
  const incrementSeconds = Math.floor(timeControl.increment / 1000)

  return `${baseMinutes}+${incrementSeconds}`
}

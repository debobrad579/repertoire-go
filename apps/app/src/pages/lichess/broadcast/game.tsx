import { ChessGame } from "@/components/chess/game"
import { ChessGameSkeleton } from "@/components/chess/game/ChessGameSkeleton"
import { NotFound } from "@/components/errors/NotFound"
import { useLichessAccount } from "@/context/LichessContext"
import { useFetch } from "@/hooks/useFetch"
import { usePGNStream } from "@/hooks/usePGNStream"
import { parsePGN } from "@/lib/parsers"
import type { Game } from "@/types/chess"
import { useRef, useState } from "react"
import { useParams } from "react-router"
import type { BroadcastRound } from "../types"

export default function LichessBroadcastGamePage() {
  const { roundID, gameID } = useParams()
  if (roundID == null || gameID == null) return <NotFound />

  const { data } = useFetch<BroadcastRound>(
    `https://lichess.org/api/broadcast/-/-/${roundID}`,
  )

  let thinkTime = 0

  for (const game of data.games) {
    if (game.id == gameID) {
      thinkTime = game.thinkTime ?? 0
    }
  }

  return (
    <LichessBroadcastGame
      roundID={roundID}
      gameID={gameID}
      initialThinkTime={thinkTime * 1000}
    />
  )
}

function LichessBroadcastGame({
  roundID,
  gameID,
  initialThinkTime,
}: {
  roundID: string
  gameID: string
  initialThinkTime: number
}) {
  const lichessAccount = useLichessAccount()

  const [gameData, setGameData] = useState<Game | null>(null)
  const streamedInitialPGN = useRef(false)

  usePGNStream(
    `https://lichess.org/api/stream/broadcast/round/${roundID}.pgn?comments=false`,
    lichessAccount.connected
      ? { headers: { Authorization: `Bearer ${lichessAccount.access_token}` } }
      : {},
    (pgn) => {
      const games = pgn.trim().split(/(?=\[Event\s)/)

      for (const gamePGN of games) {
        if (gamePGN.includes(gameID)) {
          const thinkTime = streamedInitialPGN.current ? 0 : initialThinkTime
          setGameData({ ...parsePGN(gamePGN), think_time: thinkTime })
          streamedInitialPGN.current = true
        }
      }
    },
  )

  return gameData == null ? (
    <ChessGameSkeleton />
  ) : (
    <>
      <ChessGame gameData={gameData} />
    </>
  )
}

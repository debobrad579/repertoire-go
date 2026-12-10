import type { Game, Move, Result, TimeControl } from "@/types/chess"
import { Chess } from "chess.js"

export function parseFEN(fen: string) {
  const rows = fen.split(" ")[0].split("/")
  return rows.map((row) => {
    const expandedRow: (string | null)[] = []
    for (const character of row) {
      if (isNaN(Number(character))) {
        expandedRow.push(character)
      } else {
        expandedRow.push(...Array(Number(character)).fill(null))
      }
    }
    return expandedRow
  })
}

export function parsePGN(pgn: string): Game {
  const chess = new Chess()
  chess.loadPgn(pgn)

  const headers = chess.getHeaders()
  const history = chess.history({ verbose: true })

  const commentsByFen = new Map<string, string>()
  for (const { fen, comment } of chess.getComments()) {
    const existing = commentsByFen.get(fen)
    commentsByFen.set(fen, existing ? `${existing} ${comment}` : comment)
  }

  const timeControl: TimeControl = {
    base: getInitialTime(headers["TimeControl"]) ?? 0,
    increment: 0,
  }

  const moved: Record<"w" | "b", boolean> = { w: false, b: false }

  const moves: Move[] = history.map((move) => {
    const clock = parseClockComment(commentsByFen.get(move.after) ?? "")
    const side = move.color

    moved[side] = true

    const promotion =
      move.promotion === "q" ||
      move.promotion === "r" ||
      move.promotion === "b" ||
      move.promotion === "n"
        ? move.promotion
        : undefined

    return {
      from: move.from,
      to: move.to,
      timestamp: clock,
      ...(promotion ? { promotion } : {}),
    }
  })

  const whiteElo = headers["WhiteElo"]
  const blackElo = headers["BlackElo"]

  return {
    id: headers["GameID"] ?? "pgn",
    moves,
    think_time: 0,
    time_control: timeControl,
    white: {
      id: headers["WhiteFideId"] ?? "white",
      name: headers["White"] || "White",
      rating: whiteElo ? Number(whiteElo) : undefined,
    },
    black: {
      id: headers["BlackFideId"] ?? "black",
      name: headers["Black"] || "Black",
      rating: whiteElo ? Number(blackElo) : undefined,
    },
    result: parseResult(headers["Result"]),
  }
}

function parseResult(value?: string): Result {
  if (value === "1-0" || value === "0-1" || value === "1/2-1/2") return value
  return "*"
}

function parseClockComment(comment: string) {
  const match = comment.match(
    new RegExp(String.raw`\[%clk\s+(\d+(?::\d{1,2}){0,2}(?:\.\d+)?)`),
  )
  if (!match) return 0

  const parts = match[1].split(":").map(Number)

  let seconds = 0
  for (const part of parts) {
    seconds = seconds * 60 + part
  }

  return seconds * 1000
}

function getInitialTime(timeControl?: string): number | undefined {
  if (timeControl == null) return

  const tournament = timeControl.match(/^\s*(\d+)'/)
  if (tournament) {
    return Number(tournament[1]) * 60000
  }

  const standard = timeControl.match(/^\s*(\d+)(?:\+\d+)?\s*$/)
  if (standard) {
    return Number(standard[1]) * 60000
  }
}

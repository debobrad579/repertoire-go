export type GameStatus =
  | "created"
  | "started"
  | "aborted"
  | "mate"
  | "resign"
  | "stalemate"
  | "timeout"
  | "draw"
  | "insufficientMaterialClaim"
  | "outoftime"
  | "cheat"
  | "noStart"
  | "unknownFinish"
  | "variantEnd"

export type Color = "white" | "black"

export type Speed =
  | "ultraBullet"
  | "bullet"
  | "blitz"
  | "rapid"
  | "classical"
  | "correspondence"

export type Variant =
  | "standard"
  | "chess960"
  | "crazyhouse"
  | "antichess"
  | "atomic"
  | "horde"
  | "kingOfTheHill"
  | "racingKings"
  | "threeCheck"
  | "fromPosition"

export interface VariantInfo {
  key: Variant
  name: string
  short: string
}

export interface ClockInfo {
  initial: number
  increment: number
}

export interface PerfInfo {
  name: string
}

export interface GamePlayer {
  id: string
  name: string
  title?: string | null
  rating?: number
  provisional?: boolean
  aiLevel?: number
}

export interface GameState {
  type: "gameState"
  moves: string
  wtime: number
  btime: number
  winc: number
  binc: number
  status: GameStatus
  winner?: Color
  wdraw?: boolean
  bdraw?: boolean
  wtakeback?: boolean
  btakeback?: boolean
  rematch?: string
}

export interface GameFull {
  type: undefined
  id: string
  rated: boolean
  variant: VariantInfo
  clock: ClockInfo | null
  speed: Speed
  perf: PerfInfo
  createdAt: number
  white: GamePlayer
  black: GamePlayer
  initialFen: string
  state: GameState
  tournamentId?: string
}

export type ChatRoom = "player" | "spectator"

export interface ChatLine {
  type: "chatLine"
  room: ChatRoom
  username: string
  text: string
}

export interface OpponentGone {
  type: "opponentGone"
  gone: boolean
  claimWinInSeconds?: number
}

export type LichessBoardStreamEvent =
  | GameFull
  | GameState
  | ChatLine
  | OpponentGone

export type BroadcastCommunityOwner = {
  id: string
  name: string
  title?: string
  flair?: string
  patron?: boolean
}

export type BroadcastTourInfo = {
  format?: string
  tc?: string
  fideTC?: "standard" | "rapid" | "blitz"
  timeZone?: string
  location?: string
  players?: string
  website?: string
  standings?: string
  regulations?: string
}

export type BroadcastTour = {
  id: string
  name: string
  slug: string
  createdAt: number
  dates?: number[]
  info?: BroadcastTourInfo
  tier?: number
  image?: string
  description?: string
  teamTable?: boolean
  showTeamScores?: boolean
  url: string
  communityOwner?: BroadcastCommunityOwner
}

export type BroadcastRoundInfo = {
  id: string
  name: string
  slug: string
  createdAt: number
  rated?: boolean
  ongoing?: boolean
  startsAt?: number
  startsAfterPrevious?: boolean
  finishedAt?: number
  url: string
  delay?: number
  customScoring?: {
    white: {
      win: number
      draw: number
    }
    black: {
      win: number
      draw: number
    }
  }
}

export type BroadcastStudy = {
  writeable?: boolean
  features?: {
    chat?: boolean
    computer?: boolean
    explorer?: boolean
  }
}

export type BroadcastGamePlayer = {
  name?: string
  title?: string
  rating?: number
  fideId?: number
  fed?: string
  clock?: number
}

export type BroadcastGame = {
  id: string
  name: string
  fen?: string
  players?: BroadcastGamePlayer[]
  lastMove?: string
  check?: "+" | "#"
  thinkTime?: number
  status?: "*" | "1-0" | "0-1" | "½-½"
}

export type BroadcastGroupTour = {
  id: string
  name: string
  active: boolean
  live: boolean
}

export type BroadcastGroup = {
  id: string
  slug: string
  name: string
  tours: BroadcastGroupTour[]
}

export type BroadcastPhoto = {
  small: string
  medium: string
  credit?: string
}

export type BroadcastPhotos = Record<string, BroadcastPhoto>

export type BroadcastRound = {
  round: BroadcastRoundInfo
  tour: BroadcastTour
  study: BroadcastStudy
  games: BroadcastGame[]
  group?: BroadcastGroup
  isSubscribed?: boolean
  photos: BroadcastPhotos
}

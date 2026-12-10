import { useParams } from "react-router"

export default function LichessBroadcastTournamentPage() {
  const { broadcastID } = useParams()

  return <h1>{broadcastID}</h1>
}

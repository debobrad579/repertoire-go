import { Chessboard } from "@/components/chess/board"
import { WhiteClock } from "./clocks/WhiteClock"
import { BlackClock } from "./clocks/BlackClock"
import { NavigationButtons } from "./NavigationButtons"
import { ScrollArea, ScrollBar } from "@chessgo/ui/scroll-area"
import { MoveCell } from "./MoveCell"
import { getMoveNumberArrays } from "./utils"
import { useLayoutEffect, useRef, useState } from "react"
import { useUser } from "@/context/UserContext"
import { useChessGameContext } from "./ChessGameContext"
import { Toolbar } from "./Toolbar"
import { useEventListener } from "@/hooks/useEventListener"

export function MobileGameView() {
  const user = useUser()
  const {
    moves,
    result,
    undoCount,
    white,
    black,
    game,
    setUndoCount,
    onMove,
    previousMove,
    previousMoveIsCapture,
  } = useChessGameContext()

  const [flipBoard, setFlipBoard] = useState(user.id === black.id)
  const listScrollAreaRef = useRef<HTMLDivElement>(null)

  useEventListener("keydown", (e: KeyboardEvent) => {
    if (
      e.key.toLowerCase() === "f" &&
      document.activeElement?.tagName !== "TEXTAREA"
    )
      setFlipBoard((prev) => !prev)
  })

  const outerRef = useRef<HTMLDivElement>(null)
  const columnRef = useRef<HTMLDivElement>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number>()

  useLayoutEffect(() => {
    const outer = outerRef.current
    const column = columnRef.current
    const board = boardRef.current
    if (outer == null || column == null || board == null) return

    const update = () => {
      const extra = column.offsetHeight - board.offsetHeight
      const side = Math.min(outer.clientWidth, outer.clientHeight - extra)
      setWidth(Math.max(0, Math.floor(side)))
    }

    update()

    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(outer)
    resizeObserver.observe(column)

    return () => resizeObserver.disconnect()
  }, [])

  return (
    <div ref={outerRef} className="h-full min-h-0 w-full">
      <div
        ref={columnRef}
        className="mx-auto flex max-w-full flex-col gap-2"
        style={{ width: width ?? "100%" }}
      >
        {flipBoard ? <WhiteClock /> : <BlackClock />}
        <div ref={boardRef} className="aspect-square w-full">
          <Chessboard
            fen={game.fen()}
            flipBoard={flipBoard}
            previousMove={
              previousMove
                ? {
                    from: previousMove.from,
                    to: previousMove.to,
                    timestamp: previousMove.timestamp,
                  }
                : undefined
            }
            previousMoveIsCapture={previousMoveIsCapture}
            check={game.inCheck() ? game.turn() : undefined}
            onMove={onMove}
            draggablePieces={
              undoCount !== 0 || result !== "*"
                ? "n"
                : user.id === white.id
                  ? "w"
                  : user.id === black.id
                    ? "b"
                    : "n"
            }
          />
        </div>
        {flipBoard ? <BlackClock /> : <WhiteClock />}
        <ScrollArea
          ref={listScrollAreaRef}
          className="relative w-full text-nowrap"
        >
          <MoveCell
            active={undoCount === moves.length}
            undoCount={undoCount}
            scrollAreaRef={listScrollAreaRef}
            noStyles
          />
          <div className="flex w-full gap-4">
            {getMoveNumberArrays(moves).map((moveSet, index) => (
              <div key={index} className="flex gap-2">
                <div>{index + 1}.</div>
                <MoveCell
                  onClick={() => setUndoCount(moves.length - index * 2 - 1)}
                  active={undoCount === moves.length - index * 2 - 1}
                  undoCount={undoCount}
                  scrollAreaRef={listScrollAreaRef}
                >
                  {moveSet[0]}
                </MoveCell>
                <MoveCell
                  onClick={() => setUndoCount(moves.length - index * 2 - 2)}
                  active={undoCount === moves.length - index * 2 - 2}
                  undoCount={undoCount}
                  scrollAreaRef={listScrollAreaRef}
                >
                  {moveSet[1]}
                </MoveCell>
              </div>
            ))}
            <div className="font-bold whitespace-nowrap">
              {result.replace("-", " - ")}
            </div>
          </div>
          <ScrollBar orientation="horizontal" className="absolute top-5" />
        </ScrollArea>
        <NavigationButtons
          moveCount={moves.length}
          undoCount={undoCount}
          setUndoCount={setUndoCount}
        />
        <Toolbar
          handleFlipBoard={() => setFlipBoard((prev) => !prev)}
          showChatButton
        />
      </div>
    </div>
  )
}

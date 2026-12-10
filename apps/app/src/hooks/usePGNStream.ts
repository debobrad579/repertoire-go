import { useEffect, useRef, useState } from "react"

export function usePGNStream(
  url: string,
  options: RequestInit = {},
  onMessage: (pgn: string) => void,
) {
  const [connected, setConnected] = useState(false)
  const onGameRef = useRef(onMessage)
  const optionsRef = useRef(options)

  useEffect(() => {
    onGameRef.current = onMessage
  }, [onMessage])

  useEffect(() => {
    optionsRef.current = options
  }, [options])

  useEffect(() => {
    const controller = new AbortController()

    async function connect() {
      try {
        const response = await fetch(url, {
          ...optionsRef.current,
          signal: controller.signal,
        })

        if (!response.ok || !response.body) {
          throw new Error(`Stream error: ${response.status}`)
        }

        setConnected(true)

        const reader = response.body.getReader()
        const decoder = new TextDecoder()

        let buffer = ""

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer = (buffer + decoder.decode(value, { stream: true })).replace(
            /\r\n/g,
            "\n",
          )

          if (
            /(?:^|[\s}])(?:1-0|0-1|1\/2-1\/2|\*)\s*\n\s*\n\s*$/.test(buffer)
          ) {
            onGameRef.current(buffer)
            buffer = ""
          }
        }

        setConnected(false)
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          console.error("PGN stream error:", err)
          setConnected(false)
        }
      }
    }

    connect()

    return () => {
      controller.abort()
      setConnected(false)
    }
  }, [url])

  return connected
}

import { useEffect, useState } from "react"

export function useLocalStorage<T>(key: string, defaultValue: T | (() => T)) {
  return useStorage(localStorage, key, defaultValue)
}

export function useSessionStorage<T>(key: string, defaultValue: T | (() => T)) {
  return useStorage(sessionStorage, key, defaultValue)
}

function useStorage<T>(
  storageObject: Storage,
  key: string,
  defaultValue: T | (() => T),
) {
  const [value, setValue] = useState<T>(() => {
    const jsonValue = storageObject.getItem(key)
    if (jsonValue != null) return JSON.parse(jsonValue) as T

    return typeof defaultValue === "function"
      ? (defaultValue as () => T)()
      : defaultValue
  })

  useEffect(() => {
    if (value === undefined) storageObject.removeItem(key)
    else storageObject.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}

"use client"

import { useCallback, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"
import { DEFAULT_LANG, type Lang } from "./i18n"

/**
 * Theme and language live on <html> (class="dark" / lang="am|en") so an inline
 * script in the layout can apply the saved choice before the first paint.
 * These hooks read that state and update it.
 */

import { DEFAULT_THEME, THEME_COLORS, type Theme } from "./theme"

export type { Theme }

const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}
const notify = () => listeners.forEach((l) => l())

/** Apply a DOM change with a cross-fade (View Transitions) where supported. */
function withTransition(apply: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!document.startViewTransition || reduce) {
    apply()
    return
  }
  document.startViewTransition(() => flushSync(apply))
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // storage may be unavailable (private mode); the choice just won't persist
  }
}

const getTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light"

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => DEFAULT_THEME)
  const setTheme = useCallback((next: Theme) => {
    withTransition(() => {
      const root = document.documentElement
      root.classList.toggle("dark", next === "dark")
      root.style.colorScheme = next
      document
        .querySelectorAll('meta[name="theme-color"]')
        .forEach((m) => m.setAttribute("content", THEME_COLORS[next]))
      save("theme", next)
      notify()
    })
  }, [])
  return { theme, setTheme }
}

const getLang = (): Lang => (document.documentElement.lang === "am" ? "am" : "en")

export function useLang() {
  const lang = useSyncExternalStore(subscribe, getLang, () => DEFAULT_LANG)
  const setLang = useCallback((next: Lang) => {
    withTransition(() => {
      document.documentElement.lang = next
      save("lang", next)
      notify()
    })
  }, [])
  return { lang, setLang }
}


"use client"

import { usePathname } from "next/navigation"
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { EN_DESCRIPTION, EN_TITLE, LANGUAGE_COOKIE } from "./site-meta"
import { translations, type Language } from "./translations"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (typeof translations)["en"]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const STORAGE_KEY = "ion-group-language"

function writeCookie(lang: Language) {
  document.cookie = `${LANGUAGE_COOKIE}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`
}

// Russian copy is longer, so the page grows on a language switch. In the middle of the page the browser's
// own scroll anchoring keeps the reader in place; at the very bottom it can't (the page grows below the
// anchor), so keep a reader who was at the bottom at the bottom.
function isAtBottom() {
  const doc = document.documentElement
  return window.scrollY > 0 && window.scrollY + window.innerHeight >= doc.scrollHeight - 8
}

function setNamedMeta(name: string, content: string | null) {
  const selector = `meta[name="${name}"]`
  let el = document.head.querySelector(selector)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute("name", name)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function setPropertyMeta(property: string, content: string | null) {
  const selector = `meta[property="${property}"]`
  let el = document.head.querySelector(selector)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute("property", property)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

export function LanguageProvider({
  initialLanguage,
  hasCookie,
  children,
}: {
  initialLanguage: Language
  hasCookie: boolean
  children: ReactNode
}) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)
  const pathname = usePathname()

  const keepBottomRef = useRef(false)

  const setLanguage = (lang: Language) => {
    if (lang !== language) keepBottomRef.current = isAtBottom()
    setLanguageState(lang)
    localStorage.setItem(STORAGE_KEY, lang)
    writeCookie(lang)
  }

  // Runs after the new texts are in the DOM and before paint.
  useLayoutEffect(() => {
    if (!keepBottomRef.current) return
    keepBottomRef.current = false
    window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight, behavior: "instant" })
  }, [language])

  useEffect(() => {
    if (!hasCookie) {
      const stored = localStorage.getItem(STORAGE_KEY)
      if ((stored === "en" || stored === "ru") && stored !== language) {
        setLanguage(stored)
        return
      }
    }
    localStorage.setItem(STORAGE_KEY, language)
  }, [hasCookie, language])

  useEffect(() => {
    // Terms stays English: the page text is English even when the UI language is Russian.
    document.documentElement.lang = pathname.startsWith("/terms") ? "en" : language
    // The Russian tab uses the English title and description. There is no separate Russian SEO copy.
    if (pathname !== "/") return
    document.title = EN_TITLE
    setNamedMeta("description", EN_DESCRIPTION)
    setPropertyMeta("og:title", EN_TITLE)
    setPropertyMeta("og:description", EN_DESCRIPTION)
    setNamedMeta("twitter:card", "summary")
    setNamedMeta("twitter:title", EN_TITLE)
    setNamedMeta("twitter:description", EN_DESCRIPTION)
  }, [language, pathname])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

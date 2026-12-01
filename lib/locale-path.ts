import type { Language } from "./translations"

export function languageFromPath(pathname: string): Language {
  return pathname === "/ru" || pathname.startsWith("/ru/") ? "ru" : "en"
}

/** The other language's URL for the same page, without a hash. */
export function localePath(pathname: string, lang: Language): string {
  const path = pathname.split("?")[0].replace(/\/$/, "") || "/"
  if (lang === "ru") {
    if (path === "/ru" || path.startsWith("/ru/")) return path
    if (path === "/terms") return "/ru/terms"
    if (path === "/") return "/ru"
    return `/ru${path}`
  }
  if (path === "/ru") return "/"
  if (path === "/ru/terms") return "/terms"
  if (path.startsWith("/ru/")) return path.slice(3) || "/"
  return path
}

export function homePath(lang: Language): string {
  return lang === "ru" ? "/ru" : "/"
}

export function termsPath(lang: Language): string {
  return lang === "ru" ? "/ru/terms" : "/terms"
}

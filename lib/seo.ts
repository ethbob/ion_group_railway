import type { Metadata } from "next"
import { cookies } from "next/headers"
import { EN_DESCRIPTION, EN_TITLE, LANGUAGE_COOKIE, SITE_URL } from "./site-meta"
import type { Language } from "./translations"

export { EN_DESCRIPTION, EN_TITLE, LANGUAGE_COOKIE, SITE_URL }

export async function getRequestLanguage(): Promise<{ language: Language; hasCookie: boolean }> {
  const jar = await cookies()
  const raw = jar.get(LANGUAGE_COOKIE)?.value
  const hasCookie = raw === "en" || raw === "ru"
  return { language: raw === "ru" ? "ru" : "en", hasCookie }
}

const homeLanguages = { en: "/", ru: "/ru", "x-default": "/" }
const termsLanguages = { en: "/terms", ru: "/ru/terms", "x-default": "/terms" }

export function homeMetadata(locale: Language = "en"): Metadata {
  const path = locale === "ru" ? "/ru" : "/"
  return {
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path, languages: homeLanguages },
    title: { absolute: EN_TITLE },
    description: EN_DESCRIPTION,
    openGraph: {
      title: EN_TITLE,
      description: EN_DESCRIPTION,
      url: path,
      type: "website",
      siteName: "ION GROUP",
    },
    twitter: {
      card: "summary",
      title: EN_TITLE,
      description: EN_DESCRIPTION,
    },
  }
}

export function termsMetadata(locale: Language = "en"): Metadata {
  const path = locale === "ru" ? "/ru/terms" : "/terms"
  return {
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path, languages: termsLanguages },
    title: { absolute: "Terms of Service — ION GROUP" },
    description: "Terms of Service for ION GROUP, a Web3 SMM agency.",
    openGraph: {
      title: "Terms of Service — ION GROUP",
      description: "Terms of Service for ION GROUP, a Web3 SMM agency.",
      url: path,
      type: "website",
      siteName: "ION GROUP",
    },
  }
}

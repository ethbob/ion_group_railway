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

export function homeMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    title: { absolute: EN_TITLE },
    description: EN_DESCRIPTION,
    openGraph: {
      title: EN_TITLE,
      description: EN_DESCRIPTION,
      url: SITE_URL,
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

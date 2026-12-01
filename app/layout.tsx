import type { Metadata } from "next"
import localFont from "next/font/local"
import { LanguageProvider } from "@/lib/language-context"
import { getRequestLanguage } from "@/lib/seo"
import { SITE_URL } from "@/lib/site-meta"
import "./globals.css"
import "./site.css"

const geist = localFont({
  src: "./fonts/Geist-VariableFont_wght.ttf",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

const unbounded = localFont({
  src: "./fonts/Unbounded-VariableFont_wght.ttf",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { language, hasCookie } = await getRequestLanguage()

  return (
    <html lang={language} className={`${geist.variable} ${unbounded.variable}`}>
      <body>
        <LanguageProvider initialLanguage={language} hasCookie={hasCookie}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

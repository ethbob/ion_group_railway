import type { Metadata } from "next"
import localFont from "next/font/local"
import { headers } from "next/headers"
import { LanguageProvider } from "@/lib/language-context"
import { getRequestLanguage } from "@/lib/seo"
import { LANGUAGE_COOKIE, SITE_URL } from "@/lib/site-meta"
import "./globals.css"
import "./site.css"

const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

const unbounded = localFont({
  src: "./fonts/Unbounded-Variable.woff2",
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
  const pathname = (await headers()).get("x-pathname") ?? ""
  // Terms is English even when the visitor's language is Russian.
  const lang = pathname === "/terms" || pathname.startsWith("/terms/") ? "en" : language

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${geist.variable} ${unbounded.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(document.cookie.indexOf(${JSON.stringify(LANGUAGE_COOKIE + "=")})!==-1)return;var l=localStorage.getItem("ion-group-language");if(l!=="en"&&l!=="ru")return;document.cookie=${JSON.stringify(LANGUAGE_COOKIE)}+"="+l+"; Path=/; Max-Age=31536000; SameSite=Lax";location.replace(location.pathname+location.search+location.hash);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <LanguageProvider initialLanguage={language} hasCookie={hasCookie}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

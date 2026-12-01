import type { Metadata } from "next"
import localFont from "next/font/local"
import { headers } from "next/headers"
import { LanguageProvider } from "@/lib/language-context"
import { languageFromPath } from "@/lib/locale-path"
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
  const { language: savedLanguage, hasCookie } = await getRequestLanguage()
  const pathname = (await headers()).get("x-pathname") ?? ""
  const lang = pathname ? languageFromPath(pathname) : savedLanguage

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${geist.variable} ${unbounded.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var path=location.pathname.replace(/\\/$/,"")||"/";var onRu=path==="/ru"||path.indexOf("/ru/")===0;var m=document.cookie.match(/(?:^|; )${LANGUAGE_COOKIE}=(en|ru)/);var lang=m?m[1]:localStorage.getItem("ion-group-language");if(lang!=="en"&&lang!=="ru")return;if(!m)document.cookie=${JSON.stringify(LANGUAGE_COOKIE + "=")}+lang+"; Path=/; Max-Age=31536000; SameSite=Lax";if(!onRu&&lang==="ru"&&(path==="/"||path==="/terms"))location.replace((path==="/terms"?"/ru/terms":"/ru")+location.search+location.hash);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <LanguageProvider initialLanguage={lang} hasCookie={hasCookie}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

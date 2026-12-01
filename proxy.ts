import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { LANGUAGE_COOKIE } from "@/lib/site-meta"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  // A saved Russian preference opens the Russian URL. An explicit /ru link is never sent back to English.
  if (request.cookies.get(LANGUAGE_COOKIE)?.value === "ru" && (pathname === "/" || pathname === "/terms")) {
    const url = request.nextUrl.clone()
    url.pathname = pathname === "/terms" ? "/ru/terms" : "/ru"
    return NextResponse.redirect(url)
  }
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|brand/|favicon.ico|icon.svg|apple-icon.png).*)"],
}

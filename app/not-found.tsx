import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

export const metadata: Metadata = {
  title: { absolute: "Page not found — ION GROUP" },
  robots: { index: false },
}

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="terms" />
      <main className="section">
        <div className="container">
          <p className="t-small" style={{ color: "var(--c-gray)", margin: 0 }}>404</p>
          <h1 className="t-h1" style={{ marginTop: "var(--s-4)" }}>Page not found.</h1>
          <p className="t-body-l" style={{ marginTop: "var(--s-5)", color: "var(--c-ink-70)" }}>
            Страница не найдена. The link may be old or mistyped.
          </p>
          <div style={{ marginTop: "var(--s-7)" }}>
            <Link className="btn btn-primary" href="/">
              Go to the home page
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

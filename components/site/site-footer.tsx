"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { scrollToTop } from "@/lib/scroll"
import { TELEGRAM_CHANNEL, TELEGRAM_MANAGER } from "@/lib/translations"
import { ArrowIcon } from "./arrow-icon"

export function SiteFooter({ home = false }: { home?: boolean }) {
  const { t } = useLanguage()
  const logo = <img className="logo2d" src="/brand/ion-lockup-light.svg" alt="" width={1662} height={659} />
  return (
    <footer className="footer">
      <div className="container row">
        {home ? (
          <a
            href="/"
            aria-label="ION GROUP"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
              event.preventDefault()
              scrollToTop()
            }}
          >
            {logo}
          </a>
        ) : (
          <Link href="/" aria-label="ION GROUP">
            {logo}
          </Link>
        )}
        <div className="footer-links">
          <a className="link" href={TELEGRAM_MANAGER} target="_blank" rel="noopener">
            <span>{t.contact.manager}</span>
            <ArrowIcon className="arr" />
          </a>
          <a className="link" href={TELEGRAM_CHANNEL} target="_blank" rel="noopener">
            <span>{t.contact.channel}</span>
            <ArrowIcon className="arr" />
          </a>
        </div>
        <div className="footer-legal">
          <span>{t.footer.copy}</span>
          <span aria-hidden="true">·</span>
          <Link href="/terms">{t.footer.terms}</Link>
        </div>
      </div>
    </footer>
  )
}

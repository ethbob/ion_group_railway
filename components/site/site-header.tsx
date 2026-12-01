"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { homePath, localePath } from "@/lib/locale-path"
import { scrollToTop } from "@/lib/scroll"
import { CALENDLY, translations } from "@/lib/translations"
import { Mark } from "./mark"

const NAV = [
  { id: "services", key: "services" },
  { id: "cases", key: "cases" },
  { id: "process", key: "process" },
  { id: "faq", key: "faq" },
  { id: "contact", key: "contact" },
] as const

function LangSwitch() {
  const { language, setLanguage, t } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const choose = (next: "en" | "ru") => {
    if (next === language) return
    const anchor = [...document.querySelectorAll<HTMLElement>("section[id], footer")].find((el) => {
      const box = el.getBoundingClientRect()
      return box.top <= 120 && box.bottom > 120
    })
    if (anchor?.id) {
      sessionStorage.setItem("ion-lang-anchor", JSON.stringify({ id: anchor.id, top: anchor.getBoundingClientRect().top }))
    } else {
      sessionStorage.setItem("ion-lang-anchor", JSON.stringify({ y: window.scrollY }))
    }
    setLanguage(next)
    const hash = window.location.hash
    router.push(`${localePath(pathname, next)}${hash}`, { scroll: false })
  }
  return (
    <div className="lang" role="group" aria-label={t.a11y.language} data-lang={language}>
      <span className="lang-thumb" aria-hidden="true" />
      <button
        type="button"
        className={language === "en" ? "on" : undefined}
        aria-pressed={language === "en"}
        onClick={() => choose("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={language === "ru" ? "on" : undefined}
        aria-pressed={language === "ru"}
        onClick={() => choose("ru")}
      >
        RU
      </button>
    </div>
  )
}

function Logo({ href, onClick }: { href: string; onClick?: () => void }) {
  const pathname = usePathname()
  const img = <img className="logo2d" src="/brand/ion-lockup-light.svg" alt="" width={1662} height={659} />
  if (pathname === href) {
    return (
      <a
        href={href}
        aria-label="ION GROUP"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
          event.preventDefault()
          onClick?.()
          window.requestAnimationFrame(scrollToTop)
        }}
      >
        {img}
      </a>
    )
  }
  return (
    <Link href={href} aria-label="ION GROUP" onClick={onClick}>
      {img}
    </Link>
  )
}

export function SiteHeader({ variant = "home" }: { variant?: "home" | "terms" }) {
  const { language, t } = useLanguage()
  const pathname = usePathname()
  const homeHref = homePath(language)

  // Client navigation can shift the page when the other language is a different height. Put the same section back.
  useLayoutEffect(() => {
    const raw = sessionStorage.getItem("ion-lang-anchor")
    if (!raw) return
    sessionStorage.removeItem("ion-lang-anchor")
    const saved = JSON.parse(raw) as { id?: string; top?: number; y?: number }
    if (saved.id && saved.top != null) {
      const el = document.getElementById(saved.id)
      if (!el) return
      const delta = el.getBoundingClientRect().top - saved.top
      if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" })
      return
    }
    if (saved.y != null) window.scrollTo({ top: saved.y, behavior: "instant" })
  }, [pathname])
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState("")
  const menuRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const menuTitleId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Scroll-spy: the active item is the last nav section whose top has passed a reading line under the header.
  // At the very bottom of the page the last item wins. After a nav click the clicked item stays active
  // until the scroll it started has finished.
  const lockRef = useRef<string | null>(null)
  const unlockRef = useRef(0)
  const updateRef = useRef<() => void>(() => {})
  const releaseLater = (ms: number) => {
    window.clearTimeout(unlockRef.current)
    unlockRef.current = window.setTimeout(() => {
      lockRef.current = null
      updateRef.current()
    }, ms)
  }
  useEffect(() => {
    if (variant !== "home") return
    let frame = 0
    const update = () => {
      if (lockRef.current) return
      if (window.scrollY < 8) {
        setCurrent("")
        return
      }
      const headerH = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0
      const line = headerH + Math.min(window.innerHeight * 0.3, 240)
      const doc = document.documentElement
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 2
      let id = ""
      for (const item of NAV) {
        const node = document.getElementById(item.id)
        if (node && node.getBoundingClientRect().top <= line) id = item.id
      }
      if (atBottom) id = NAV[NAV.length - 1].id
      setCurrent(id)
    }
    updateRef.current = update
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
      if (lockRef.current) releaseLater(180)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    window.addEventListener("hashchange", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(unlockRef.current)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("hashchange", onScroll)
    }
  }, [variant])

  const pickNav = (id: string) => {
    lockRef.current = id
    setCurrent(id)
    releaseLater(1000) // no scroll at all (already there): release after 1 s
  }

  // Close the mobile menu when the layout switches to desktop (rotation, window resize).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("menu-open", open)
    if (!open) return
    const menu = menuRef.current
    menu?.querySelector<HTMLElement>(".mclose")?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        burgerRef.current?.focus()
        return
      }
      if (event.key !== "Tab" || !menu) return
      const focusables = Array.from(menu.querySelectorAll<HTMLElement>("a, button")).filter(
        (el) => !el.hasAttribute("disabled"),
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    return () => document.body.classList.remove("menu-open")
  }, [])

  // Next.js keeps the old scroll position when the first element of the new page (our sticky header) is
  // already "in view", so /terms opened from the footer starts in the middle. Start at the top unless a #hash is set.
  useEffect(() => {
    if (variant === "terms" && !window.location.hash) window.scrollTo({ top: 0, behavior: "instant" })
  }, [variant])

  const closeAndScroll = (id: string) => {
    setOpen(false)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    })
  }

  if (variant === "terms") {
    return (
      <header className={scrolled ? "header is-scrolled" : "header"} id="top">
        <div className="container">
          <Logo href={homeHref} />
          <Link className="link back" href={homeHref}>
            {language === "ru" ? "← Назад" : "← Back"}
          </Link>
          <LangSwitch />
        </div>
      </header>
    )
  }

  return (
    <>
      <header className={scrolled ? "header is-scrolled" : "header"} id="top">
        <div className="container">
          <Logo href={homeHref} />
          <nav className="nav" aria-label={t.a11y.navPrimary}>
            {NAV.map((item) => (
              <a
                key={item.id}
                className={current === item.id ? "nav-link is-current" : "nav-link"}
                href={`#${item.id}`}
                aria-current={current === item.id ? "true" : undefined}
                onClick={() => pickNav(item.id)}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
          <div className="header-right">
            <LangSwitch />
            <a className="btn btn-primary btn-sm header-cta" href={CALENDLY} target="_blank" rel="noopener">
              <span>{t.cta.book}</span>
              <span className="cta-sizer" aria-hidden="true">{translations.en.cta.book}</span>
              <span className="cta-sizer" aria-hidden="true">{translations.ru.cta.book}</span>
            </a>
            <button
              ref={burgerRef}
              className="burger"
              type="button"
              aria-label={t.a11y.menu}
              aria-expanded={open}
              aria-controls={menuTitleId}
              onClick={() => setOpen(true)}
            >
              <i />
            </button>
          </div>
        </div>
      </header>

      <div
        className="mmenu"
        id={menuTitleId}
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.menu}
        inert={open ? undefined : true}
      >
        <div className="mmenu-top">
          <Logo
            href={homeHref}
            onClick={() => {
              setOpen(false)
            }}
          />
          <button className="mclose" type="button" aria-label={t.a11y.close} onClick={() => setOpen(false)} />
        </div>
        <nav className="mlinks" aria-label={t.a11y.navMenu}>
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                pickNav(item.id)
                closeAndScroll(item.id)
              }}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>
        <LangSwitch />
        <div className="mmenu-bottom">
          <a className="btn btn-primary" href={CALENDLY} target="_blank" rel="noopener">
            {t.cta.book}
          </a>
          <Mark name="light" />
        </div>
      </div>
    </>
  )
}

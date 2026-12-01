"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { CALENDLY } from "@/lib/translations"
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
  return (
    <div className="lang" role="group" aria-label={t.a11y.language}>
      <button
        type="button"
        className={language === "en" ? "on" : undefined}
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={language === "ru" ? "on" : undefined}
        aria-pressed={language === "ru"}
        onClick={() => setLanguage("ru")}
      >
        RU
      </button>
    </div>
  )
}

function Logo({ href, onClick }: { href: string; onClick?: () => void }) {
  const img = <img className="logo2d" src="/brand/ion-lockup-light.svg" alt="" width={1662} height={659} />
  if (href.startsWith("#")) {
    return (
      <a href={href} aria-label="ION GROUP" onClick={onClick}>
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
  const { t } = useLanguage()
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

  useEffect(() => {
    if (variant !== "home") return
    const nodes = NAV.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => !!node)
    if (!nodes.length || typeof IntersectionObserver === "undefined") return
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setCurrent(visible[0].target.id)
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.15, 0.4, 0.7] },
    )
    nodes.forEach((node) => obs.observe(node))
    return () => obs.disconnect()
  }, [variant])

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
          <Logo href="/" />
          <Link className="link back" href="/">
            ← Back
          </Link>
        </div>
      </header>
    )
  }

  return (
    <>
      <header className={scrolled ? "header is-scrolled" : "header"} id="top">
        <div className="container">
          <Logo href="#top" />
          <nav className="nav" aria-label={t.a11y.navPrimary}>
            {NAV.map((item) => (
              <a
                key={item.id}
                className={current === item.id ? "nav-link is-current" : "nav-link"}
                href={`#${item.id}`}
                aria-current={current === item.id ? "true" : undefined}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
          <div className="header-right">
            <LangSwitch />
            <a className="btn btn-primary btn-sm" href={CALENDLY} target="_blank" rel="noopener">
              {t.cta.book}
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
            href="#top"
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

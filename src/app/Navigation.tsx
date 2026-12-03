import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Link, useLocation } from "react-router"
import { contactInfo, navItems } from "./data"
import { TechLogo } from "./Tech"

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion() ?? false

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean) as HTMLElement[]
    if (pathname !== "/" || !sections.length) return

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      }),
      { rootMargin: "-32% 0px -58%" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    if (window.matchMedia("(max-width: 1180px)").matches) {
      requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }

  return (
    <motion.header
      className={`site-header ${scrolled ? "header-scrolled" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
    >
      <Link className="brand" to="/" aria-label={`${contactInfo.shortName} home`} onClick={closeMenu}>
        <span className="brand-mark">SS</span>
        <span>{contactInfo.shortName}</span>
      </Link>
      <nav
        className={`nav-links ${open ? "nav-open" : ""}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {navItems.map((item) => {
          const id = item.toLowerCase()
          return (
            <a
              className={pathname === "/" && active === id ? "active" : ""}
              aria-current={pathname === "/" && active === id ? "location" : undefined}
              href={`/#${id}`}
              key={item}
              onClick={closeMenu}
            >
              {item}
            </a>
          )
        })}
        <div className="header-socials" role="group" aria-label="Social profiles">
          <a href={contactInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <TechLogo name="GitHub" size={17} />
          </a>
          <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <TechLogo name="LinkedIn" size={17} />
          </a>
        </div>
        <Link className="button button-dark header-cta" to="/#contact" onClick={closeMenu}>
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </nav>
      <button
        className="menu-button"
        ref={menuButtonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="primary-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
    </motion.header>
  )
}

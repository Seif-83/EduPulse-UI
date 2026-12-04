import React, { useEffect, useState } from "react"
import { ROLES, ROLE_PAGES, UI } from "./i18n.js"
import { PAGES, assistant } from "./pages.jsx"

export default function App() {
  // English is the default; the switch in the masthead turns the whole app into Arabic RTL.
  // ?lang=ar&role=parent&page=results&assistant=open opens a state straight away, handy in a demo.
  const params = new URLSearchParams(window.location.search)
  const startRole = ROLES.includes(params.get("role")) ? params.get("role") : "admin"
  const startPage = ROLE_PAGES[startRole].includes(params.get("page")) ? params.get("page") : ROLE_PAGES[startRole][0]
  const [lang, setLang] = useState(params.get("lang") === "ar" ? "ar" : "en")
  const [role, setRole] = useState(startRole)
  const [page, setPage] = useState(startPage)
  const [open, setOpen] = useState(params.get("assistant") === "open")
  const [flip, setFlip] = useState(false)
  const ui = UI[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
  }, [lang])

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const pages = ROLE_PAGES[role]
  const current = pages.includes(page) ? page : pages[0]
  const Page = PAGES[current]
  const { q, a } = assistant(lang, role, current)

  // Fade the page out, swap the direction, fade it back in, so the RTL flip is not a jump.
  function switchLang(next) {
    if (next === lang || flip) return
    setFlip(true)
    window.setTimeout(() => {
      setLang(next)
      setFlip(false)
    }, 190)
  }

  function pickRole(next) {
    setRole(next)
    setPage(ROLE_PAGES[next][0])
    setOpen(false)
  }

  function pickPage(next) {
    setPage(next)
    setOpen(false)
  }

  return (
    <div className="app">
      <div className="grain" aria-hidden="true" />

      <header className="mast">
        <div className="brand">
          Edu<i>Pulse</i>
        </div>
        <span className="sub" key={"sub-" + role + lang}>
          {ui.roles[role]}
        </span>
        <nav className="topnav">
          {pages.map((p) => (
            <button key={p} type="button" className={"nv" + (p === current ? " on" : "")} onClick={() => pickPage(p)}>
              {ui.pages[p]}
            </button>
          ))}
        </nav>
        <div className="mast-right">
          <span className="date">{ui.date}</span>
          <div className="langswitch" role="group" aria-label="Language">
            <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => switchLang("ar")}>
              العربية
            </button>
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => switchLang("en")}>
              English
            </button>
          </div>
        </div>
      </header>

      <div className="roles">
        <div className="roles-group">
          <span className="rl">{ui.viewAs}</span>
          {ROLES.map((r) => (
            <button key={r} type="button" className={"role" + (r === role ? " on" : "")} onClick={() => pickRole(r)}>
              {ui.roles[r]}
            </button>
          ))}
        </div>
        <span className="demo">{ui.demo}</span>
      </div>

      <main className={"stage" + (flip ? " flip" : "")}>
        <div className="stage-in" key={role + "-" + current + "-" + lang}>
          <Page lang={lang} role={role} />
        </div>
      </main>

      <div className={"assistant" + (open ? " open" : "")}>
        <button type="button" className="grip" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className="spark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="peek">{q}</span>
          <span className="chev" aria-hidden="true">
            {open ? "⌄" : "⌃"}
          </span>
        </button>
        <div className="sheet">
          <div className="sheet-in">
            <div className="bubble q">{q}</div>
            <div className="bubble a">{a}</div>
            <div className="hint">{ui.assistant}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

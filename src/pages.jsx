import React from "react"
import { OVERVIEW, RESULTS, EXAMS, INBOX, SCHEDULE, MONEY } from "./data.js"
import { UI } from "./i18n.js"

// Renders *marked* text with the yellow marker highlight.
export function em(text) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part
  )
}

function SideList({ title, rows }) {
  return (
    <div className="side-list">
      <h3>{title}</h3>
      {rows.map(([a, b]) => (
        <div className="rw" key={a}>
          <span>{a}</span>
          <span>{b}</span>
        </div>
      ))}
    </div>
  )
}

function Stamp({ top, bottom }) {
  return (
    <div className="stamp">
      <small>{top}</small>
      <b>EduPulse</b>
      <small>{bottom}</small>
    </div>
  )
}

export function Overview({ lang, role }) {
  const d = OVERVIEW[role][lang]
  const ui = UI[lang]
  return (
    <div className="page">
      <div className="ov-top">
        <div className="numeral">
          {d.num}
          {d.sup && <sup>%</sup>}
        </div>
        <div className="card">
          <h3>{d.reg}</h3>
          <table className="ruled">
            <tbody>
              {d.rows.map(([a, b, c], i) => (
                <tr key={a} className="sr" style={{ animationDelay: i * 45 + "ms" }}>
                  <td>{a}</td>
                  <td className={"num " + c}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ov-mid">
        <p className="cap">{em(d.cap)}</p>
        <svg className="ecg" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="ecgline"
            d="M0 90 H260 l16 -8 16 8 H420 l24 -70 28 132 22 -86 18 24 H640 l12 -8 12 8 H1000"
            fill="none"
            stroke="#C8321E"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="ov-bottom">
        <div className="note">
          <h4>{ui.assistantNote}</h4>
          <p>{d.note}</p>
        </div>
        <SideList title={d.tab} rows={d.tabs} />
        <Stamp top={d.stamp[0]} bottom={d.stamp[1]} />
      </div>
    </div>
  )
}

export function Results({ lang }) {
  const d = RESULTS[lang]
  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">{d.kicker}</div>
        <h1>{d.h1}</h1>
        <p className="deck">{d.deck}</p>
      </div>
      <div className="two-col">
        <div>
          <div className="stats">
            {d.stats.map(([v, l]) => (
              <div key={l}>
                <b>{v}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>
          <div className="bars">
            {d.subs.map(([nm, mk, pct, lo], i) => (
              <div className={"brow sr" + (lo ? " lo" : "")} key={nm} style={{ animationDelay: i * 50 + "ms" }}>
                <span className="bname">{nm}</span>
                <span className="track">
                  <i style={{ width: pct + "%" }} />
                </span>
                <span className="bmark">{mk}</span>
              </div>
            ))}
          </div>
          <div className="callout">
            <b>{d.call[0]}</b>
            <p>{d.call[1]}</p>
          </div>
        </div>
        <SideList title={d.sideTitle} rows={d.side} />
      </div>
    </div>
  )
}

export function Exams({ lang }) {
  const d = EXAMS[lang]
  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">{d.kicker}</div>
        <h1>{d.h1}</h1>
        <p className="deck">{d.deck}</p>
      </div>
      <div className="two-col">
        <div>
          <div className="qlist">
            {d.qs.map(([n, t, m], i) => (
              <div className="qrow sr" key={n} style={{ animationDelay: i * 50 + "ms" }}>
                <b>{n}</b>
                <span>{t}</span>
                <span className="qmark">{m}</span>
              </div>
            ))}
          </div>
          <div className="btns">
            {d.btns.map(([label, on]) => (
              <button className={"btn" + (on ? " on" : "")} key={label} type="button">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="sheet">
            <h5>{d.sheetTitle}</h5>
            <p className="sheet-sub">{d.sheetSub}</p>
            {d.sheetLines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <SideList title={d.sideTitle} rows={d.side} />
        </div>
      </div>
    </div>
  )
}

export function Inbox({ lang }) {
  const d = INBOX[lang]
  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">{d.kicker}</div>
        <h1>{d.h1}</h1>
        <p className="deck">{d.deck}</p>
      </div>
      <div className="two-col">
        <div>
          <div className="chips">
            {d.chips.map(([label, on]) => (
              <span className={"chip" + (on ? " on" : "")} key={label}>
                {label}
              </span>
            ))}
          </div>
          {d.msgs.map(([av, nm, tx, mt, tag], i) => (
            <div className="msg sr" key={nm + mt + tx.slice(0, 8)} style={{ animationDelay: i * 50 + "ms" }}>
              <span className="av">{av}</span>
              <span className="tx">
                <b>{nm}</b>
                {tx}
              </span>
              {tag ? <span className="tag">{tag}</span> : null}
              <span className="mt">{mt}</span>
            </div>
          ))}
        </div>
        <SideList title={d.sideTitle} rows={d.side} />
      </div>
    </div>
  )
}

function QR({ seed = 7, n = 21 }) {
  const cells = []
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let on = (r * 7919 + c * 104729 + seed * 37) % 97 % 3 === 0
      for (const [fr, fc] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
        if (r >= fr && r < fr + 7 && c >= fc && c < fc + 7) {
          const edge = r === fr || r === fr + 6 || c === fc || c === fc + 6
          const inner = r >= fr + 2 && r <= fr + 4 && c >= fc + 2 && c <= fc + 4
          on = edge || inner
        }
      }
      cells.push(<i key={r + "-" + c} className={on ? "b" : ""} />)
    }
  }
  return <div className="qr">{cells}</div>
}

export function Schedule({ lang }) {
  const d = SCHEDULE[lang]
  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">{d.kicker}</div>
        <h1>{d.h1}</h1>
        <p className="deck">{d.deck}</p>
      </div>
      <div className="two-col wide-left">
        <table className="tt">
          <thead>
            <tr>
              <th className="hd">{d.periodHead}</th>
              {d.days.map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.periods.map(([p, cells]) => (
              <tr key={p}>
                <td className="hd">{p}</td>
                {cells.map((cell, i) => (
                  <td key={i}>{cell ? (<><b>{cell[0]}</b><span>{cell[1]}</span></>) : null}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <SideList title={d.sideTitle} rows={d.side} />
          <div className="qrbox">
            <QR />
            <div>
              <b>{d.qrCaption}</b>
              <span>{d.qrSub}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Money({ lang }) {
  const d = MONEY[lang]
  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">{d.kicker}</div>
        <h1>{d.h1}</h1>
        <p className="deck">{d.deck}</p>
      </div>
      <div className="stats">
        {d.stats.map(([v, l]) => (
          <div key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <div className="two-col">
        <div className="barchart">
          {d.months.map(([h, label]) => (
            <div key={label} style={{ height: h + "%" }}>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <SideList title={d.sideTitle} rows={d.side} />
      </div>
      <div className="tiers">
        {d.tiers.map(([nm, pr, feats, on], i) => (
          <div className={"tier sr" + (on ? " on" : "")} key={nm} style={{ animationDelay: i * 60 + "ms" }}>
            <h5>{nm}</h5>
            <b>{pr}</b>
            <p>{feats}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export const PAGES = {
  overview: Overview,
  results: Results,
  exams: Exams,
  inbox: Inbox,
  schedule: Schedule,
  money: Money,
}

export function assistant(lang, role, page) {
  const src = page === "overview" ? OVERVIEW[role][lang] : (page === "results" ? RESULTS[lang] : page === "exams" ? EXAMS[lang] : page === "inbox" ? INBOX[lang] : page === "schedule" ? SCHEDULE[lang] : MONEY[lang])
  return { q: src.q, a: src.a }
}

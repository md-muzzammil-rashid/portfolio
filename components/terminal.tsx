"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import { Copy, Check } from "lucide-react"

export const developerInfo = `{
  "developer": {
    "name": "Md. Muzzammil Rashid",
    "role": "Backend Engineer",
    "location": "Bangalore, Karnataka",
    "experience": "2+ Year",
    "status": "software_engineer_at_codingal",
    "specialties": [
      "Django",
      "Celery",
      "Node.js",
      "Spring Boot",
      "GoLang",
      "MongoDB",
      "React.js",
      "React Native"
    ],
    "contact": {
      "email": "mdmuzzammilrashid@gmail.com",
      "linkedin": "linkedin.com/in/md-muzzammil-rashid",
      "github": "github.com/md-muzzammil-rashid",
      "leetcode": "leetcode.com/u/md-muzzammil-rashid"
    },
    "current_focus": [
      "Scaling backend notifications & distributed systems at Codingal",
      "Optimizing Celery & Django automation workflows",
      "Database query tuning & ETL pipeline analytics",
      "Exploring fintech: payments, ledgers and idempotent APIs"
    ],
    "languages": {
      "Python": "advanced",
      "GoLang": "advanced",
      "Java": "advanced",
      "JavaScript": "advanced",
      "TypeScript": "intermediate",
      "C/C++": "intermediate",
      "SQL": "intermediate"
    },
    "tools": [
      "VS Code",
      "Git",
      "Spring Tool Suite",
      "Postman",
      "MongoDB Compass",
      "Figma"
    ],
    "last_updated": "2026-05-25T02:15:00+05:30"
  }
}`

const projectList = [
  "Construction Workflow Automation Platform  May 2025",
  "AI Notes & Video Course Generator          May 2025",
  "WanderBuddy: Traveling Application         Feb 2025",
  "Portfolio & Resume Generator               Nov 2024",
  "Restaurant Management POS Software         Jul 2024",
  "Personal Expense Tracker                   Jan 2025",
]

const links: Record<string, string> = {
  github: "https://github.com/md-muzzammil-rashid",
  linkedin: "https://linkedin.com/in/md-muzzammil-rashid",
  leetcode: "https://leetcode.com/u/md-muzzammil-rashid",
}

const commands = ["help", "whoami", "cat profile.json", "ls projects", "ls skills", "open github", "open linkedin", "open leetcode", "cv", "contact", "clear"]
const chips = ["whoami", "cat profile.json", "ls projects", "open github", "cv", "contact"]

type Entry = { id: number; cmd?: string; out?: ReactNode; json?: boolean; err?: boolean }

const whoami = (
  <>
    <span className="tok-key">Md Muzzammil Rashid</span>
    {"\nSoftware Engineer at Codingal (YC W21)\nBackend engineer, Bangalore, Karnataka\n2+ years shipping Django, Celery, Node.js and Go in production"}
  </>
)

// Function to colorize JSON syntax
const colorizeJSON = (text: string) => {
  return text
    .replace(/"([^"]+)":/g, '<span class="tok-key">"$1"</span>:')
    .replace(/: "([^"]+)"/g, ': <span class="tok-str">"$1"</span>')
    .replace(/([\[\]{},])/g, '<span class="tok-punct">$1</span>')
}

export function Terminal({ onDownload }: { onDownload: () => void }) {
  const [copied, setCopied] = useState(false)
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, cmd: "whoami", out: whoami }, { id: 1, out: "Type help, or pick a command below." }])
  const [typing, setTyping] = useState<{ id: number; len: number } | null>(null)
  const [value, setValue] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const nextId = useRef(2)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!typing) return
    const timer = setInterval(() => {
      setTyping((t) => {
        if (!t) return t
        const len = t.len + 14
        if (len >= developerInfo.length) {
          clearInterval(timer)
          return null
        }
        return { ...t, len }
      })
    }, 16)
    return () => clearInterval(timer)
  }, [typing?.id])

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [entries, typing])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(developerInfo)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ")
    if (!cmd) return
    setHistory((h) => [cmd, ...h])
    setCursor(-1)
    setValue("")
    if (cmd === "clear") {
      setEntries([])
      setTyping(null)
      return
    }
    const id = nextId.current++
    let entry: Entry = { id, cmd }
    if (cmd === "help") entry.out = "Commands:\n  " + commands.join("\n  ")
    else if (cmd === "whoami") entry.out = whoami
    else if (cmd === "cat profile.json" || cmd === "cat developer-profile.json") {
      entry.json = true
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      setTyping(still ? null : { id, len: 0 })
    } else if (cmd === "ls projects") {
      entry.out = (
        <>
          {projectList.join("\n")}
          {"\n"}
          <button type="button" className="console-link" onClick={() => scrollTo("projects")}>
            Open the project gallery
          </button>
        </>
      )
    } else if (cmd === "ls skills") entry.out = "Python  Django  Celery  Node.js  Spring Boot  Java  GoLang\nRabbitMQ  Kafka  Redis  MongoDB  SQL  React.js  React Native"
    else if (cmd.startsWith("open ") && links[cmd.slice(5)]) {
      window.open(links[cmd.slice(5)], "_blank", "noopener,noreferrer")
      entry.out = `Opening ${links[cmd.slice(5)]} in a new tab`
    } else if (cmd === "cv") {
      onDownload()
      entry.out = "Downloading Md_Muzzammil_Rashid__916200546409.pdf"
    } else if (cmd === "contact" || cmd === "hire") {
      scrollTo("contact")
      entry.out = "Opening the contact channel"
    } else entry = { id, cmd, out: `command not found: ${cmd}. Type help for the list.`, err: true }
    setEntries((e) => [...e, entry])
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") run(value)
    else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault()
      const c = Math.min(cursor + 1, history.length - 1)
      setCursor(c)
      setValue(history[c])
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      const c = cursor - 1
      setCursor(Math.max(c, -1))
      setValue(c < 0 ? "" : history[c])
    } else if (e.key === "Tab" && value) {
      const match = commands.find((c) => c.startsWith(value.toLowerCase()))
      if (match) {
        e.preventDefault()
        setValue(match)
      }
    }
  }

  return (
    <div className="console" onClick={(e) => (e.target as HTMLElement).closest("button, a") || inputRef.current?.focus({ preventScroll: true })}>
      <div className="console-bar">
        <span className="console-title">mr@flightdeck: ~/profile</span>
        <button type="button" onClick={copyToClipboard} className="console-copy" aria-label="Copy profile JSON">
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span>{copied ? "Copied" : "Copy JSON"}</span>
        </button>
      </div>

      <div className="console-body" ref={bodyRef} aria-live="polite">
        {entries.map((entry) => (
          <div key={entry.id} className="console-entry">
            {entry.cmd && (
              <div className="console-cmd">
                <span className="console-prompt">$</span> {entry.cmd}
              </div>
            )}
            {entry.json ? (
              <pre
                className="console-out"
                dangerouslySetInnerHTML={{
                  __html: colorizeJSON(typing?.id === entry.id ? developerInfo.slice(0, typing.len) : developerInfo),
                }}
              />
            ) : (
              entry.out && <pre className={entry.err ? "console-out console-err" : "console-out"}>{entry.out}</pre>
            )}
          </div>
        ))}
        <label className="console-input">
          <span className="console-prompt">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Console command, type help for the list"
            placeholder="type a command"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
      </div>

      <div className="console-chips">
        {chips.map((c) => (
          <button key={c} type="button" className="chip chip-btn" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

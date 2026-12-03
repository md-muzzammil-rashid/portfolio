"use client"

import { useState } from "react"
import { Code, Database, Cloud, Smartphone, Globe, Wrench } from "lucide-react"

export function Skills() {
  const [query, setQuery] = useState("")
  const skillCategories = [
    {
      icon: Database,
      title: "Backend & Database",
      skills: ["Django", "Node.js", "Express.js", "Spring Boot", "Celery", "MySQL", "MongoDB", "Redis", "RESTful APIs"],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["AWS (S3)", "Firebase", "Git", "GitHub", "WebSocket", "RabbitMQ", "Kafka", "Microservices"],
    },
    {
      icon: Code,
      title: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "GoLang", "C++", "C", "SQL"],
    },
    {
      icon: Globe,
      title: "Frontend Development",
      skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Redux", "React Query"],
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      skills: ["React Native", "NativeWind CSS", "Mobile UI/UX", "Cross-platform Development"],
    },
    {
      icon: Wrench,
      title: "Tools & Technologies",
      skills: ["VS Code", "Eclipse", "Spring Tool Suite", "Git Bash", "Puppeteer", "JWT"],
    },
  ]

  const achievements = [
    {
      label: "LeetCode Rating",
      value: "1780+",
      description: "Top 10% globally",
    },
    {
      label: "Problems Solved",
      value: "650+",
      description: "90%+ success rate",
    },
    {
      label: "Code Reviews",
      value: "50+",
      description: "Best practices enforced",
    },
    {
      label: "Workshop Attendees",
      value: "50+",
      description: "Students mentored",
    },
  ]

  const q = query.trim().toLowerCase()
  const hit = (skill: string) => !q || skill.toLowerCase().includes(q)

  return (
    <section id="skills" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Stack</h2>
        </div>

        <label className="grep">
          <span className="console-prompt mono">grep</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="filter skills, try react or sql"
            aria-label="Filter skills"
            autoComplete="off"
            spellCheck={false}
          />
        </label>

        <div className="skill-grid">
          {skillCategories.map((category, index) => {
            const any = category.skills.some(hit)
            return (
              <article key={index} className="panel skill-card" data-dim={any ? undefined : "true"}>
                <h3 className="skill-title">
                  <category.icon aria-hidden="true" />
                  {category.title}
                </h3>
                <ul className="chip-list">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className={q && hit(skill) ? "chip chip-accent" : "chip"} data-dim={hit(skill) ? undefined : "true"}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="sub-head">
          <h3 className="sec-title sec-title-s">Achievements & Recognition</h3>
        </div>
        <dl className="readout readout-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="readout-cell">
              <dt>{achievement.label}</dt>
              <dd className="num">{achievement.value}</dd>
              <dd className="readout-note">{achievement.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

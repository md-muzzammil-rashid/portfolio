"use client"

import { useState } from "react"
import { SystemGraph } from "@/components/system-graph"

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  const technologies = [
    {
      name: "Node.js",
      category: "backend",
      level: 92,
      description: "Server-side JavaScript",
    },
    {
      name: "Django",
      category: "backend",
      level: 91,
      description: "Secure and scalable Python web framework",
    },
    {
      name: "Celery",
      category: "backend",
      level: 88,
      description: "Distributed asynchronous task queue",
    },
    {
      name: "Go",
      category: "backend",
      level: 85,
      description: "Concurrent services and APIs",
    },
    {
      name: "Spring Boot",
      category: "backend",
      level: 82,
      description: "Java microservices and REST APIs",
    },
    {
      name: "RabbitMQ",
      category: "messaging",
      level: 80,
      description: "Message broker for async work",
    },
    {
      name: "Kafka",
      category: "messaging",
      level: 72,
      description: "Event streaming between services",
    },
    {
      name: "Express.js",
      category: "backend",
      level: 89,
      description: "Web application framework",
    },
    {
      name: "MongoDB",
      category: "database",
      level: 85,
      description: "NoSQL database",
    },
    {
      name: "MySQL",
      category: "database",
      level: 86,
      description: "Relational database management system",
    },
    {
      name: "Redis",
      category: "database",
      level: 78,
      description: "In-memory data structure store & cache",
    },
    {
      name: "Docker",
      category: "devops",
      level: 70,
      description: "Containerization platform",
    },
    {
      name: "AWS",
      category: "cloud",
      level: 78,
      description: "Cloud computing services",
    },
    {
      name: "Java",
      category: "language",
      level: 85,
      description: "Typed backend services",
    },
    {
      name: "TypeScript",
      category: "language",
      level: 88,
      description: "Type-safe JavaScript",
    },
    {
      name: "Python",
      category: "language",
      level: 93,
      description: "Advanced automation, scripting & backend development",
    },
    {
      name: "React",
      category: "frontend",
      level: 95,
      description: "Building dynamic UIs",
    },
    {
      name: "Next.js",
      category: "frontend",
      level: 90,
      description: "Full-stack React framework",
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      level: 93,
      description: "Utility-first CSS",
    },
    {
      name: "React Native",
      category: "mobile",
      level: 87,
      description: "Cross-platform mobile",
    },
  ]

  const categories = [
    { id: "all", label: "All Technologies", count: technologies.length },
    { id: "backend", label: "Backend", count: technologies.filter((t) => t.category === "backend").length },
    { id: "messaging", label: "Messaging", count: technologies.filter((t) => t.category === "messaging").length },
    { id: "database", label: "Database", count: technologies.filter((t) => t.category === "database").length },
    { id: "devops", label: "DevOps", count: technologies.filter((t) => t.category === "devops").length },
    { id: "cloud", label: "Cloud", count: technologies.filter((t) => t.category === "cloud").length },
    { id: "language", label: "Languages", count: technologies.filter((t) => t.category === "language").length },
    { id: "frontend", label: "Frontend", count: technologies.filter((t) => t.category === "frontend").length },
    { id: "mobile", label: "Mobile", count: technologies.filter((t) => t.category === "mobile").length },
  ]

  const filteredTechnologies =
    selectedCategory === "all" ? technologies : technologies.filter((tech) => tech.category === selectedCategory)

  const activeName = hoveredTech ?? filteredTechnologies[0]?.name
  const active = technologies.find((t) => t.name === activeName)
  const shown = (tech: { category: string }) => selectedCategory === "all" || tech.category === selectedCategory

  return (
    <section id="systems" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Systems</h2>
          <p className="sec-lead">My stack as one running system: API and workers in the middle, data stores right, infrastructure underneath. Hover a node or a row.</p>
        </div>

        <div className="chip-list tech-filter" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className="chip chip-btn"
              aria-pressed={selectedCategory === category.id}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>

        <div className="tech-grid">
          <figure className="system" aria-label="3D map of the stack as a running system: client, API and workers, data stores and infrastructure">
            <SystemGraph
              techs={technologies}
              active={activeName}
              shown={technologies.filter(shown).map((t) => t.name)}
              onHover={setHoveredTech}
            />
            <figcaption className="system-cap">Drag to rotate. Packets show calls between services.</figcaption>
          </figure>

          <div className="tech-side">
            {active && (
              <div className="tech-readout" aria-live="polite">
                <span className="tech-readout-name">{active.name}</span>
                <span className="tech-readout-level num">{active.level}%</span>
                <p className="card-text">{active.description}</p>
              </div>
            )}
            <ul className="bars">
              {filteredTechnologies.map((tech) => (
                <li key={tech.name}>
                  <button
                    type="button"
                    className="bar"
                    aria-pressed={tech.name === activeName}
                    onMouseEnter={() => setHoveredTech(tech.name)}
                    onFocus={() => setHoveredTech(tech.name)}
                    onClick={() => setHoveredTech(tech.name)}
                  >
                    <span className="bar-name">{tech.name}</span>
                    <span className="bar-track">
                      <span className="bar-fill" style={{ transform: `scaleX(${tech.level / 100})` }} />
                    </span>
                    <span className="bar-level num">{tech.level}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

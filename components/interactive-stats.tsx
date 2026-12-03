"use client"

import { useState, useEffect } from "react"
import { Code, Users, Award, TrendingUp, Coffee, Clock, Star, Zap } from "lucide-react"

export function InteractiveStats() {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null)
  const [animatedValues, setAnimatedValues] = useState<number[] | null>(null)

  const stats = [
    {
      icon: Code,
      label: "Lines of Code",
      value: 1000000,
      suffix: "+",
      description: "Written across all projects",
    },
    {
      icon: Users,
      label: "Happy Users",
      value: 50000,
      suffix: "+",
      description: "Served by my applications",
    },
    {
      icon: Award,
      label: "LeetCode Rating",
      value: 1780,
      suffix: "+",
      description: "Top 10% globally",
    },
    {
      icon: TrendingUp,
      label: "Performance Boost",
      value: 40,
      suffix: "%",
      description: "Average improvement",
    },
    {
      icon: Coffee,
      label: "Cups of Coffee",
      value: 5000,
      suffix: "+",
      description: "Fuel for coding sessions",
    },
    {
      icon: Clock,
      label: "Hours Coded",
      value: 10000,
      suffix: "+",
      description: "Dedicated to development",
    },
    {
      icon: Star,
      label: "GitHub Stars",
      value: 150,
      suffix: "+",
      description: "Across all repositories",
    },
    {
      icon: Zap,
      label: "Projects Deployed",
      value: 30,
      suffix: "+",
      description: "Live and running",
    },
  ]

  useEffect(() => {
    const animateValues = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      stats.forEach((stat, index) => {
        let current = 0
        const increment = stat.value / 50
        const timer = setInterval(() => {
          current += increment
          if (current >= stat.value) {
            current = stat.value
            clearInterval(timer)
          }
          setAnimatedValues((prev) => {
            const newValues = prev ? [...prev] : stats.map(() => 0)
            newValues[index] = Math.floor(current)
            return newValues
          })
        }, 30)
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateValues()
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    const element = document.getElementById("interactive-stats")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="interactive-stats" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Telemetry</h2>
        </div>

        <dl className="telemetry">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="telemetry-cell"
              data-active={hoveredStat === index ? "true" : undefined}
              onMouseEnter={() => setHoveredStat(index)}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <dt>
                <stat.icon aria-hidden="true" />
                {stat.label}
              </dt>
              <dd className="telemetry-value num">
                {(animatedValues?.[index] ?? stat.value).toLocaleString("en-US")}
                {stat.suffix}
              </dd>
              <dd className="readout-note">{stat.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

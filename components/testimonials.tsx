"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from "lucide-react"

export function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

const testimonials = [
  {
    name: "Nayanjeet Roy",
    role: "Co-Founder",
    company: "HelloGrowing Pvt. Ltd.",
    image: "/placeholder.svg?height=80&width=80&text=SJ",
    rating: 5,
    text: "Muzzammil did an amazing job building our course platform. Everything works smoothly and it’s really easy to manage courses now. He’s reliable and knows his stuff.",
    project: "HelloGrowing",
  },
  {
    name: "Rahul K.",
    role: "Student",
    company: "EduTech Solutions",
    image: "/placeholder.svg?height=80&width=80&text=DC",
    rating: 5,
    text: "The platform Muzzammil built saved me so much time. The AI notes and videos are super helpful and easy to use. He really gets what students need.",
    project: "AI Course Generator",
  },
  {
    name: "Zeeshan Mirza",
    role: "Director",
    company: "Khan Academy Ranchi",
    image: "/placeholder.svg?height=80&width=80&text=ER",
    rating: 5,
    text: "He made our website and it’s already helping us get more students. The site is clean, fast, and easy to use. Very happy with his work.",
    project: "Khan Academy Website",
  },
  {
    name: "Vishwanath Ram V",
    role: "National Head",
    company: "CEC Flavours & Fragrances Pvt Ltd",
    image: "/placeholder.svg?height=80&width=80&text=MT",
    rating: 5,
    text: "Muzzammil created a website showing all our products with recipes. It’s simple, easy to use, and already bringing us more leads. Exactly what we needed.",
    project: "Feel CEC",
  },
  {
    name: "Yash Raj",
    role: "Co-Founder",
    company: "OMA Media Pvt Ltd",
    image: "/placeholder.svg?height=80&width=80&text=MT",
    rating: 5,
    text: "He built our portfolio website and it looks great. Easy to use and has already helped us get new clients. Really happy with how it turned out.",
    project: "OMA Media",
  },
]


  useEffect(() => {
    if (paused || hovered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused, hovered])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const t = testimonials[currentTestimonial]

  return (
    <section className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Client Reports</h2>
        </div>

        <div
          className="transmit"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <ol className="transmit-list">
            {testimonials.map((item, index) => (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => setCurrentTestimonial(index)}
                  className="transmit-sender"
                  aria-current={index === currentTestimonial ? "true" : undefined}
                >
                  <span className="transmit-name">{item.name}</span>
                  <span className="transmit-co">{item.company}</span>
                </button>
              </li>
            ))}
          </ol>

          <figure className="panel transmit-body" aria-live={paused || hovered ? "polite" : "off"}>
            <Quote className="transmit-mark" aria-hidden="true" />
            <blockquote key={currentTestimonial} className="transmit-quote">
              “{t.text}”
            </blockquote>
            <figcaption className="transmit-cap">
              <span className="transmit-initials" aria-hidden="true">
                {t.name
                  .split(" ")
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span>
                <span className="transmit-name">{t.name}</span>
                <span className="transmit-co">
                  {t.role}, {t.company}
                </span>
              </span>
              <span className="chip">Project: {t.project}</span>
            </figcaption>

            <div className="transmit-controls">
              <button type="button" className="icon-btn" onClick={prevTestimonial} aria-label="Previous testimonial">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                aria-label={paused ? "Resume rotation" : "Pause rotation"}
              >
                {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              </button>
              <button type="button" className="icon-btn" onClick={nextTestimonial} aria-label="Next testimonial">
                <ChevronRight aria-hidden="true" />
              </button>
              <span className="transmit-count num">
                {currentTestimonial + 1} / {testimonials.length}
              </span>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

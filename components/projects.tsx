"use client"

import { useState } from "react"
import { ExternalLink, Github, Eye, ChevronLeft, ChevronRight, ChevronDown, X } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  function isMobile() {
    if (typeof window !== "undefined") {
  return window.innerWidth <= 768; // you can adjust breakpoint
}
}
  const projects = [
    {
      title: "Construction Workflow Automation Platform",
      description:
        "A scalable construction streamlining app serving 4 key personas, deployed across 10+ active sites with 50+ daily active users.",
      achievements: [
        "Automated 100+ construction tasks per site, reducing manual planning effort by 70%",
        "Developed real-time task progress workflows, increasing execution speed by 45%",
        "Integrated secure multimedia communication system with 90% uptime",
        "Reduced storage bottlenecks by 60% using MongoDB GridFS",
      ],
      technologies: ["MERN Stack", "React Native", "Socket.IO", "MongoDB", "GridFS"],
      metrics: { users: "50+", sites: "10+", efficiency: "70%" },
      date: "May 2025",
      screenshots: [
        "/projects/C0.png",
        "/projects/C1.png",
        "/projects/C2.png",
        "/projects/C3.png",
        "/projects/C4.png",
        "/projects/C5.png",
        "/projects/C6.png",
        "/projects/C7.png",
        "/projects/C8.png",
        "/projects/C9.png",
        "/projects/C10.png",
        "/projects/C11.png",
        "/projects/C12.png",
        "/projects/C13.png",
        "/projects/C14.png",
      ],
    },
    {
      title: "AI Notes & Video Course Generator",
      description:
        "A web platform that generates structured PDF notes and AI-curated video courses based on subject and topic input.",
      achievements: [
        "Implemented topic-wise PDF generation with ReactPDF and OpenAI",
        "Reduced manual note-taking by 90% for 200+ users",
        "Leveraged AI to script and generate video lectures from notes",
        "Increased user retention by 40% through digestible content formats",
      ],
      technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "OpenAI"],
      metrics: { users: "200+", efficiency: "90%", retention: "40%" },
      date: "May 2025",
      screenshots: [
        "/projects/CB1.jpg",
        "/projects/CB2.jpg",
        "/projects/CB3.jpg",
        "/projects/CB4.jpg",
        "/projects/CB5.jpg",
        "/projects/CB6.jpg",
        "/projects/CB7.jpg",
        "/projects/CB8.jpg",
      ],
      github: "https://github.com/md-muzzammil-rashid/career-builder-backend",
      
      
    },
    {
      title: "WanderBuddy: Traveling Application",
      description:
        "A collaborative trip planning app with over 500 users, featuring real-time chat, destination management, and group itinerary coordination.",
      achievements: [
        "Architected and launched with over 500 users",
        "Integrated web scraping with Puppeteer for live travel data from 10+ sites",
        "Added support for packing lists, budget tracking, and traveler community",
        "Increased user engagement by 40% through interactive features",
      ],
      technologies: ["React Native", "Node.js", "Express.js", "MongoDB", "Puppeteer", "WebSocket"],
      metrics: { users: "500+", sites: "10+", engagement: "40%" },
      date: "Feb 2025",
      screenshots: [
        "/projects/WB1.png",
        "/projects/WB2.png",
        "/projects/WB3.png",
        "/projects/WB4.png",
        "/projects/WB5.png",
        "/projects/WB6.png",
        "/projects/WB7.png",
        "/projects/WB8.png",
        "/projects/WB9.png",
        "/projects/WB10.png",
        "/projects/WB11.png",
        "/projects/WB12.png",
        "/projects/WB13.png",
      ],
      github: "https://github.com/md-muzzammil-rashid/wanderbuddy-backend"
    },
    {
      title: "Portfolio & Resume Generator",
      description:
        "A SaaS platform that enables users to generate professional portfolios by uploading resumes, serving 300+ users.",
      achievements: [
        "Engineered a SaaS platform serving 300+ users with zero coding required",
        "Created user dashboard with 5+ customizable templates",
        "Integrated AI-powered resume generation and ATS optimization",
        "Achieved 60% faster portfolio setup time",
      ],
      technologies: ["React", "Tailwind CSS", "MongoDB", "Node.js", "Express.js", "ReactPDF"],
      metrics: { users: "300+", templates: "5+", speed: "60%" },
      date: "Nov 2024",
      screenshots: [
        "/projects/ResumeBuilder1.png",
        "/projects/ResumeBuilder2.png",
        "/projects/ResumeBuilder3.png",
        "/projects/ResumeBuilder4.png",
        "/projects/ResumeBuilder5.png",
        "/projects/ResumeBuilder6.png",
        "/projects/ResumeBuilder7.jpg",
        "/projects/ResumeBuilder8.jpg",
      ],
      github:"https://github.com/md-muzzammil-rashid/career-builder-frontend"
    },
    {
      title: "Restaurant Management POS Software",
      description:
        "A comprehensive Restaurant Management Software with Admin-side features, improving operational efficiency by 45%.",
      achievements: [
        "Improved operational efficiency by 45% through centralized management",
        "Implemented real-time Kitchen Display System, reducing order processing time by 35%",
        "Enhanced security through JWT-based authentication and authorization",
        "Boosted managerial decision-making efficiency by 25%",
      ],
      technologies: ["React", "WebSocket", "Tailwind CSS", "MongoDB", "Node.js", "Express.js"],
      metrics: { efficiency: "45%", processing: "35%", decisions: "25%" },
      date: "Jul 2024",
      screenshots: [
        "/projects/RMS1.png",
        "/projects/RMS2.png",
        "/projects/RMS3.png",
        "/projects/RMS4.png",
        "/projects/RMS5.png",
        "/projects/RMS6.png",
        "/projects/RMS7.png",
        "/projects/RMS8.png",
        "/projects/RMS9.png",
        "/projects/RMS10.png",
      ],
      github: "https://github.com/md-muzzammil-rashid/RMS",
      live: "https://dynebytes.mdmuzzammilrashid.com/"
    },
    {
      title: "Personal Expense Tracker",
      description:
        "A comprehensive expense tracking application with real-time analytics, budget management, and financial insights to help users manage their finances effectively.",
      achievements: [
        "Built intuitive expense categorization system with custom categories and tags",
        "Implemented real-time budget tracking with alerts and notifications",
        "Created interactive charts and analytics dashboard for spending insights",
        "Added recurring expense management and automated transaction categorization",
        "Integrated secure data export/import functionality with multiple formats",
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Chart.js", "JWT Authentication"],
      metrics: { categories: "15+", insights: "Real-time", security: "100%" },
      date: "Jan 2025",
      screenshots: [
        "/projects/ET1.png",
        "/projects/ET2.png",
        "/projects/ET3.png",
        "/projects/ET4.png",
        "/projects/ET5.png",
        "/projects/ET6.png",
        "/projects/ET7.png",
      ],
      github:"https://github.com/md-muzzammil-rashid/exprense-tracker-backend"
    },
  ]

  const openPreview = (projectIndex: number) => {
    setSelectedProject(projectIndex)
    setCurrentImageIndex(0)
  }

  const closePreview = () => {
    setSelectedProject(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    if (selectedProject !== null) {
      setCurrentImageIndex((prev) => (prev === projects[selectedProject].screenshots.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (selectedProject !== null) {
      setCurrentImageIndex((prev) => (prev === 0 ? projects[selectedProject].screenshots.length - 1 : prev - 1))
    }
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  return (
    <section id="projects" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Shipped Builds</h2>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article key={index} className="panel project">
              <div className="project-body">
                <div className="project-top">
                  <h3 className="card-title">{project.title}</h3>
                  <span className="chip mono">{project.date}</span>
                </div>
                <p className="card-text">{project.description}</p>

                <dl className="case-metrics">
                  {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                    <div key={metricIndex}>
                      <dt>{key.charAt(0).toUpperCase() + key.slice(1)}</dt>
                      <dd className="num">{value}</dd>
                    </div>
                  ))}
                </dl>

                <details className="project-notes">
                  <summary>
                    Achievements
                    <ChevronDown aria-hidden="true" />
                  </summary>
                  <ul className="log-list">
                    {project.achievements.map((achievement, achIndex) => (
                      <li key={achIndex}>{achievement}</li>
                    ))}
                  </ul>
                </details>

                <ul className="chip-list">
                  {project.technologies.map((tech, techIndex) => (
                    <li key={techIndex} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.github && (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.open(project.github, "_blank")}>
                      <Github aria-hidden="true" />
                      Code
                    </button>
                  )}
                  {project.screenshots?.length > 0 && (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => openPreview(index)}>
                      <Eye aria-hidden="true" />
                      View screens ({project.screenshots.length})
                    </button>
                  )}
                  {project.live && (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => window.open(project.live, "_blank")}>
                      <ExternalLink aria-hidden="true" />
                      Live Demo
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Preview Dialog */}
        <Dialog open={selectedProject != null} onOpenChange={closePreview}>
          <DialogContent className="viewer w-[94vw] h-[90vh] max-w-none p-0 gap-0 flex flex-col rounded-none border-0">
            <DialogTitle className="visually-hidden">
              {selectedProject != null ? projects[selectedProject].title : "Project preview"}
            </DialogTitle>
            <div className="viewer-bar">
              <span className="viewer-title">
                {selectedProject != null && projects[selectedProject].title}
                <span className="mono">
                  {" "}
                  {currentImageIndex + 1}/{selectedProject != null ? projects[selectedProject].screenshots.length : 0}
                </span>
              </span>
              <button type="button" className="icon-btn" onClick={closePreview} aria-label="Close preview">
                <X aria-hidden="true" />
              </button>
            </div>

            <div className="viewer-stage">
              <button type="button" className="icon-btn viewer-prev" onClick={prevImage} aria-label="Previous screenshot">
                <ChevronLeft aria-hidden="true" />
              </button>
              {selectedProject != null && (
                <Image
                  src={projects[selectedProject].screenshots[currentImageIndex] || "/placeholder.svg"}
                  alt={projects[selectedProject].title || "/placeholder.svg"}
                  fill
                  className="viewer-img"
                  sizes="90vw"
                />
              )}
              <button type="button" className="icon-btn viewer-next" onClick={nextImage} aria-label="Next screenshot">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>

            <div className="viewer-thumbs">
              {selectedProject != null &&
                projects[selectedProject].screenshots.map((image, index) => (
                  <button
                    type="button"
                    key={image + index}
                    className="viewer-thumb"
                    aria-current={currentImageIndex === index ? "true" : undefined}
                    aria-label={`Screenshot ${index + 1}`}
                    onClick={() => goToImage(index)}
                  >
                    <Image src={image || "/placeholder.svg"} alt="" width={64} height={64} />
                  </button>
                ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

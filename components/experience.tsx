import { MapPin, ChevronDown } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Codingal Inc. (YC W21)",
      location: "Bengaluru, Karnataka",
      period: "October 2025 – Present",
      achievements: [
        "Single-threaded owner of the end-to-end notifications system, managing WhatsApp, email, SMS, and Slack alerts for students, teachers, and internal teams at scale",
        "Built and maintained 20+ Celery-scheduled automation workflows, eliminating repetitive Teacher-Ops and Growth tasks and significantly improving operational efficiency",
        "Developed ETL pipelines powering teacher-performance, trial-conversion, and churn analytics dashboards used by internal business teams",
        "Contributed extensively to Blackops, the internal operations platform, by shipping features like Free Trial Teacher Finder, teacher-mapping anomaly detection, continent-aware eligibility rules, and the complete slot-management suite",
        "Engineered AI-powered classroom tools including Smart Class Prep Brief, Ice Breaker, and Student Encouragement using an in-house LLM abstraction layer built on OpenAI and Anthropic models",
        "Integrated and optimized scalable backend services with Celery, Redis, and Django, improving task processing reliability and reducing operational bottlenecks across critical workflows",
      ],
      technologies: [
        "Python",
        "Django",
        "Django REST Framework",
        "Celery",
        "MySQL",
        "Redis",
        "AWS S3",
        "Zoko",
        "SendGrid",
        "Slack API",
        "LeadSquared",
        "OpenAI",
        "Anthropic",
      ],
      status: "current",
    },
    {
      title: "Software Engineer (Contract)",
      company: "Hello Growing Pvt. Ltd.",
      location: "Ranchi, Jharkhand",
      period: "July 2025 – Sept 2025",
      achievements: [
        "Developed a full-fledged Course Management Portal using MERN stack and Next.js, deployed across three separate portals",
        "Built an admin portal for creating and managing courses, uploading video/content assets, and handling user access dynamically",
        "Engineered a student portal with secure authentication, course purchase system, Razorpay integration, and payment history",
        "Implemented a dynamic course landing page system with subdomain support, leveraging Next.js for SEO",
        "Achieved 100% dynamic content delivery, reducing manual work and maintenance by 80%",
      ],
      technologies: ["MERN Stack", "Next.js", "Razorpay", "SEO Optimization", "Subdomain Management"],
      status: "completed",
    },
    {
      title: "Software Developer Engineer",
      company: "Cnear (YoursThatSenior Pvt. Ltd.)",
      location: "Remote, Delhi",
      period: "November 2024 – June 2025",
      achievements: [
        "Spearheaded development of a Placement Management Portal from scratch, now used by 8 colleges, streamlining campus placement workflows for 10K+ students",
        "Engineered and optimized scalable full-stack applications using Next.js, MERN stack, and React Native, improving load times by 40% and increasing user retention by 25%",
        "Led frontend development for a mobile app, achieving a 99.9% crash-free rate and enhancing user satisfaction",
        "Integrated AI-powered features and optimized task processing with RabbitMQ, reducing server response time by 50%",
        "Boosted system efficiency by 35% through database query optimization and caching mechanisms using Redis",
        "Conducted over 50 code reviews, enforcing best practices and maintaining documentation for scalable codebases",
      ],
      technologies: ["Next.js", "React Native", "MERN Stack", "RabbitMQ", "Redis", "AI Integration"],
      status: "completed",
    },
    {
      title: "Software Developer Engineer Intern",
      company: "Feedants Pvt. Ltd.",
      location: "Remote",
      period: "June 2024 – September 2024",
      achievements: [
        "Contributed to a skill-sharing social media app enabling 500+ users to showcase talents via short-form videos, enhancing user engagement through real-time features",
        "Designed and refined 10+ React Native screens, improving video feed load times and reducing crashes by 20%",
        "Created scalable backend APIs using Node.js and Express.js, and streamlined MongoDB schema for efficiency",
        "Integrated AWS S3 for secure video storage, reducing server load and resulting in 25% faster API responses"
      ],
      technologies: ["React Native", "Node.js", "Express.js", "MongoDB", "AWS S3"],
      status: "completed"
    },
    {
      title: "Web Development Lead Executive",
      company: "Google Developer Student Club",
      location: "Ranchi, Jharkhand",
      period: "August 2023 – July 2024",
      achievements: [
        "Directed a team of 8 developers to build and maintain web applications, delivering 100% of milestones on schedule",
        "Organized workshops for 50+ students on React, Node.js, and MongoDB, enhancing their technical skills by 70%",
        "Led multiple web development projects with minimal bugs reported post-deployment",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Team Leadership", "Workshop Organization"],
      status: "completed",
    },
  ]

  return (
    <section id="experience" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Professional Journey</h2>
          <p className="sec-lead">Mission log, newest first. Open an entry for the full record.</p>
        </div>

        <ol className="log">
          {experiences.map((exp, index) => (
            <li key={index}>
              <details className="log-entry" open={index === 0}>
                <summary className="log-summary">
                  <span className="log-period mono">{exp.period}</span>
                  <span className="log-role">
                    <span className="log-title">{exp.title}</span>
                    <span className="log-company">{exp.company}</span>
                  </span>
                  <span className="log-meta">
                    <MapPin aria-hidden="true" />
                    {exp.location}
                    {exp.status === "current" && <span className="chip chip-accent">Current</span>}
                  </span>
                  <ChevronDown className="log-chevron" aria-hidden="true" />
                </summary>
                <div className="log-body">
                  <ul className="log-list">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex}>{achievement}</li>
                    ))}
                  </ul>
                  <ul className="chip-list">
                    {exp.technologies.map((tech, techIndex) => (
                      <li key={techIndex} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

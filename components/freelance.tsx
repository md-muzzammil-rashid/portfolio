"use client"

import {
  Smartphone,
  Database,
  Zap,
  CheckCircle,
  Clock,
  DollarSign,
  Users,
  ArrowRight,
  Star,
  Globe,
  Briefcase,
} from "lucide-react"

export default function Freelancing() {
  const services = [
    {
      icon: <Globe aria-hidden="true" />,
      title: "Full-Stack Web Development",
      description: "Complete web applications using MERN stack, Next.js, and modern frameworks",
      features: [
        "Responsive web applications",
        "RESTful API development",
        "Database design & optimization",
        "Authentication & security",
        "Performance optimization",
      ],
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "Express.js"],
      startingPrice: "$200/₹15000",
      deliveryTime: "2-4 weeks",
    },
    {
      icon: <Smartphone aria-hidden="true" />,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications with React Native for iOS and Android",
      features: [
        "Cross-platform compatibility",
        "Native performance",
        "Push notifications",
        "Offline functionality",
        "App store deployment",
      ],
      technologies: ["React Native", "Expo", "Firebase", "Redux"],
      startingPrice: "$350/₹30000",
      deliveryTime: "3-6 weeks",
    },
    {
      icon: <Database aria-hidden="true" />,
      title: "Backend & API Development",
      description: "Scalable backend systems with robust APIs and database architecture",
      features: [
        "RESTful API design",
        "Database optimization",
        "Real-time features",
        "Third-party integrations",
        "Cloud deployment",
      ],
      technologies: ["Node.js", "Express.js", "MongoDB", "Redis", "WebSocket", "Spring", "GoLang"],
      startingPrice: "$100/₹8000",
      deliveryTime: "1-3 weeks",
    },
    {
      icon: <Zap aria-hidden="true" />,
      title: "AI Integration & Automation",
      description: "AI-powered features and workflow automation to enhance your applications",
      features: [
        "OpenAI API integration",
        "Automated workflows",
        "Data processing pipelines",
        "Smart recommendations",
        "Process optimization",
      ],
      technologies: ["OpenAI", "Python", "RabbitMQ", "AI APIs"],
      startingPrice: "$200/₹15000",
      deliveryTime: "2-5 weeks",
    },
  ]

  const freelanceStats = [
    {
      icon: <Briefcase aria-hidden="true" />,
      value: "15+",
      label: "Projects Completed",
      description: "Successfully delivered projects",
    },
    {
      icon: <Users aria-hidden="true" />,
      value: "12+",
      label: "Happy Clients",
      description: "Satisfied customers worldwide",
    },
    {
      icon: <Star aria-hidden="true" />,
      value: "4.9/5",
      label: "Client Rating",
      description: "Average project rating",
    },
    {
      icon: <Clock aria-hidden="true" />,
      value: "98%",
      label: "On-Time Delivery",
      description: "Projects delivered on schedule",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      rating: 5,
      text: "Muzzammil delivered an exceptional course management portal that exceeded our expectations. His attention to detail and technical expertise is outstanding.",
      project: "Course Management Portal",
    },
    {
      name: "Rajesh Kumar",
      company: "BuildPro Solutions",
      rating: 5,
      text: "The construction workflow app has revolutionized our site management. Muzzammil's solution reduced our manual work by 70% and improved efficiency significantly.",
      project: "Construction Workflow App",
    },
    {
      name: "Emily Chen",
      company: "EduTech Solutions",
      rating: 5,
      text: "Professional, reliable, and incredibly skilled. The AI-powered features he integrated have transformed how our users interact with our platform.",
      project: "AI Notes Generator",
    },
  ]

  const proofOfWorkProjects = {
        fitc: {
      id: "fit-c-platform",
      title: "FIT-C: Gym Management & Engagement SaaS",
      subtitle: "All-in-One Fitness Ecosystem",
      client: "Fit-C",
      status: "Completed",
      badges: ["Completed", "SaaS Platform", "AI Integration"],
      description:
        "Designed and developed a comprehensive gym management and member engagement ecosystem. The platform seamlessly connects gym owners (for space monetization and scheduling), trainers (for gig matching and automated payouts), and members (for class booking and AI-driven coaching).",
      liveUrl: "https://fitcapp.com/",
      metrics: [
        { value: "10-30%", label: "Revenue boost for centers" },
        { value: "AI Coach", label: "Interactive member guidance" },
        { value: "All-in-One", label: "Connected gym ecosystem" },
      ],
      features: [
        "Gym center dashboard for schedule management and membership renewals",
        "Trainer marketplace enabling class booking, automated scheduling, and payouts",
        "Member experience optimized for booking classes, tracking progress, and challenges",
        "AI-powered fitness coaching for personalized guidance and engagement",
        "Fit-C Smart Reports to analyze utilization, cut waste, and discover profits",
      ],
      technologies: ["Next.js", "React Native", "Tailwind CSS", "Node.js", "AI APIs"],
      icon: "FIT-C",
    },
    // courseManagement: {
    //   id: "course-management-portal",
    //   title: "Course Management Portal",
    //   subtitle: "Full-Stack MERN Application",
    //   client: "Hello Growing",
    //   status: "Completed",
    //   badges: ["Completed", "3 Portals"],
    //   description:
    //     "Developed a comprehensive course management system with three separate portals: admin, student, and public landing pages with dynamic subdomain support.",
    //   liveUrl: "https://crypto.hellogrowing.com", // Add your actual project URL
    //   githubUrl: "https://github.com/md-muzzammil-rashid/course-management-portal", // Add your GitHub URL
    //   metrics: [
    //     { value: "100%", label: "Dynamic Content" },
    //     { value: "80%", label: "Reduced Manual Work" },
    //   ],
    //   features: [
    //     "Admin portal for course creation and management",
    //     "Student portal with Razorpay payment integration",
    //     "Dynamic subdomain system (course.client.com)",
    //     "SEO-optimized landing pages with Next.js",
    //     "Secure authentication and user management",
    //   ],
    //   technologies: ["Next.js", "MERN Stack", "Razorpay", "SEO"],
    //   icon: "CMP",
    // },
    CECFeel:{
id: "cec-feel-fmcg",
title: "CEC Feel: FMCG Website",
subtitle: "Next.js Product & Recipes Platform",
client: "CEC Feel",
status: "Completed",
badges: ["Completed", "Catalog", "Recipes"],
description:
"A modern FMCG brand site featuring a structured product catalog, recipe hub, and brand story pages. Emphasis on product discovery, rich media, and SEO (Product/Recipe schema) with lead/contact capture for distributors and retailers.",
liveUrl: "https://feelcec.com", // Use your live domain or subdomain
githubUrl: "https://github.com/md-muzzammil-rashid/cec-feel", // Add your GitHub URL or mark as private
metrics: [
{ value: "2x", label: "Time on recipe pages" },
{ value: ">90", label: "SEO & Accessibility scores" },
{ value: "<100ms", label: "Image LCP with Next/Image" },
],
features: [
"Product catalog with categories, filters, and detail pages",
"Recipe hub with ingredients, steps, and product tags",
"Nutrition facts and allergen info blocks",
"Distributor/Retailer inquiry forms (spam‑safe)",
"Brand story, quality standards, and certifications",
"Store/where‑to‑buy section with external links",
"Structured data for Product and Recipe schema",
"Sitemap, robots, and dynamic OG for sharing",
],
technologies: ["Next.js", "React", "Tailwind CSS", "Next/Image", "SEO"],
icon: "CEC",
},
OMAMedia:{
id: "oma-media-website",
title: "OMA Media: Digital Marketing Agency",
subtitle: "Next.js Marketing Site",
client: "OMA Media",
status: "Completed",
badges: ["Completed", "Lead Gen", "Case Studies"],
description:
"Designed and developed a conversion‑optimized agency website with service pages, dynamic case‑study portfolio, pricing/packaging sections, and multiple lead capture points. Built with Next.js for performance, ISR for fast updates, and API routes for secure form handling.",
liveUrl: "https://oma-media.vercel.app/", // Add your actual live URL
githubUrl: "https://github.com/md-muzzammil-rashid/oma-media-website", // Add your GitHub URL
metrics: [
{ value: ">95", label: "Lighthouse Performance" },
{ value: "~3x", label: "Increase in inbound leads" },
{ value: "<1s", label: "TTFB on Vercel (average)" },
],
features: [
"Service pages with comparison tables and FAQs",
"Portfolio/case studies with results and process",
"Sticky contact bar + multi‑step lead forms",
"Testimonials, partners, and awards sections",
"Blog for SEO with category/tag filters",
"Calendar/CTA integration for discovery calls",
"API routes for form submissions + email/webhook",
"Image optimization and ISR for content updates",
],
technologies: ["Next.js", "React", "Tailwind CSS", "API Routes", "Vercel"],
icon: "OMA",
},
    khanAcademyRanchi: {
id: "khan-academy-ranchi",
title: "Khan Academy Ranchi",
subtitle: "Coaching Institute Website",
client: "Khan Academy Ranchi",
status: "Completed",
badges: ["Completed", "SEO Top-10", "Lead Gen"],
description:
"Built a fast, SEO-focused coaching website with dedicated pages for institute overview, mentors, gallery, courses, admissions, FAQs, and contact. Implemented lead capture forms with validation and spam protection, and optimized on-page SEO (meta tags, OG/Twitter, sitemap, robots, schema.org).",
liveUrl: "https://www.khanacademyranchi.com", // Add your actual live URL
githubUrl: "https://github.com/md-muzzammil-rashid/khan-academy-ranchi", // Add your GitHub URL or mark as private
metrics: [
{ value: "1st Page", label: "Google for target queries" },
{ value: "45%+", label: "Form submit rate on paid traffic" },
{ value: ">90", label: "Lighthouse SEO Score" },
],
features: [
"Hero with clear CTA and inquiry form",
"Mentor/Faculty profiles with experience & subjects",
"Courses page with syllabus, batches, and fee inquiry",
"Admissions + downloadable brochure",
"Image gallery and student testimonials",
"Blog/updates for results & announcements",
"On-page SEO + schema for LocalBusiness, Course, and FAQ",
"Analytics + events for form submissions",
],
technologies: ["HTML", "CSS", "JavaScript", "Schema.org", "On‑page SEO"],
icon: "KA"
},

    // constructionWorkflow: {
    //   id: "construction-workflow-app",
    //   title: "Construction Workflow",
    //   subtitle: "Automation Platform",
    //   client: "BuildPro Solutions",
    //   status: "Live",
    //   badges: ["Live", "Multi-Platform"],
    //   description:
    //     "Built a comprehensive construction workflow automation platform serving multiple personas across 10+ active construction sites.",
    //   liveUrl: "https://buildpro-workflow.com", // Add your actual project URL
    //   githubUrl: "https://github.com/md-muzzammil-rashid/construction-workflow", // Add your GitHub URL
    //   metrics: [
    //     { value: "10+", label: "Active Sites" },
    //     { value: "50+", label: "Daily Users" },
    //     { value: "70%", label: "Efficiency Gain" },
    //   ],
    //   features: [
    //     "Real-time task workflows with Socket.IO",
    //     "MongoDB GridFS for multimedia storage",
    //     "Automated task chains based on construction logic",
    //     "90% uptime across unstable network conditions",
    //     "Real-time inventory tracking and management",
    //   ],
    //   technologies: ["React Native", "MERN Stack", "Socket.IO", "GridFS", "MongoDB"],
    //   icon: "CWA",
    // },
    // aiNotesGenerator: {
    //   id: "ai-notes-generator",
    //   title: "AI Notes Generator",
    //   subtitle: "Educational Platform",
    //   client: "EduTech Solutions",
    //   status: "Active",
    //   badges: ["Active", "AI-Powered"],
    //   description:
    //     "Created an AI-powered platform that generates structured PDF notes and video courses, serving 200+ students with automated content creation.",
    //   liveUrl: "https://ai-notes-generator.com", // Add your actual project URL
    //   githubUrl: "https://github.com/md-muzzammil-rashid/ai-notes-generator", // Add your GitHub URL
    //   metrics: [
    //     { value: "200+", label: "Active Users" },
    //     { value: "90%", label: "Time Saved" },
    //   ],
    //   features: [
    //     "OpenAI-powered content generation",
    //     "Automated PDF creation with ReactPDF",
    //     "AI-scripted video lecture generation",
    //     "Topic-wise content organization",
    //     "40% increase in user retention",
    //   ],
    //   technologies: ["React", "OpenAI", "ReactPDF", "Node.js", "MongoDB"],
    //   icon: "AI",
    // },
    // restaurantPOS: {
    //   id: "restaurant-pos-system",
    //   title: "Restaurant POS",
    //   subtitle: "Management System",
    //   client: "FoodChain Restaurants",
    //   status: "Deployed",
    //   badges: ["Deployed", "Real-time"],
    //   description:
    //     "Developed a comprehensive restaurant management POS system with real-time kitchen display and business analytics.",
    //   liveUrl: "https://restaurant-pos-demo.com", // Add your actual project URL
    //   githubUrl: "https://github.com/md-muzzammil-rashid/restaurant-pos", // Add your GitHub URL
    //   metrics: [
    //     { value: "45%", label: "Efficiency Up" },
    //     { value: "35%", label: "Faster Orders" },
    //     { value: "100%", label: "Secure" },
    //   ],
    //   features: [
    //     "Real-time kitchen display system",
    //     "JWT-based authentication & authorization",
    //     "Receipt printing and order tracking",
    //     "Business insights and analytics",
    //     "Category and product management",
    //   ],
    //   technologies: ["React", "WebSocket", "MongoDB", "Express.js", "JWT"],
    //   icon: "POS",
    // },
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="freelancing" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Freelancing Services</h2>
          <p className="sec-lead">
            I offer comprehensive freelancing services to help businesses build scalable, modern applications. From
            concept to deployment, I deliver high-quality solutions tailored to your needs.
          </p>
        </div>

        <dl className="readout readout-4">
          {freelanceStats.map((stat, index) => (
            <div key={index} className="readout-cell">
              <dt>{stat.label}</dt>
              <dd className="num">{stat.value}</dd>
              <dd className="readout-note">{stat.description}</dd>
            </div>
          ))}
        </dl>

        <div className="service-grid">
          {services.map((service, index) => (
            <article key={index} className="panel service">
              <div className="service-head">
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
                <div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                </div>
              </div>
              <h4 className="mini-head">What’s included</h4>
              <ul className="tick-list">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>
                    <CheckCircle aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ul className="chip-list">
                {service.technologies.map((tech, techIndex) => (
                  <li key={techIndex} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="service-foot">
                <span className="service-time">
                  <Clock aria-hidden="true" />
                  {service.deliveryTime}
                </span>
                <button type="button" onClick={scrollToContact} className="btn btn-ghost btn-sm">
                  Contact
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="sec-head case-head">
          <h3 className="sec-title">Proof of Work</h3>
          <p className="sec-lead">Real projects, real results. Here are detailed case studies of my recent freelance work.</p>
        </div>

        <div className="case-list">
          {Object.values(proofOfWorkProjects).map((project) => (
            <article key={project.id} className="case">
              <div className="case-id">
                <span className="case-mark">{project.icon}</span>
                <h4 className="card-title">{project.title}</h4>
                <p className="card-text">{project.subtitle}</p>
                <ul className="chip-list">
                  {project.badges.map((badge, badgeIndex) => (
                    <li key={badgeIndex} className={badgeIndex === 0 ? "chip chip-accent" : "chip"}>
                      {badge}
                    </li>
                  ))}
                </ul>
                {project.liveUrl && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.open(project.liveUrl, "_blank")}>
                    <Globe aria-hidden="true" />
                    Live
                  </button>
                )}
              </div>
              <div className="case-body">
                <p className="card-text">
                  <span className="case-client">Client: {project.client}.</span> {project.description}
                </p>
                <dl className="case-metrics">
                  {project.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex}>
                      <dt>{metric.label}</dt>
                      <dd className="num">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
                <h5 className="mini-head">Key features delivered</h5>
                <ul className="tick-list tick-list-s">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <CheckCircle aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ul className="chip-list">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="terms">
          <div className="terms-copy">
            <h3 className="card-title">Verified Results & Client Satisfaction</h3>
            <p className="card-text">
              All projects include detailed documentation, source code delivery, deployment assistance, and 30-day
              post-launch support.
            </p>
          </div>
          <dl className="readout readout-4">
            {[
              ["100%", "Code Ownership", "Full source code delivery"],
              ["30 Days", "Free Support", "Post-launch assistance"],
              ["24/7", "Communication", "Regular updates"],
              ["NDA", "Confidentiality", "Project security"],
            ].map(([value, label, note]) => (
              <div key={label} className="readout-cell">
                <dt>{label}</dt>
                <dd className="num">{value}</dd>
                <dd className="readout-note">{note}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cta panel">
          <div>
            <h3 className="sec-title sec-title-s">Ready to Start Your Project?</h3>
            <p className="sec-lead">Let’s discuss your requirements and bring your ideas to life with proven expertise.</p>
          </div>
          <button type="button" onClick={scrollToContact} className="btn btn-primary">
            <DollarSign aria-hidden="true" />
            Get Free Quote
          </button>
        </div>
      </div>
    </section>
  )
}

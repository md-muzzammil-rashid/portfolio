"use client"

import { Github, Linkedin, Mail, Phone, Code2, Download } from "lucide-react"
import { Terminal } from "@/components/terminal"

export function Hero() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Md_Muzzammil_Rashid__916200546409 (1).pdf"; // file in public/docs
    link.download = "Md_Muzzammil_Rashid__916200546409.pdf"; // custom file name
    link.click();
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">Md Muzzammil Rashid</h1>
          <p className="hero-lead">
            Software Developer Engineer at Codingal (YC W21), building reliable backend systems, payment flows and infrastructure.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail aria-hidden="true" />
              Let’s Connect
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleDownload}>
              <Download aria-hidden="true" />
              Download CV
            </button>
          </div>

          <ul className="hero-socials">
            {[
              { icon: Github, href: "https://github.com/md-muzzammil-rashid", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/md-muzzammil-rashid", label: "LinkedIn" },
              { icon: Code2, href: "https://leetcode.com/u/md-muzzammil-rashid", label: "LeetCode" },
              { icon: Mail, href: "mailto:mdmuzzammilrashid@gmail.com", label: "Email" },
              { icon: Phone, href: "tel:+916200546409", label: "Phone" },
            ].map((social, index) => (
              <li key={index}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="icon-btn"
                  title={social.label}
                  aria-label={social.label}
                >
                  <social.icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Terminal onDownload={handleDownload} />
      </div>
    </section>
  )
}

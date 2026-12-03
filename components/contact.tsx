"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useForm } from '@formspree/react'
export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toastVisible, setToastVisible] = useState(false);

  const { toast } = useToast()

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mdmuzzammilrashid@gmail.com",
      href: "mailto:mdmuzzammilrashid@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 6200546409",
      href: "tel:+916200546409",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bangalore, Karnataka, India",
      href: "#",
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/md-muzzammil-rashid",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/md-muzzammil-rashid",
    },
    {
      icon: ExternalLink,
      label: "LeetCode",
      href: "https://leetcode.com/u/md-muzzammil-rashid",
    },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

    const [state, handleSubmit] = useForm("xanpwbqg");

    
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault()
  //   setIsSubmitting(true)

  //   // Simulate form submission
  //   await new Promise((resolve) => setTimeout(resolve, 1000))

  //   toast({
  //     title: "Message sent successfully!",
  //     description: "Thank you for reaching out. I'll get back to you soon.",
  //   })

  //   setFormData({ name: "", email: "", subject: "", message: "" })
  //   setIsSubmitting(false)
  // }

  useEffect(()=>{
    if(state.succeeded){
      setToastVisible(true)
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      })
      console.log("submitted", state.result)
          setFormData({ name: "", email: "", subject: "", message: "" })
          
          setTimeout(()=>setToastVisible(false), 5000)
        }

  },[state.succeeded])



  return (
    <section id="contact" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Open a Channel</h2>
          <p className="sec-lead">
            Open to freelance work, collaborations and side projects.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="card-title">Contact Information</h3>
            <ul className="channel-list">
              {contactInfo.map((info, index) => (
                <li key={index}>
                  <a href={info.href} className="channel">
                    <info.icon aria-hidden="true" />
                    <span className="channel-label">{info.label}</span>
                    <span className="channel-value">{info.value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="card-title">Follow Me</h3>
            <ul className="hero-socials">
              {socialLinks.map((social, index) => (
                <li key={index}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    title={social.label}
                    aria-label={social.label}
                  >
                    <social.icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="contact-note">
              <h4 className="mini-head">Let’s Work Together</h4>
              <p className="card-text">
                I’m currently open to freelance opportunities, collaborations, and exciting side projects. Whether
                you need help building a full-stack application, want to collaborate on a project, or just want to
                connect, I’d love to hear from you.
              </p>
            </div>
          </div>

          <div className="panel contact-form">
            <h3 className="card-title">Send Me a Message</h3>
            <p className="card-text">Fill out the form below and I’ll get back to you as soon as possible.</p>
            <form method="POST" onSubmit={handleSubmit} className="form">
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="field"
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="field"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="field"
                  placeholder="What’s this about?"
                />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="field"
                  placeholder="Tell me about your project or just say hello!"
                />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary form-submit">
                {isSubmitting ? (
                  "Sending…"
                ) : (
                  <>
                    <Send aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
              {toastVisible && (
                <p className="form-success" role="status">
                  Message sent successfully!
                </p>
              )}
            </form>
          </div>
        </div>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Md Muzzammil Rashid.</p>
          <p className="mono">End of transmission</p>
        </footer>
      </div>
    </section>
  );
}

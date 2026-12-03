import { Code, Users, Award, TrendingUp } from "lucide-react"
import Image from "next/image"
import avatar from "@/avatar3.png"

export function About() {
  const stats = [
    { icon: Code, label: "Projects Completed", value: "15+" },
    { icon: Users, label: "Users Served", value: "10K+" },
    { icon: Award, label: "LeetCode Rating", value: "1780+" },
    { icon: TrendingUp, label: "Performance Improvement", value: "40%" },
  ]

  return (
    <section id="about" className="sec">
      <div className="container about-grid">
        <figure className="about-photo panel">
          <Image src={avatar} alt="Md Muzzammil Rashid" sizes="(max-width: 960px) 100vw, 40vw" />
          <figcaption>Bangalore, Karnataka</figcaption>
        </figure>

        <div className="about-copy">
          <h2 className="sec-title">Profile</h2>
          <div className="about-text">
            <p>
              I’m a passionate Software Developer Engineer with a strong foundation in full-stack development.
              Completed my Bachelor’s in Computer Science at Sarala Birla University with an impressive 8.33
              CGPA.
            </p>
            <p>
              My journey in software development has been marked by building scalable applications that serve
              thousands of users. I specialize in modern web technologies including React, Node.js, and cloud
              platforms, with a focus on creating efficient, user-centric solutions.
            </p>
            <p>
              Beyond coding, I’m passionate about mentoring fellow developers, leading teams, and contributing to the
              tech community. I’ve organized workshops for 50+ students and consistently rank in the top 10% globally
              on competitive programming platforms.
            </p>
          </div>

          <dl className="readout">
            {stats.map((stat, index) => (
              <div key={index} className="readout-cell">
                <dt>
                  <stat.icon aria-hidden="true" />
                  {stat.label}
                </dt>
                <dd className="num">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

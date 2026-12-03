import { GraduationCap, Award, Calendar, MapPin } from "lucide-react"

export function Education() {
  const education = {
    degree: "Bachelor of Technology in Computer Science",
    university: "Sarala Birla University",
    location: "Ranchi, Jharkhand",
    period: "Aug. 2021 – May 2025",
    cgpa: "8.33/10.00",
    highlights: [
      "Maintained consistent academic excellence with 8.33 CGPA",
      "Active member of Google Developer Student Club",
      "Led web development workshops and mentored fellow students",
      "Participated in various coding competitions and hackathons",
    ],
  }

  const certifications = [
    {
      title: "Spring and MicroServices",
      provider: "Telusko",
      description: "Leveraged knowledge to improve server response time by 30%",
      skills: ["Spring Boot", "Microservices Architecture", "RESTful APIs"],
    },
    {
      title: "Complete Data Science & Machine Learning",
      provider: "GeeksforGeeks",
      description: "Built strong foundations in data preprocessing, model building, and evaluation using real-world datasets",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Data Visualization", "Machine Learning Algorithms"]
    }
  ]

  const achievements = [
    {
      icon: Award,
      title: "Academic Excellence",
      description: "Maintained 8.33/10.00 CGPA throughout the program",
    },
    {
      icon: GraduationCap,
      title: "Leadership Role",
      description: "Web Development Lead Executive at Google Developer Student Club",
    },
  ]

  return (
    <section id="education" className="sec">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Academic Excellence</h2>
        </div>

        <div className="edu-grid">
          <article className="panel edu-main">
            <div className="edu-top">
              <GraduationCap className="edu-icon" aria-hidden="true" />
              <div>
                <h3 className="card-title">{education.degree}</h3>
                <p className="edu-uni">{education.university}</p>
                <p className="edu-meta">
                  <span>
                    <MapPin aria-hidden="true" />
                    {education.location}
                  </span>
                  <span>
                    <Calendar aria-hidden="true" />
                    {education.period}
                  </span>
                </p>
              </div>
            </div>
            <div className="edu-score">
              <span className="edu-score-label">CGPA</span>
              <span className="edu-score-value num">{education.cgpa}</span>
            </div>
            <ul className="log-list">
              {education.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </article>

          <div className="edu-side">
            {certifications.map((cert, index) => (
              <article key={index} className="panel edu-cert">
                <h3 className="card-title">{cert.title}</h3>
                <p className="edu-uni">{cert.provider}</p>
                <p className="card-text">{cert.description}</p>
                <ul className="chip-list">
                  {cert.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            {achievements.map((achievement, index) => (
              <div key={index} className="edu-ach">
                <achievement.icon aria-hidden="true" />
                <div>
                  <h3 className="mini-head">{achievement.title}</h3>
                  <p className="card-text">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { Award, BriefcaseBusiness, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="HOW I BUILD"
          title="Experience & education"
          description="A practical mix of freelance development, technology training and formal study."
        />
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-icon"><BriefcaseBusiness size={19} /></div>
            <div>
              <span className="timeline-label">ONGOING · FREELANCE</span>
              <h3>Freelance Web Developer</h3>
              <p>
                Designing responsive web pages and small business solutions, customizing Flask
                and Jinja product/reporting templates, debugging frontend and backend issues,
                and configuring development environments.
              </p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-icon"><BriefcaseBusiness size={19} /></div>
            <div>
              <span className="timeline-label">2025 · TECHNOLOGY TRAINER</span>
              <h3>Secondary School ICT Training Program</h3>
              <p>
                Delivered a three-day web design and development training program, introduced
                cybersecurity fundamentals and guided students through practical, interactive
                programming exercises.
              </p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-icon"><GraduationCap size={19} /></div>
            <div>
              <span className="timeline-label">2021–2026 · FEDERAL UNIVERSITY DUTSE</span>
              <h3>B.Sc. Cyber Security</h3>
              <p>
                Undergraduate study in cybersecurity, computer science concepts and technical problem solving.
              </p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-icon"><GraduationCap size={19} /></div>
            <div>
              <span className="timeline-label">2018–2019 · JIGAWA STATE INSTITUTE OF IT, KAZAURE</span>
              <h3>National Diploma in Computer Science</h3>
              <p>
                Formal education in computer science fundamentals, programming and information technology.
              </p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-icon"><Award size={19} /></div>
            <div>
              <span className="timeline-label">CERTIFICATIONS</span>
              <h3>Web design, cybersecurity and software coding</h3>
              <p>
                Completed training in web design and development, cybersecurity fundamentals,
                and software and coding.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
import { Code2, Braces, ShieldCheck, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/skills";

const icons = [Code2, Braces, ShieldCheck, GraduationCap];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT I WORK WITH"
          title="Skills & technologies"
          description="A practical toolkit that continues to grow through building, experimenting and learning."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-icon"><Icon size={21} /></div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list">
                  {group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
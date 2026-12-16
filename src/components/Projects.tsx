import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/projects";

const statusClass: Record<string, string> = {
  "Built": "status-built",
  "In development": "status-progress",
  "Concept": "status-concept",
  "Status to confirm": "status-review"
};

export default function Projects() {
  return (
    <section className="section section-soft" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects & experiments"
          description="A selection of practical builds and concepts. Each project is labelled by its current stage so visitors can understand what is live, in progress or exploratory."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.slug}>
              <div className={`project-art art-${index + 1}`}>
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-art-label">{project.category}</span>
                <div className="art-mark">{project.name.split(" ").slice(0, 2).map((word) => word[0]).join("")}</div>
              </div>
              <div className="project-content">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className={`project-status ${statusClass[project.status]}`}>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="tag-list">
                  {project.technologies.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
                </div>
                <div className="project-links">
                  <Link className="text-link" href={`/projects/${project.slug}`}>
                    View case study <ArrowUpRight size={16} />
                  </Link>
                  {project.repoUrl && (
                    <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                      <Github size={15} /> Source code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
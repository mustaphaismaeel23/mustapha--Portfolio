import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project ? `${project.name} | Dev.Musteey` : "Project | Dev.Musteey" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="detail-page">
        <div className="container detail-container">
          <Link className="back-link" href="/#projects"><ArrowLeft size={16} /> Back to projects</Link>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <div className="detail-status">{project.status}</div>
          <p className="detail-lede">{project.summary}</p>
          <div className="detail-columns">
            <section className="detail-panel">
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </section>
            <section className="detail-panel">
              <h2>The approach</h2>
              <p>{project.solution}</p>
            </section>
          </div>
          <section className="detail-section">
            <h2>Key features</h2>
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}><CheckCircle2 size={17} /> {feature}</li>)}
            </ul>
          </section>
          <section className="detail-section">
            <h2>Technology stack</h2>
            <div className="tag-list">{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
          </section>
          <p className="detail-disclaimer">
            Project details reflect the current portfolio summary. Live demos, source repositories,
            screenshots and additional technical evidence can be added when verified and available.
          </p>
          <div className="project-actions">
            <Link className="button button-primary" href="/#contact">Discuss a similar project <ArrowUpRight size={16} /></Link>
            {project.repoUrl && (
              <a className="button button-secondary" href={project.repoUrl} target="_blank" rel="noreferrer">
                View source code <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a className="button button-secondary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live project <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Sparkles } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> Open to opportunities</div>
          <p className="eyebrow">SOFTWARE ENGINEERING · ARTIFICIAL INTELLIGENCE</p>
          <h1>Building technology that <span>solves real problems.</span></h1>
          <p className="hero-lede">
            I&apos;m <strong>Mustapha Ismail</strong>, a Software Engineer &amp; AI Developer.
            I build practical digital products, modern web applications and AI-powered solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href="/Mustapha-Ismail-Resume.pdf" download>Download CV <Download size={16} /></a>
          </div>
          <div className="social-links">
            <a href={site.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Mustapha Ismail profile">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="profile-placeholder">
            <Image
              src="/profile.jpg"
              alt="Mustapha Ismail"
              fill
              priority
              sizes="(max-width: 768px) 205px, 240px"
              className="profile-photo"
            />
          </div>
          <div className="floating-card card-top"><Sparkles size={16} /> Building with purpose</div>
          <div className="floating-card card-bottom"><span className="status-dot" /> Open to collaboration</div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={16} /> Scroll to explore</a>
    </section>
  );
}
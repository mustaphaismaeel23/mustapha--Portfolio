"use client";

import { FormEvent, useState } from "react";
import { Mail, Github, Linkedin, Send, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "Portfolio enquiry");
    const message = String(form.get("message") || "");
    const body = `Hello Mustapha,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">LET&apos;S BUILD SOMETHING</p>
          <h2>Have a project or opportunity in mind?</h2>
          <p className="contact-lede">
            I&apos;m open to remote opportunities, freelance projects and meaningful partnerships.
            Tell me what you&apos;re working on.
          </p>
          <a className="email-link" href={`mailto:${site.email}`}><Mail size={18} /> {site.email}</a>
          <div className="contact-details">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={16} /> {site.phone}</a>
            <span><MapPin size={16} /> {site.location}</span>
          </div>
          <div className="social-links contact-socials">
            <a href={site.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your name<input name="name" required placeholder="Name" /></label>
          <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Subject<input name="subject" placeholder="How can we work together?" /></label>
          <label>Message<textarea name="message" rows={5} required placeholder="Tell me a little about your project or opportunity..." /></label>
          <button className="button button-primary" type="submit">Prepare email <Send size={16} /></button>
          {sent ? <p className="form-note">Your email application should open with the message prepared. If it does not, email {site.email} directly.</p> : <p className="form-note">This form prepares an email in your email application; it does not store or transmit your message on this website.</p>}
        </form>
      </div>
    </section>
  );
}
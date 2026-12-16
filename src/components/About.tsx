import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section section-soft" id="about">
      <div className="container two-column">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Practical by design." />
        <div className="prose">
          <p>
            I&apos;m Mustapha Ismail, professionally known as <strong>Dev.Musteey</strong>.
            I&apos;m a web developer and technology trainer based in Kano, Nigeria, with hands-on
            experience in responsive web design, frontend and backend integration, debugging,
            Flask applications and cybersecurity awareness.
          </p>
          <p>
            I work across HTML, CSS, JavaScript, Python and Flask to create practical digital
            solutions. I also help learners understand programming, web development and safe
            internet practices through practical training sessions.
          </p>
          <p>
            Through project-based and freelance work, I have explored e-commerce, agricultural
            technology, fintech concepts and operational software. I value continuous learning,
            thoughtful engineering and honest communication about what a product can do.
          </p>
          <p>
            I&apos;m open to remote roles, freelance projects and partnerships with teams building
            useful products.
          </p>
        </div>
      </div>
    </section>
  );
}
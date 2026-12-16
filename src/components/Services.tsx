import { Bot, Code2, Workflow, Laptop } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  { icon: Code2, title: "Web application development", text: "Modern, responsive websites and web applications built around business and user needs." },
  { icon: Bot, title: "AI integration & agents", text: "AI-powered features, LLM integrations and custom agent workflows for practical use cases." },
  { icon: Workflow, title: "Automation & integrations", text: "Connecting APIs and streamlining repetitive workflows to reduce manual effort." },
  { icon: Laptop, title: "Technical product support", text: "Turning product ideas into implementation plans, prototypes and maintainable digital solutions." },
];

export default function Services() {
  return (
    <section className="section section-soft" id="services">
      <div className="container">
        <SectionHeading eyebrow="WAYS I CAN HELP" title="Services & collaboration" description="I enjoy working with businesses, founders and teams to turn useful ideas into working technology." />
        <div className="services-grid">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="service-card" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
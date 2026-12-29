import { ArrowUpRight } from "lucide-react";
import "../styles/Projects.css";

const projects = [
  {
    number: "01",
    name: "SUVYAM",
    category: "RETAIL MANAGEMENT SYSTEM",
    description:
      "An intelligent retail management and cost optimisation system designed to simplify billing, inventory tracking and business analytics.",
    tech: ["React", "Java", "Spring Boot", "MySQL"],
    status: "IN DEVELOPMENT",
    link: "https://github.com/aayushpawletech-tech/SUVYAM-Intelligent-Retail-Management-Cost-Optimisation-System",
  },
  {
    number: "02",
    name: "U-CAN FITNESS",
    category: "FITNESS WEBSITE",
    description:
      "A responsive women's fitness website featuring gym facilities, membership information, trainers and contact sections.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    status: "COMPLETED",
    link: "https://github.com/aayushpawletech-tech/ucan-fitness",
  },
  {
    number: "03",
    name: "NOSH",
    category: "WEB DEVELOPMENT",
    description:
      "A frontend web development project built using core web technologies.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "COMPLETED",
    link: "https://github.com/aayushpawletech-tech/NOSH",
  },
  {
    number: "04",
    name: "PEAKS",
    category: "WEB DESIGN",
    description:
      "A website project focused on frontend structure and visual presentation.",
    tech: ["HTML", "CSS"],
    status: "PROJECT",
    link: "",
  },
  {
    number: "05",
    name: "APNAA",
    category: "FASHION E-COMMERCE",
    description:
      "An inclusive fashion e-commerce platform focused on clothing choices, shopping experiences and customer accessibility.",
    tech: ["React", "Java", "Spring Boot", "MySQL"],
    status: "IN DEVELOPMENT",
    link: "",
  },
  {
    number: "06",
    name: "NAVIRA",
    category: "RECYCLING RESEARCH PROJECT",
    description:
      "A recyclable scrap pickup research prototype focused on transparent collection, weighing and recycling.",
    tech: ["React", "JavaScript", "UI/UX", "Research"],
    status: "PROTOTYPE",
    link: "",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <p className="section-eyebrow">MY SELECTED WORK</p>
        <h2>
          PROJECTS<span>.</span>
        </h2>
        <p>Ideas transformed into digital experiences.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.status}</span>
            </div>

            <p className="project-category">{project.category}</p>

            <h3>{project.name}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                VIEW PROJECT <ArrowUpRight size={17} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
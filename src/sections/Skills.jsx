
import "../styles/Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "FRONTEND",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"],
  },
  {
    number: "02",
    title: "BACKEND",
    skills: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    number: "03",
    title: "DATABASE",
    skills: ["MySQL", "SQL"],
  },
  {
    number: "04",
    title: "TOOLS",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <span>04 / MY TOOLKIT</span>
        <h2>Skills & <em>Technologies.</em></h2>
        <p>Technologies I use and continue to explore.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

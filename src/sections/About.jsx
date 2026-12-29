
import { ArrowUpRight } from "lucide-react";
import "../styles/About.css";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-label">03 / ABOUT ME</div>

      <div className="about-content">
        <h2>
          Building digital
          <br />
          experiences with
          <br />
          <span>purpose & passion.</span>
        </h2>

        <div className="about-description">
          <p>
            Hey, I'm Aayush Pawle, an aspiring Full Stack Java Developer
            passionate about creating modern, responsive and user-friendly
            digital experiences.
          </p>

          <p>
            I enjoy turning ideas into functional web applications while
            continuously learning new technologies and improving my
            development skills.
          </p>

          <a
            href="https://github.com/aayushpawletech-tech"
            target="_blank"
            rel="noreferrer"
          >
            EXPLORE MY GITHUB <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="about-bottom">
        <span>BASED IN MUMBAI, INDIA</span>
        <span>FOCUSED ON FULL STACK DEVELOPMENT</span>
      </div>
    </section>
  );
}

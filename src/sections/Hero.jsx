import Scene3D from "../components/Scene3D";
import { ArrowUpRight } from "lucide-react";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <main className="hero" id="home">
      <nav className="hero-nav-links">
        <a href="#about">ABOUT</a>
        <a href="#projects">PROJECTS</a>
        <a href="#skills">SKILLS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-eyebrow">FULL STACK JAVA DEVELOPER</p>

          <h1>
            THINK<span>.</span>
            <br />
            BUILD<span>.</span>
            <br />
            <span className="outline-text">CREATE.</span>
          </h1>

          <p className="hero-description">
            Hey, I'm Aayush Pawle. Full Stack Java Developer in the making,
            passionate about building modern digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              EXPLORE MY WORK <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="hero-secondary-btn">
              LET'S CONNECT
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/aayushpawletech-tech" target="_blank" rel="noreferrer">GITHUB</a>
            <a href="https://www.linkedin.com/in/aayush-pawle-94243a450" target="_blank" rel="noreferrer">LINKEDIN</a>
          </div>
        </div>

        <div className="hero-visual">
          <Scene3D />
          <div className="visual-caption">
            <span>01 / CREATIVE DEVELOPER</span>
            <span>DESIGN × TECHNOLOGY</span>
          </div>
        </div>
      </div>

      <footer className="hero-footer">
        <span>© 2026 AAYUSH PAWLE</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </footer>
    </main>
  );
}

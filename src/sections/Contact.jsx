
import { ArrowUpRight } from "lucide-react";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <span className="contact-label">05 / GET IN TOUCH</span>

      <div className="contact-content">
        <h2>
          Have a project
          <br />
          in <span>mind?</span>
        </h2>

        <p>
          I'm always interested in connecting, learning and exploring
          opportunities to build something meaningful.
        </p>

        <a className="contact-cta" href="mailto:YOUR_EMAIL@gmail.com">
          LET'S CONNECT <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="contact-socials">
        <a href="https://github.com/aayushpawletech-tech"
          target="_blank" rel="noreferrer">
          GH GITHUB
        </a>

        <a href="https://www.linkedin.com/in/aayush-pawle-94243a450"
          target="_blank" rel="noreferrer">
          IN LINKEDIN
        </a>
      </div>

      <footer className="contact-footer">
        <span>© 2026 AAYUSH PAWLE</span>
        <span>DESIGNED & DEVELOPED WITH PURPOSE.</span>
      </footer>
    </section>
  );
}


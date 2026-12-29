
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {

      // 1. 3D section content entrance
      gsap.utils.toArray(
        ".projects-heading, .about-content, .skills-heading, .contact-content"
      ).forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 90,
            rotationX: 15,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 2. 3D project and skill card entrance
      gsap.utils.toArray(".project-card, .skill-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            rotationX: 18,
            rotationY: index % 2 === 0 ? -12 : 12,
            scale: 0.88,
            transformPerspective: 1200,
            transformOrigin: "center center",
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 3. Continuous project card scroll movement
      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.to(card, {
          rotationX: -3,
          y: -15,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // 4. 3D Hero sculpture scroll animation
      gsap.to(".hero-visual .scene-container", {
        rotationY: 35,
        rotationX: -15,
        scale: 0.7,
        y: -120,
        z: -180,
        opacity: 0.35,
        ease: "none",
        transformPerspective: 1200,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </>
  );
}

export default App;

import { PropsWithChildren, useEffect, useRef, useState } from "react";
import "./styles/Landing.css";
import { config } from "../config";
import gsap from "gsap";
import SplitType from "split-type";

const Landing = ({ children }: PropsWithChildren) => {
  const displayName = config.developer.displayName || config.developer.fullName;
  const nameParts = displayName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";
  const landingRef = useRef<HTMLDivElement>(null);
  const titles = config.developer.rotatingTitles;
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [titles.length]);

  useEffect(() => {
    // 1. Split Text into characters
    const greetingText = new SplitType(".landing-intro h2", { types: "chars" });
    const titleText = new SplitType(".landing-intro h1", { types: "chars" });

    // Ensure they start hidden
    gsap.set([greetingText.chars, titleText.chars], {
      opacity: 0,
      y: 5,
    });
    gsap.set(".landing-hero-fade", {
      opacity: 0,
      y: 10,
    });

    const tl = gsap.timeline({ delay: 0.2 });

    // Type out "Hello! I'm"
    tl.to(greetingText.chars, {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.1,
      ease: "power1.out",
    })
      // Type out Name
      .to(
        titleText.chars,
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.1,
          ease: "power1.out",
        },
        "+=0.3"
      )
      // Reveal role details smoothly
      .to(
        ".landing-hero-fade",
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.45,
          ease: "power2.out",
        },
        "+=0.1"
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <>
      <div id="home" className="landing-section" ref={landingRef}>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {firstName} <br />
              {lastName && <span>{lastName}</span>}
            </h1>
          </div>

          <div className="landing-info">
            <h3 className="landing-hero-fade">{config.developer.company}</h3>

            <h2 className="landing-info-h2 landing-hero-fade">
              <span className="landing-h2-1">{config.developer.role}</span>
            </h2>

            <div className="landing-rotating-wrap landing-hero-fade" aria-live="polite">
              <span key={titleIndex} className="landing-rotating-title">
                {titles[titleIndex]}
              </span>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

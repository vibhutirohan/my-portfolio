import { FaArrowRight, FaBriefcase, FaCalendar, FaCheck, FaLocationDot } from "react-icons/fa6";
import "./styles/Career.css";
import { config } from "../config";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RoleEntry {
  id: string;
  title: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  current: boolean;
  status: string;
  description?: string;
  achievements?: string[];
  techLabel?: string;
  stack?: string[];
}

interface ExperienceEntry {
  id?: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  employmentType?: string;
  status?: string;
  description?: string;
  achievements?: string[];
  stack?: string[];
  progression?: string[];
  roles?: RoleEntry[];
}

const Career = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = gsap.utils.toArray(".timeline-card-wrapper") as HTMLElement[];

    cards.forEach((card) => {
      const dot = card.querySelector(".timeline-dot");
      const content = card.querySelector(".timeline-card");

      if (dot) {
        gsap.fromTo(
          dot,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }

      if (content) {
        gsap.fromTo(
          content,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }
    });
  }, []);

  return (
    <section id="career" className="experience-page">
      {/* Hero Section */}
      <div className="career-hero">
        <div className="career-container">
          <h2 className="career-hero-title">
            My <span className="title-accent">Experience</span>
          </h2>
          <p className="career-hero-subtitle">
            A timeline of my progression from software engineering internships to full-time enterprise development.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-section" ref={containerRef}>
        <div className="career-container">
          <div className="timeline-relative-wrapper">
            {/* Vertical Line */}
            <div className="timeline-line"></div>

            <div className="timeline-list">
              {(config.experiences as ExperienceEntry[]).map((exp, index) => (
                <div key={exp.id || index} className="timeline-card-wrapper">
                  {/* Dot */}
                  <div className="timeline-dot-container">
                    <div
                      className={`timeline-dot ${exp.current ? "timeline-dot-current" : ""}`}
                    ></div>
                  </div>

                  {/* Card Content */}
                  {exp.roles && exp.roles.length > 0 ? (
                    <div className="timeline-card timeline-card-grouped">
                      <div className="timeline-card-header">
                        <div className="timeline-card-title-row">
                          <div className="timeline-role-info">
                            <h3 className="timeline-role">{exp.company}</h3>
                            <div className="timeline-company">
                              <FaBriefcase className="timeline-icon-small" />
                              {exp.title} • {exp.employmentType}
                            </div>
                          </div>
                          {exp.current && (
                            <div className="timeline-header-badges">
                              <span className="timeline-badge-current">Current Role</span>
                              <span className="timeline-badge-fulltime">{exp.employmentType}</span>
                            </div>
                          )}
                        </div>

                        <div className="timeline-meta-row">
                          <span className="timeline-meta-item">
                            <FaLocationDot className="timeline-icon-xs" />
                            {exp.location}
                          </span>
                          <span className="timeline-meta-item">
                            <FaCalendar className="timeline-icon-xs" />
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>

                        {exp.progression && exp.progression.length > 0 && (
                          <div className="career-progression-bar" aria-label="Career progression at Nassau Financial Group">
                            <span className="career-progression-label">Career Progression</span>
                            <div className="career-progression-steps">
                              {exp.progression.map((step, stepIndex) => {
                                const isLatest = stepIndex === exp.progression!.length - 1;
                                return (
                                  <span key={step} className="career-progression-step-wrap">
                                    <span
                                      className={`career-progression-step ${isLatest ? "is-current" : ""}`}
                                    >
                                      {step}
                                    </span>
                                    {!isLatest && (
                                      <FaArrowRight className="career-progression-arrow" aria-hidden="true" />
                                    )}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="timeline-card-content">
                        <div className="grouped-roles-list">
                          {exp.roles.map((role) => (
                            <div
                              key={role.id}
                              className={`grouped-role-item ${role.current ? "is-current-role" : "is-completed-role"}`}
                            >
                              <div
                                className={`grouped-role-dot ${role.current ? "is-current-role" : ""}`}
                                aria-hidden="true"
                              ></div>

                              <div className="grouped-role-header">
                                <div className="grouped-role-title-row">
                                  <h4 className="grouped-role-title">{role.title}</h4>
                                  <div className="grouped-role-badges">
                                    <span className="timeline-badge-type">{role.employmentType}</span>
                                    {role.current ? (
                                      <span className="timeline-badge-current">Current</span>
                                    ) : (
                                      <span className="timeline-badge-completed">{role.status}</span>
                                    )}
                                  </div>
                                </div>

                                <div className="timeline-meta-row grouped-role-meta">
                                  <span className="timeline-meta-item">
                                    <FaCalendar className="timeline-icon-xs" />
                                    {role.startDate} — {role.endDate}
                                  </span>
                                </div>
                              </div>

                              {role.description && (
                                <p className="timeline-description">{role.description}</p>
                              )}

                              {role.achievements && role.achievements.length > 0 && (
                                <div className="timeline-achievements">
                                  <h5>Responsibilities</h5>
                                  <ul>
                                    {role.achievements.map((achievement, i) => (
                                      <li key={i}>
                                        <FaCheck className="timeline-check-icon" />
                                        <span>{achievement}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {role.stack && role.stack.length > 0 && (
                                <div className="timeline-tech-stack">
                                  <h5>{role.techLabel || "Technologies"}</h5>
                                  <div className="timeline-badges">
                                    {role.stack.map((tech) => (
                                      <span key={tech} className="timeline-badge">
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="timeline-card">
                      <div className="timeline-card-header">
                        <div className="timeline-card-title-row">
                          <div className="timeline-role-info">
                            <h3 className="timeline-role">{exp.title}</h3>
                            <div className="timeline-company">
                              <FaBriefcase className="timeline-icon-small" />
                              {exp.company}
                            </div>
                          </div>
                          <div className="timeline-header-badges">
                            {exp.employmentType && (
                              <span className="timeline-badge-type">{exp.employmentType}</span>
                            )}
                            {exp.current ? (
                              <span className="timeline-badge-current">Current</span>
                            ) : (
                              <span className="timeline-badge-completed">{exp.status || "Completed"}</span>
                            )}
                          </div>
                        </div>

                        <div className="timeline-meta-row">
                          <span className="timeline-meta-item">
                            <FaLocationDot className="timeline-icon-xs" />
                            {exp.location}
                          </span>
                          <span className="timeline-meta-item">
                            <FaCalendar className="timeline-icon-xs" />
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                      </div>

                      <div className="timeline-card-content">
                        {exp.description && (
                          <p className="timeline-description">{exp.description}</p>
                        )}

                        {exp.achievements && exp.achievements.length > 0 && (
                          <div className="timeline-achievements">
                            <h4>Key Achievements</h4>
                            <ul>
                              {exp.achievements.map((achievement, i) => (
                                <li key={i}>
                                  <FaCheck className="timeline-check-icon" />
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.stack && exp.stack.length > 0 && (
                          <div className="timeline-tech-stack">
                            <h4>Technologies</h4>
                            <div className="timeline-badges">
                              {exp.stack.map((tech) => (
                                <span key={tech} className="timeline-badge">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;

import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "MockMaster",
    category: "AI Mock Interview Evaluation System",
    date: "May 2026",
    description:
      "Full-stack interview platform combining live speech-to-text with real-time facial analysis. Serverless Node.js backend (Vercel) grades answers semantically using TF-IDF & cosine similarity; 68-point facial landmark scoring and tab-switch cheat detection run fully client-side.",
    tools: "JavaScript, Node.js, face-api.js, NLP, Vercel",
    image: "/images/project-mockmaster.jpg",
  },
  {
    title: "GYM Management Platform",
    category: "Full-Stack Fitness & Scheduling App",
    date: "Mar 2025 – Jul 2025",
    description:
      "Gym platform featuring membership plans, class bookings, trainer dashboards, secure authentication, and real-time schedule updates with live trainer chat via Socket.io.",
    tools: "MongoDB, Express.js, React.js, Node.js, Socket.io",
    image: "/images/project-gym.jpg",
  },
  {
    title: "Real-time Chat & Matching",
    category: "Social Discovery & Live Messaging",
    date: "Aug 2025 – Sept 2025",
    description:
      "Real-time messaging and matching app with secure authentication, media upload, interest-based discovery, and live chat powered by Socket.io.",
    tools: "MongoDB, Express.js, React.js, Node.js, Socket.io",
    image: "/images/project-chat.jpg",
  },
  {
    title: "CROPSENS",
    category: "Smart Agriculture System",
    date: "Mar 2025",
    description:
      "Implemented role-based access control with separate dashboards for admins, teachers, and students.",
    tools: "HTML, CSS, JavaScript, PHP, MySQL",
    image: "/images/project-cropsens.jpg",
  },
  {
    title: "SIH 2025",
    category: "Blockchain Support Role",
    date: "Mar 2025 – Jul 2025",
    description:
      "Contributed to the cybersecurity component of the SIH 2025 problem statement—assisted with vulnerability checks, testing scripts, and ensuring secure handling of data during development.",
    tools: "MongoDB, Express.js, React.js, Node.js, Socket.io",
    image: "/images/project-sih.jpg",
  },
  {
    title: "College Management",
    category: "Unified Student & Campus Platform",
    date: "May 2026",
    description:
      "Application designed to streamline attendance tracking, class schedules, assignment management, complaint handling, and other essential student activities in a single platform.",
    tools: "JavaScript, Node.js, face-api.js, NLP",
    image: "/images/project-college.jpg",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <span className="carousel-date">{project.date}</span>
                        <p className="carousel-desc">{project.description}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools &amp; Tech</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;

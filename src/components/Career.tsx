import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&amp;</span>
          <br /> achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – CSE (AI &amp; ML)</h4>
                <h5>Rungta International Skills University, Bhilai</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              3rd semester Computer Science undergraduate (2025 – Present).
              Relevant coursework: Data Structures &amp; Algorithms, OOP, DBMS,
              Operating Systems, and Computer Networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Smart India Hackathon Finalist</h4>
                <h5>SIH 2025 &amp; Open Source</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Contributed to the cybersecurity component of the SIH 2025
              blockchain problem statement—basic vulnerability checks, script
              testing, and secure data handling. Open-source contributor on
              GitHub through issues, pull requests, and code review.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Agentic AI Hackathon Finalist</h4>
                <h5>Full-Stack &amp; AI/ML Builder</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Finalist at Agentic AI Hackathon 2026. Building end-to-end web
              products combining real-time Socket.io systems, NLP (TF-IDF,
              cosine similarity), and client-side computer vision (face-api.js)
              with reviewed and tested AI-assisted code.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

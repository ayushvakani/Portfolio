import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Development Intern</h4>
                <h5>Freelance / Open Source</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building LLM-powered applications, RAG pipelines, and autonomous
              agents. Working with FastAPI, vector databases, and modern AI
              tooling to ship production-ready AI systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech — Computer Science</h4>
                <h5>GEC Modasa</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              Pursuing Computer Science Engineering with a focus on AI/ML,
              backend systems, and software development. Active in open-source
              projects and AI research.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Self-taught AI Builder</h4>
                <h5>Independent</h5>
              </div>
              <h3>2023–Now</h3>
            </div>
            <p>
              Self-learning path through LLMs, RAG architecture, LangChain,
              LlamaIndex, FastAPI, and PostgreSQL. Built 10+ projects across
              AI pipelines, bots, and backend APIs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

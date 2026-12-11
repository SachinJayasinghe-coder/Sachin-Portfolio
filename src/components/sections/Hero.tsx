
export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">

        <div className="hero-content">
          <div className="hero-availability">
            <span className="availability-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-name">
            Sachin
            <br />
            <span>Jayasinghe.</span>
          </h1>

          <div className="hero-role">
            <span className="role-line"></span>
            <h2>Aspiring Data Engineer</h2>
          </div>

          <p className="hero-description">
            A Business Information Systems undergraduate
            with a passion for data engineering, technology,
            and building intelligent digital solutions.
            Exploring the intersection of data and innovation
            to turn complex information into meaningful insights.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-btn-primary">
              Explore My Projects
              <span>↗</span>
            </a>

            <a href="#contact" className="hero-btn-outline">
              Let's Connect
            </a>

            <a href="/documents/Sachin_Jayasinghe_CV.pdf" download className="hero-btn-outline">
              Download CV ↓
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span>↗</span>
            </a>

            <a
              href="https://github.com/SachinJayasinghe-coder"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-glow"></div>

          <div className="hero-image-frame">
            <img
              src="/images/profile/profile.png"
              alt="Sachin Jayasinghe"
            />
          </div>

          <div className="hero-image-caption">
            <span className="caption-line"></span>
            <span>BUILDING WITH DATA & TECHNOLOGY</span>
          </div>
        </div>

      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line"></span>
      </div>
    </section>
  );
}

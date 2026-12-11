
export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* Section heading */}
        <div className="about-heading">
          <span className="about-label">GET TO KNOW ME</span>
          <h2>
            About <span>Me.</span>
          </h2>
          <p>
            A little introduction to who I am and what drives me.
          </p>
        </div>

        {/* Main content */}
        <div className="about-content">

          <div className="about-main">
            <h3>
              Bridging business,
              <span> technology & data.</span>
            </h3>

            <p>
              I’m an undergraduate pursuing Business Information
              Systems at the University of Sri Jayewardenepura,
              with a growing passion for data engineering and
              technology.
            </p>

            <p>
              My academic journey has allowed me to explore
              programming, databases, data analytics, and
              information systems. I enjoy understanding how
              technology works and using that knowledge to
              develop practical solutions to real-world problems.
            </p>

            <p>
              Beyond academics, I actively participate in
              university projects and student-led initiatives.
              These experiences help me strengthen my
              communication, teamwork, leadership, and
              problem-solving skills.
            </p>

            <p>
              I’m continuously learning, experimenting with
              new technologies, and working towards becoming
              a skilled data engineering professional.
            </p>
          </div>

          {/* Areas of interest */}
          <div className="about-interests">
            <div className="about-interest-card">
              <span className="interest-number">01</span>
              <div>
                <h4>Data Engineering</h4>
                <p>
                  Exploring data pipelines, databases,
                  data processing, and building reliable
                  data solutions.
                </p>
              </div>
            </div>

            <div className="about-interest-card">
              <span className="interest-number">02</span>
              <div>
                <h4>Technology & Development</h4>
                <p>
                  Creating practical digital solutions
                  through programming and modern
                  technologies.
                </p>
              </div>
            </div>

            <div className="about-interest-card">
              <span className="interest-number">03</span>
              <div>
                <h4>Data & Business Intelligence</h4>
                <p>
                  Turning data into meaningful insights
                  that support better business decisions.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom statement */}
        <div className="about-bottom">
          <span className="about-bottom-line"></span>
          <p>
            Curious by nature. Driven by technology.
            Focused on continuous growth.
          </p>
        </div>

      </div>
    </section>
  );
}

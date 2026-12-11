
const skillCategories = [
  {
    number: "01",
    title: "Programming Languages",
    subtitle: "Building the logic behind digital solutions.",
    skills: [
      { name: "Python", level: 80 },
      { name: "Java", level: 80 },
      { name: "HTML", level: 80 },
      { name: "CSS", level: 70 },
      { name: "TypeScript", level: 60 },
    ],
  },
  {
    number: "02",
    title: "Databases",
    subtitle: "Working with data storage and management.",
    skills: [
      { name: "SQL", level: 60 },
      { name: "MongoDB", level: 50 },
      { name: "PostgreSQL", level: 50 },
    ],
  },
  {
    number: "03",
    title: "Data Analytics & Visualization",
    subtitle: "Transforming information into meaningful insights.",
    skills: [
      { name: "Power BI", level: 90 },
      { name: "Altair AI Studio", level: 80 },
      { name: "Microsoft Access", level: 100 },
      { name: "Microsoft Excel", level: 100 },
    ],
  },
  {
    number: "04",
    title: "Development Tools & Frameworks",
    subtitle: "Tools I use to design and develop applications.",
    skills: [
      { name: "Streamlit", level: 85 },
      { name: "Figma", level: 85 },
      { name: "Flask", level: 75 },
      { name: "React", level: 70 },
      { name: "Next.js", level: 65 }
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        {/* Heading */}
        <div className="skills-heading">
          <span className="skills-label">
            WHAT I BRING TO THE TABLE
          </span>

          <h2>
            My Skills <span>& Expertise.</span>
          </h2>

          <p>
            A snapshot of the technologies, tools and platforms
            I have explored and worked with throughout my journey.
          </p>
        </div>

        {/* Skill categories */}
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-category-card" key={category.number}>

              <div className="skill-card-header">
                <span className="skill-number">
                  {category.number}
                </span>

                <span className="skill-card-decoration"></span>
              </div>

              <h3>{category.title}</h3>

              <p className="skill-category-description">
                {category.subtitle}
              </p>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>

                    <div className="skill-info">
                      <span className="skill-name">
                        {skill.name}
                      </span>

                      <span className="skill-percentage">
                        {skill.level}%
                      </span>
                    </div>

                    <div
                      className="skill-progress-track"
                      role="progressbar"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="skill-progress-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="skills-bottom">
          <span className="skills-bottom-line"></span>
          <p>
            Learning never stops. Every skill is a work in progress.
          </p>
        </div>

      </div>
    </section>
  );
}

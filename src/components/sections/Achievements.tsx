
const achievements = [
  {
    number: "01",
    category: "COMPETITION",
    title: "DHACK’26 Champions",
    organization: "University of Sri Jayewardenepura",
    description:
      "Won the DHACK’26 championship with Team Pixel Trio for SkillGap AI, an AI-powered career guidance platform designed to help undergraduates identify skill gaps and build personalized career roadmaps.",
    highlight: "CHAMPIONS",
  },
  
{
  number: "02",
  category: "UNIVERSITY SPORTS",
  title: "2nd Runner-Up – Inter-University Cricket Championship 2026",
  organization: "University of Sri Jayewardenepura",
  description:
    "Represented the University of Sri Jayewardenepura as a member of the university cricket team, contributing to its achievement of securing 2nd Runner-Up at the Inter-University Cricket Championship 2026.",
  highlight: "2ND RUNNER-UP",
},

];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <div className="achievements-heading">
          <span className="achievements-label">
            MILESTONES & RECOGNITION
          </span>

          <h2>
            Achievements<span>.</span>
          </h2>

          <p>
            Milestones that reflect my dedication to learning, growth,
            teamwork, and making an impact.
          </p>
        </div>

        <div className="achievements-list">
          {achievements.map((achievement) => (
            <article
              className="achievement-card"
              key={achievement.number}
            >
              <div className="achievement-number">
                {achievement.number}
              </div>

              <div className="achievement-content">
                <div className="achievement-top">
                  <span className="achievement-category">
                    {achievement.category}
                  </span>

                  {achievement.highlight && (
                    <span className="achievement-highlight">
                      {achievement.highlight}
                    </span>
                  )}
                </div>

                <h3>{achievement.title}</h3>

                <h4>{achievement.organization}</h4>

                <p>{achievement.description}</p>
              </div>

              <div className="achievement-arrow">↗</div>
            </article>
          ))}
        </div>

        <div className="achievements-bottom">
          <span className="achievements-bottom-line"></span>

          <p>
            Every milestone is motivation for the next challenge.
          </p>
        </div>
      </div>
    </section>
  );
}

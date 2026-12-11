
const leadershipData = {
  rotaract: {
    organization: "ROTARACT CLUB OF USJ",
    title: "Growing through service & leadership.",
    description:
      "An active member contributing to university initiatives, event planning, and collaborative projects.",
    activities: [
      {
        role: "Chairperson",
        event: "Mind Maze '25",
        detail:
          "Led the organizing team, coordinating event planning, logistics, responsibilities, and execution.",
        number: "01",
      },
      {
        role: "Event Team Member",
        event: "Splendour '25",
        detail:
          "Contributed to event planning and execution as part of the organizing team.",
        number: "02",
      },
    ],
  },

  isaca: {
    organization: "ISACA STUDENT GROUP · USJ",
    title: "A journey of growth and responsibility.",
    progression: [
      {
        stage: "01",
        role: "Member",
        description:
          "Developed the complete CYBERSUMMIT '26 website, handling both frontend and backend development.",
      },
      {
        stage: "02",
        role: "Digital Media Squad Leader",
        description:
          "Promoted to lead the Digital Media Squad and support the group's digital media activities.",
      },
      {
        stage: "03",
        role: "Digital Media Officer",
        description:
          "Currently serving as Digital Media Officer for the 2026/27 term.",
      },
    ],
  },

  cricket: {
    title: "Cricket is part of my journey.",
    description:
      "Represented my schools and university as a 1st XI cricketer, developing discipline, teamwork, resilience, and a competitive mindset.",
    teams: [
      "Royal College, Panadura",
      "Ananda College, Colombo",
      "University of Sri Jayewardenepura",
    ],
  },
};

export default function Leadership() {
  return (
    <section id="leadership" className="leadership-section">
      <div className="leadership-container">

        {/* SECTION INTRO */}
        <div className="leadership-heading">
          <span className="leadership-label">
            BEYOND ACADEMICS
          </span>

          <h2>
            Leadership & <span>Extracurricular Activities.</span>
          </h2>

          <p>
            The organizations, responsibilities, and sporting experiences
            that have shaped who I am beyond the classroom.
          </p>
        </div>

        {/* ROTARACT */}
        <div className="leadership-rotaract">
          <div className="leadership-block-intro">
            <span className="leadership-index">01 / COMMUNITY</span>
            <span className="leadership-organization">
              {leadershipData.rotaract.organization}
            </span>

            <h3>
              {leadershipData.rotaract.title}
            </h3>

            <p>{leadershipData.rotaract.description}</p>
          </div>

          <div className="rotaract-activities">
            {leadershipData.rotaract.activities.map((activity) => (
              <div className="rotaract-activity" key={activity.number}>
                <span className="activity-number">
                  {activity.number}
                </span>

                <div className="activity-content">
                  <span>{activity.role}</span>
                  <h4>{activity.event}</h4>
                  <p>{activity.detail}</p>
                </div>

                <span className="activity-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>

        {/* ISACA */}
        <div className="leadership-isaca">
          <div className="isaca-header">
            <div>
              <span className="leadership-index">02 / PROFESSIONAL DEVELOPMENT</span>
              <span className="leadership-organization">
                {leadershipData.isaca.organization}
              </span>
              <h3>{leadershipData.isaca.title}</h3>
            </div>

            <div className="isaca-symbol">I</div>
          </div>

          <div className="isaca-timeline">
            {leadershipData.isaca.progression.map((step, index) => (
              <div className="isaca-step" key={step.stage}>
                <div className="isaca-step-marker">
                  {step.stage}
                </div>

                <div className="isaca-step-content">
                  <span>
                    {index === 0
                      ? "STARTING POINT"
                      : index === 1
                        ? "PROMOTION"
                        : "CURRENT POSITION"}
                  </span>

                  <h4>{step.role}</h4>
                  <p>{step.description}</p>

                  {index === 0 && (
                    <div className="cybersummit-highlight">
                      <div className="cybersummit-icon">{"</>"}</div>
                      <div>
                        <span>WEBSITE DEVELOPMENT PROJECT</span>
                        <h5>CYBERSUMMIT '26</h5>
                        <p>
                          Full website development – frontend and backend.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CRICKET */}
        <div className="leadership-cricket">
          <div className="cricket-main">
            <span className="leadership-index">03 / SPORTS</span>
            <span className="leadership-organization">
              COMPETITIVE CRICKET
            </span>

            <h3>{leadershipData.cricket.title}</h3>
            <p>{leadershipData.cricket.description}</p>

            <div className="cricket-levels">
              <span>1ST XI CRICKETER</span>
              <span>DISTRICT REPRESENTATION</span>
              <span>PROVINCIAL REPRESENTATION</span>
            </div>
          </div>

          <div className="cricket-representation">
            <span className="cricket-representation-label">
              REPRESENTED
            </span>

            {leadershipData.cricket.teams.map((team, index) => (
              <div className="cricket-school" key={team}>
                <span>0{index + 1}</span>
                <h4>{team}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className="leadership-bottom">
          <span></span>
          <p>
            Leadership, service, teamwork, and continuous growth.
          </p>
        </div>

      </div>
    </section>
  );
}

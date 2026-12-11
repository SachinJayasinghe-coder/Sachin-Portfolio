
const projects = [
  {
    number: "01",
    title: "SkillGap AI",
    category: "AI / CAREER DEVELOPMENT",
    status: "Currently Developing",
    award: "DHACK'26 CHAMPION",
    description:
      "An AI-powered career guidance platform designed to help undergraduates identify skill gaps, explore career opportunities, and receive personalized learning roadmaps to achieve their career goals.",
    contribution: "Co-Developer & Product Innovator",
    contributionDescription:
      "Contributed to developing the concept, designing user experiences, and shaping the platform's core features. Collaborated on building an AI-driven solution that bridges the gap between academic knowledge and industry requirements.",
    githubUrl: "",
  },
  {
    number: "02",
    title: "CYBERSUMMIT '26",
    category: "EVENT WEBSITE",
    status: "Website Project",
    description:
      "A dedicated event website developed for CYBERSUMMIT 2026, a cybersecurity workshop organized by the ISACA Student Group at the University of Sri Jayewardenepura. The platform provides event information, registration facilities, announcements, and contact details.",
    contribution: "Full-Stack Website Developer",
    contributionDescription:
      "Independently handled the complete website development, taking ownership of both frontend and backend implementation, functionality, and overall website integration.",
    githubUrl: "https://github.com/SachinJayasinghe-coder/CyberSummit-2026.git",
    websiteUrl: "https://cybersummit-2026-9djmq3jfwgf9ahsk5edygu.streamlit.app/",
  },
  {
    number: "03",
    title: "SkillBridge AI",
    category: "AI / SKILL SHARING",
    status: "Project",
    description:
      "An AI-powered skill-sharing platform that connects individuals who want to teach specific skills with those who are eager to learn, encouraging collaborative learning and community-based knowledge sharing.",
    contribution: "Quality Assurance (QA)",
    contributionDescription:
      "Focused on testing platform functionality, identifying bugs, validating user flows, and ensuring a smooth and reliable user experience.",
    githubUrl: "https://github.com/SachinJayasinghe-coder/SkillBridge-Community-Skill-Sharing-Platform.git",
  },
  {
    number: "04",
    title: "PawCare",
    category: "PET CARE MANAGEMENT",
    status: "Academic Project",
    description:
      "A pet care management system designed to simplify pet-related activities, helping users manage pet information, care records, and essential pet management tasks through a user-friendly interface.",
    contribution: "UI Developer",
    contributionDescription:
      "Led the user interface development, creating intuitive layouts and user-friendly screens while focusing on usability, visual consistency, and overall user experience.",
    githubUrl: "https://github.com/SachinJayasinghe-coder/python-project-2025-group12_pawclinic.git",
  },
  {
    number: "05",
    title: "Nexdom",
    category: "HOME SERVICES PLATFORM",
    status: "Project",
    description:
      "A home services aggregation platform designed to connect customers with reliable service providers, simplifying the process of discovering, accessing, and managing household services.",
    contribution: "Developer",
    contributionDescription:
      "Contributed to the development of the platform, working on its implementation and core functionalities to deliver a practical solution for connecting service providers with customers.",
    githubUrl: "https://github.com/SachinJayasinghe-coder/final-project-of-computer-programming-group-06-nexdom.git",
  },
  {
    number: "06",
    title: "RescueSL",
    category: "DISASTER RESPONSE",
    status: "Currently Developing",
    award: "SLASSCOM PARTICIPANT",
    description:
      "A technology-driven initiative developed to support disaster response and emergency coordination in Sri Lanka, aiming to improve communication, resource coordination, and assistance during emergency situations.",
    contribution: "Full-Stack Website Developer",
    contributionDescription:
      "Independently handled the complete website development, taking ownership of both frontend and backend implementation, functionality, and overall website integration.",
    githubUrl: "https://github.com/SachinJayasinghe-coder/RescueSL.git",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-label">
            SELECTED WORK
          </span>

          <h2>
            Projects & <span>Experience.</span>
          </h2>

          <p>
            A collection of ideas, collaborations, and digital
            solutions I've contributed to throughout my journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              {project.award && (
                <span className="project-award">
                  {project.award}
                </span>
              )}

              <h3>{project.title}</h3>

              <span className="project-status">
                {project.status}
              </span>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-contribution">
                <span className="contribution-label">
                  MY CONTRIBUTION
                </span>

                <h4>{project.contribution}</h4>

                <p>{project.contributionDescription}</p>
              </div>

              <div className="project-links">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    GitHub <span>↗</span>
                  </a>
                ) : (
                  <span className="project-link-placeholder">
                    GitHub link to be added
                  </span>
                )}

                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-website-link"
                  >
                    Visit Website <span>↗</span>
                  </a>
                )}
              </div>

            </article>
          ))}
        </div>

        <div className="projects-bottom">
          <span className="projects-bottom-line"></span>
          <p>
            Ideas become meaningful when we build them.
          </p>
        </div>

      </div>
    </section>
  );
}

const academicJourney = [
  {
    number: "01",
    category: "UNDERGRADUATE DEGREE",
    institution: "BSc (Hons) in Business Information Systems",
    qualification: "University of Sri Jayewardenepura",
    detail: "Faculty of Management Studies and Commerce",
    status: "CURRENTLY PURSUING",
    highlight: "3.94",
    highlightLabel: "CURRENT GPA",
  },
  {
    number: "02",
    category: "G.C.E. ADVANCED LEVEL",
    institution: "General Certificate of Education – Advanced Level",
    qualification: "Ananda College, Colombo",
    detail: "Commerce Stream",
    status: "COMPLETED",
    highlight: "2As + 1B",
    highlightLabel: "EXAMINATION RESULTS",
    zScore: "2.0205",
  },
  {
    number: "03",
    category: "G.C.E. ORDINARY LEVEL",
    institution: "General Certificate of Education – Ordinary Level",
    qualification: "Royal College, Panadura",
    detail: "6 core subects + ICT, Commerce & Drama",
    status: "COMPLETED",
    highlight: "9As",
    highlightLabel: "EXAMINATION RESULTS",
  },
  {
    number: "04",
    category: "GRADE 5 SCHOLARSHIP",
    institution: "Grade 5 Scholarship Examination",
    qualification: "Royal College, Panadura",
    detail: "Scholarship Examination",
    status: "COMPLETED",
    highlight: "177",
    highlightLabel: "EXAMINATION MARKS",
  },
];

const diplomas = [
  {
    number: "01",
    title: "Diploma in Accounting & Business",
    institution: "AAT Sri Lanka",
    achievement: "MERIT",
    status: "COMPLETED",
  },
  {
    number: "02",
    title: "Diploma in English Language & Literature",
    institution: "Aquinas College of Higher Education",
    achievement: "MERIT",
    status: "COMPLETED",
  },
];

const certifications = [
  {
    number: "01",
    title: "Certifications in Java Programming with OOP Concepts",
    institution: "Institute of Digital Engineering Technology",
    status: "COMPLETED",
  },
  {
    number: "02",
    title: "Certification in Mobile App Development",
    institution: "Institute of Digital Engineering Technology",
    status: "IN PROGRESS",
  },
  {
    number: "03",
    title: "Certification in Artificial Intelligence, Machine Learning & Deep Learninng",
    institution: "Institute of Digital Engineering Technology",
    status: "COMPLETED",
  },
];

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">

        {/* SECTION INTRO */}
        <div className="education-heading">
          <span className="education-label">
            ACADEMIC BACKGROUND & LEARNING
          </span>

          <h2>
            Education & <span>Qualifications.</span>
          </h2>

          <p>
            My academic journey, professional diplomas, and
            industry-focused certifications.
          </p>
        </div>

        {/* ACADEMIC JOURNEY */}
        <div className="education-subheading">
          <span>01</span>
          <div>
            <h3>Academic Journey</h3>
            <p>My formal education and academic milestones.</p>
          </div>
        </div>

        <div className="education-academic-list">
          {academicJourney.map((item) => (
            <article className="education-academic-card" key={item.number}>
              <div className="education-academic-number">
                {item.number}
              </div>

              <div className="education-academic-content">
                <div className="education-academic-top">
                  <span className="education-type">
                    {item.category}
                  </span>

                  <span
                    className={`education-status ${
                      item.status === "CURRENTLY PURSUING"
                        ? "education-status-current"
                        : ""
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h4>{item.institution}</h4>
                <h5>{item.qualification}</h5>
                <p>{item.detail}</p>
              </div>

              <div className="education-result">
                <strong>{item.highlight}</strong>
                <span>{item.highlightLabel}</span>

                {item.zScore && (
                  <div className="education-zscore">
                    <span>Z-SCORE</span>
                    <strong>{item.zScore}</strong>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* DIPLOMAS */}
        <div className="education-subheading education-section-gap">
          <span>02</span>
          <div>
            <h3>Diplomas & Professional Qualifications</h3>
            <p>Additional academic and professional qualifications.</p>
          </div>
        </div>

        <div className="education-qualification-grid">
          {diplomas.map((diploma) => (
            <article className="education-qualification-card" key={diploma.number}>
              <div className="qualification-card-top">
                <span>{diploma.number}</span>
                <span className="education-status">{diploma.status}</span>
              </div>

              <span className="qualification-category">DIPLOMA</span>

              <h4>{diploma.title}</h4>
              <p>{diploma.institution}</p>

              <div className="qualification-merit">
                <span>RESULT</span>
                <strong>{diploma.achievement}</strong>
              </div>
            </article>
          ))}
        </div>

        {/* CERTIFICATIONS */}
        <div className="education-subheading education-section-gap">
          <span>03</span>
          <div>
            <h3>Certifications</h3>
            <p>Technical learning and continuous professional development.</p>
          </div>
        </div>

        <div className="education-certification-list">
          {certifications.map((certification) => (
            <article
              className="education-certification"
              key={certification.number}
            >
              <div className="certification-number">
                {certification.number}
              </div>

              <div className="certification-content">
                <h4>{certification.title}</h4>
                <p>{certification.institution}</p>
              </div>

              <span
                className={`education-status ${
                  certification.status === "IN PROGRESS"
                    ? "education-status-progress"
                    : ""
                }`}
              >
                {certification.status}
              </span>
            </article>
          ))}
        </div>

        <div className="education-bottom">
          <span></span>
          <p>Learning today. Building tomorrow.</p>
        </div>

      </div>
    </section>
  );
}
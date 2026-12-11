
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Link,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>
          <p>
            Have an opportunity, an idea, or just want to connect?
            I'd be happy to hear from you.
          </p>
        </div>

        <div className="contact-main">
          <div className="contact-message">
            <span className="contact-small-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>
              Let's turn your
              <br />
              ideas into reality.
            </h3>

            <p>
              I'm always interested in connecting with people,
              exploring new opportunities, and working on
              meaningful technology-driven projects.
            </p>

            <a
              href="mailto:sachincjayasinghe@gmail.com"
              className="contact-email-button"
            >
              <Mail size={18} />
              Send Me an Email
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-detail-item">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div>
                <span>EMAIL</span>
                <a href="mailto:sachincjayasinghe@gmail.com">
                  sachincjayasinghe@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon">
                <Link size={20} />
              </div>
              <div>
                <span>LINKEDIN</span>
                <a
                  href="https://www.linkedin.com/in/sachin-jayasinghe-32994a36a/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect with me
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div>
                <span>LOCATION</span>
                <p>Bandaragama, Sri Lanka</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-bottom">
          <div>
            <span className="contact-bottom-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <a href="#home" className="back-to-top">
            BACK TO TOP <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

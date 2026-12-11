
import {
  ArrowUpRight,
  ArrowUp,
  GitFork,
  Link,
  MessageCircle,
  Phone,
  Mail
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">

        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              SACHIN JAYASINGHE<span>.</span>
            </a>

            <p>
              Aspiring Data Engineer passionate about
              data, technology and building meaningful
              digital solutions.
            </p>

            <div className="footer-socials">
              <a href="https://www.linkedin.com/"
                target="_blank" rel="noopener noreferrer">
                <Link size={17} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>

              <a href="https://github.com/SachinJayasinghe-coder"
                target="_blank" rel="noopener noreferrer">
                <GitFork size={17} />
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>QUICK LINKS</h3>
            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-contact">
            <h3>LET'S CONNECT</h3>

            <p>
              Have an opportunity, collaboration or
              interesting idea? Let's talk.
            </p>

            <a
              href="https://wa.me/94778786639"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <MessageCircle size={19} />
              <span>
                <small>WHATSAPP</small>
                <strong>077 878 6639</strong>
              </span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href="tel:+94778786639"
              className="footer-contact-link"
            >
              <Phone size={19} />
              <span>
                <small>PHONE</small>
                <strong>077 878 6639</strong>
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href="mailto:sachincjayasinghe@gmail.om"
              className="footer-contact-link"
            >
              <Mail size={19} />
              <span>
                <small>EMAIL</small>
                <strong>sachincjayasinghe@gmail.com</strong>
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Sachin Jayasinghe. All rights reserved.</p>

          <span>Designed & Built with passion.</span>

          <a href="#home" className="footer-back-top">
            BACK TO TOP
            <ArrowUp size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}

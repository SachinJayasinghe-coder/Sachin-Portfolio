
"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Achievements", id: "achievements" },
  { name: "Leadership", id: "leadership" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 25);

      let current = "home";
      const activationLine = 180;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationLine) {
          current = section.id;
        }
      });

      // Keep the last section active when reaching the bottom of the page.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) current = lastSection.id;
      }

      setActive(current);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const navigateTo = (id: string) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <header className={`portfolio-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-inner">

        <a
          href="#home"
          className="navbar-brand"
          onClick={() => navigateTo("home")}
        >
          <span className="brand-name">SACHIN JAYASINGHE</span>
          <span className="brand-subtitle">DIGITAL PORTFOLIO</span>
        </a>

        <nav className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => navigateTo(link.id)}
              className={`navbar-link ${
                active === link.id ? "active" : ""
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="navbar-action">
          <a
            href="#contact"
            className="navbar-contact"
            onClick={() => navigateTo("contact")}
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={17} strokeWidth={2} />
          </a>
        </div>

        <button
          className="navbar-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <div className={`mobile-navigation ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => navigateTo(link.id)}
            className={`navbar-link ${
            active === link.id ? "active" : ""
            }`}
          >
            <span>{link.name}</span>
            <span className="nav-indicator" />
          </a>
        ))}

        <a
          href="#contact"
          className="mobile-contact"
          onClick={() => navigateTo("contact")}
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}

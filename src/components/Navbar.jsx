import { useState, useEffect } from "react";
import { NAV_LINKS, HERO } from "../constants/index";
import HireMe from "./HireMe";
export default function Navbar() {
  const [hireMeOpen, setHireMeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1.5rem, 5vw, 4rem)",
          background: scrolled ? "rgba(5,8,22,0.92)" : "rgba(5,8,22,0.6)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
          boxShadow: scrolled ? "0 4px 40px rgba(37,99,235,0.07)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1.3rem",
            letterSpacing: "-0.02em",
            color: "var(--text)",
            textDecoration: "none",
          }}
        >
          Z<span style={{ color: "var(--accent)" }}>.</span>Ali
        </a>

        <ul
          style={{
            display: "flex",
            gap: "2rem",
            listStyle: "none",
            alignItems: "center",
          }}
          className="nav-desktop"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: isActive ? "var(--text)" : "var(--muted)",
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                    position: "relative",
                    paddingBottom: "4px",
                    transition: "color 0.2s",
                  }}
                >
                  {link.label}
                  ]{" "}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      height: "1px",
                      width: isActive ? "100%" : "0%",
                      background: "var(--accent)",
                      transition: "width 0.3s ease",
                      boxShadow: "0 0 6px var(--accent)",
                    }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setHireMeOpen(true)}
          style={{
            padding: "0.5rem 1.25rem",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: 600,
            fontSize: "0.85rem",
            cursor: "none",
            fontFamily: "var(--font-body)",
            transition: "box-shadow 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 0 24px var(--glow)";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Hire Me
        </button>

        <button
          className="nav-mobile"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            padding: "4px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                background: "var(--text)",
                borderRadius: "2px",
                transition: "transform 0.3s, opacity 0.3s",
                transform: menuOpen
                  ? i === 0
                    ? "rotate(45deg) translate(5px,5px)"
                    : i === 2
                      ? "rotate(-45deg) translate(5px,-5px)"
                      : "none"
                  : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      <div
        style={{
          position: "fixed",
          top: "68px",
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(5,8,22,0.97)",
          backdropFilter: "blur(24px)",
          zIndex: 99,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2.5rem",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(link.href);
            }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 8vw, 3rem)",
              fontWeight: 800,
              color:
                activeSection === link.href.replace("#", "")
                  ? "var(--accent)"
                  : "var(--text)",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
              transition: `transform 0.4s ease ${i * 0.07}s, opacity 0.4s ease ${i * 0.07}s, color 0.2s`,
            }}
          >
            {link.label}
          </a>
        ))}

        <a
          href={`mailto:${HERO.email}`}
          style={{
            marginTop: "1rem",
            padding: "0.85rem 2.5rem",
            background: "var(--accent)",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: 600,
            fontSize: "1rem",
            textDecoration: "none",
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `transform 0.4s ease ${NAV_LINKS.length * 0.07}s, opacity 0.4s ease ${NAV_LINKS.length * 0.07}s`,
          }}
        >
          Hire Me ✉️
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
        @media (min-width: 769px) {
          .nav-desktop { display: flex !important; }
          .nav-mobile  { display: none !important; }
        }
      `}</style>
      {hireMeOpen && <HireMe onClose={() => setHireMeOpen(false)} />}
    </>
  );
}

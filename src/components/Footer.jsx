import { useState } from "react";
import { CONTACT, NAV_LINKS } from "../constants/index";

function TooltipLink({ href, label, tooltip }) {
  const [hovered, setHovered] = useState(false);

  return (
    <li style={{ position: "relative" }}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          fontSize: "0.85rem",
          color: hovered ? "var(--accent2)" : "var(--muted)",
          textDecoration: "none",
          transition: "color 0.2s",
          wordBreak: "break-all",
        }}
      >
        {label}
      </a>

      {tooltip && (
        <div
          style={{
            position: "absolute",
            bottom: "130%",
            left: 0,
            background: "var(--surface)",
            border: "1px solid var(--accent)",
            borderRadius: "8px",
            padding: "0.4rem 0.85rem",
            fontSize: "0.78rem",
            color: "var(--text)",
            whiteSpace: "nowrap",
            opacity: hovered ? 1 : 0,
            pointerEvents: "none",
            transition: "opacity 0.2s",
            boxShadow: "0 0 16px rgba(37,99,235,0.2)",
            zIndex: 10,
          }}
        >
          {tooltip}
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: "1rem",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderTop: "5px solid var(--accent)",
            }}
          />
        </div>
      )}
    </li>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        position: "relative",
        zIndex: 2,
        borderTop: "1px solid var(--border)",
        background: "rgba(13,18,36,0.6)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        className="container"
        style={{
          padding: "clamp(2.5rem, 6vw, 4rem) clamp(1.5rem, 5vw, 4rem)",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: "2.5rem",
        }}
      >
        <div>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.5rem",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              textDecoration: "none",
              display: "inline-block",
              marginBottom: "0.75rem",
            }}
          >
            Z<span style={{ color: "var(--accent)" }}>.</span>Ali
          </a>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--muted)",
              lineHeight: 1.7,
              maxWidth: "220px",
            }}
          >
            Frontend Developer crafting modern, immersive web experiences from
            D.I. Khan, Pakistan.
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "1.25rem",
              padding: "0.3rem 0.85rem",
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              borderRadius: "100px",
              fontSize: "0.75rem",
              color: "#4ade80",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 6px #22c55e",
                animation: "pulse 2s infinite",
              }}
            />
            Open to opportunities
          </div>
        </div>

        <div>
          <p
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "1.1rem",
            }}
          >
            Navigation
          </p>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.65rem",
            }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--muted)",
                    textDecoration: "none",
                    transition: "color 0.2s, padding-left 0.2s",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text)";
                    e.currentTarget.style.paddingLeft = "6px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--muted)";
                    e.currentTarget.style.paddingLeft = "0";
                  }}
                >
                  <span style={{ color: "var(--accent)", fontSize: "0.7rem" }}>
                    ▹
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "1.1rem",
            }}
          >
            Contact
          </p>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <TooltipLink
              href="https://mail.google.com"
              label="zaynalii@gmail.com"
            />

            <TooltipLink
              href="https://wa.me/923464236944"
              label={CONTACT.phone}
              tooltip="💬 WhatsApp: 03464236944"
            />

            <TooltipLink href={CONTACT.github} label="github.com/ZainAli176" />

            {CONTACT.linkedin && (
              <TooltipLink href={CONTACT.linkedin} label="LinkedIn" />
            )}
          </ul>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "1.25rem clamp(1.5rem, 5vw, 4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          © {year} Zain Ali. Designed & built with{" "}
          <span style={{ color: "#ef4444" }}>♥</span> and lots of{" "}
          <span style={{ color: "var(--accent)" }}>React</span>.
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            background: "none",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            padding: "0.4rem 0.9rem",
            fontSize: "0.78rem",
            color: "var(--muted)",
            transition: "color 0.2s, border-color 0.2s",
            fontFamily: "var(--font-body)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--text)";
            e.currentTarget.style.borderColor = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--muted)";
            e.currentTarget.style.borderColor = "var(--border)";
          }}
        >
          Back to top
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <polyline points="18,15 12,9 6,15" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
      `}</style>
    </footer>
  );
}

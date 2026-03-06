import { useState, useEffect } from "react";

export default function OpenToWork({ onHireMe }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!dismissed) setVisible(true);
    }, 3000);
    return () => clearTimeout(t);
  }, [dismissed]);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(false);
      },
      { threshold: 0.3 },
    );
    const contact = document.querySelector("#contact");
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);

  if (dismissed) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.75rem",
        right: "1.75rem",
        zIndex: 150,
        transform: visible ? "translateY(0)" : "translateY(120px)",
        opacity: visible ? 1 : 0,
        transition:
          "transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          background: "var(--surface)",
          border: `1px solid ${hovered ? "var(--accent)" : "var(--border)"}`,
          borderRadius: "14px",
          padding: "0.9rem 1.1rem",
          boxShadow: hovered
            ? "0 0 40px rgba(37,99,235,0.25), 0 16px 40px rgba(0,0,0,0.4)"
            : "0 8px 32px rgba(0,0,0,0.35)",
          transition: "border-color 0.3s, box-shadow 0.3s",
          maxWidth: "260px",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Top glow line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "1rem",
            right: "1rem",
            height: "1px",
            background: hovered
              ? "linear-gradient(90deg, transparent, var(--accent), transparent)"
              : "transparent",
            transition: "background 0.4s",
            boxShadow: hovered ? "0 0 8px var(--accent)" : "none",
          }}
        />

        <button
          onClick={() => {
            setVisible(false);
            setTimeout(() => setDismissed(true), 500);
          }}
          style={{
            position: "absolute",
            top: "0.6rem",
            right: "0.6rem",
            width: "20px",
            height: "20px",
            background: "none",
            border: "none",
            color: "var(--muted)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            transition: "color 0.2s",
            fontFamily: "var(--font-body)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "0.75rem",
            marginBottom: "0.85rem",
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent), #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "#fff",
              fontFamily: "var(--font-display)",
              boxShadow: "0 0 16px rgba(37,99,235,0.3)",
            }}
          >
            ZA
          </div>

          <div style={{ flex: 1, paddingRight: "1rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                marginBottom: "0.2rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  fontFamily: "var(--font-display)",
                }}
              >
                Zain Ali
              </span>
              {/* Open badge */}
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.1rem 0.45rem",
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  borderRadius: "100px",
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  color: "#4ade80",
                  letterSpacing: "0.05em",
                }}
              >
                <span
                  style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: "#22c55e",
                    boxShadow: "0 0 4px #22c55e",
                    animation: "pulse 2s infinite",
                  }}
                />
                OPEN
              </span>
            </div>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              Available for freelance & full-time roles 🚀
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setVisible(false);
            onHireMe();
          }}
          style={{
            width: "100%",
            padding: "0.6rem",
            background: hovered ? "var(--accent)" : "rgba(37,99,235,0.1)",
            border: `1px solid ${hovered ? "var(--accent)" : "rgba(37,99,235,0.25)"}`,
            borderRadius: "8px",
            color: hovered ? "#fff" : "var(--accent2)",
            fontSize: "0.8rem",
            fontWeight: 600,
            fontFamily: "var(--font-body)",
            cursor: "none",
            transition: "all 0.25s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          Let's work together
        </button>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.35; }
          }
        `}</style>
      </div>
    </div>
  );
}

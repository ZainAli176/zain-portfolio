import { useRef, useEffect, useState } from "react";
import { EXPERIENCE } from "../constants/index";

function useTimelineLine(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current.style.transform = "scaleY(1)";
        }
      },
      { threshold: 0.1 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
}

function ExpCard({ exp, index }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="reveal" style={{ transitionDelay: `${index * 0.15}s` }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          background: "var(--surface)",
          border: `1px solid ${hovered ? "var(--accent)" : "var(--border)"}`,
          borderRadius: "var(--radius)",
          padding: "clamp(1.5rem, 4vw, 2.25rem)",
          transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
          boxShadow: hovered
            ? "0 0 40px rgba(37,99,235,0.15), 0 12px 40px rgba(0,0,0,0.3)"
            : "0 2px 20px rgba(0,0,0,0.15)",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "2rem",
            right: "2rem",
            height: "1px",
            background: hovered
              ? "linear-gradient(90deg, transparent, var(--accent), transparent)"
              : "transparent",
            transition: "background 0.4s",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "0.35rem",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)",
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "-0.02em",
                marginBottom: "0.2rem",
              }}
            >
              {exp.role}
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
              <a
                href={exp.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: hovered ? "var(--accent2)" : "var(--muted)",
                  transition: "color 0.2s",
                  fontWeight: 500,
                }}
              >
                {exp.company}
              </a>
              {" · "}
              <span style={{ fontSize: "0.8rem" }}>{exp.duration}</span>
            </p>
          </div>

          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.25rem 0.85rem",
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
              borderRadius: "100px",
              fontSize: "0.75rem",
              color: "var(--accent2)",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--success)",
                boxShadow: "0 0 6px var(--success)",
                animation: "pulse 2s infinite",
                flexShrink: 0,
              }}
            />
            {exp.period}
          </span>
        </div>

        <div
          style={{
            height: "1px",
            background: "var(--border)",
            margin: "1.25rem 0",
          }}
        />

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
          }}
        >
          {(expanded ? exp.bullets : exp.bullets.slice(0, 3)).map((b, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: "0.75rem",
                fontSize: "0.9rem",
                color: "var(--muted)",
                lineHeight: 1.65,
                opacity: 0,
                animation: `fadeIn 0.4s ${i * 0.08}s forwards`,
              }}
            >
              <span
                style={{
                  color: "var(--accent)",
                  fontSize: "0.85rem",
                  marginTop: "0.15rem",
                  flexShrink: 0,
                }}
              >
                ▹
              </span>
              {b}
            </li>
          ))}
        </ul>

        {exp.bullets.length > 3 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            style={{
              marginTop: "1.1rem",
              background: "none",
              border: "none",
              color: "var(--accent2)",
              fontSize: "0.82rem",
              fontWeight: 500,
              cursor: "none",
              display: "flex",
              alignItems: "center",
              gap: "0.35rem",
              padding: 0,
              fontFamily: "var(--font-body)",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--accent2)")
            }
          >
            {expanded ? "Show less" : `Show ${exp.bullets.length - 3} more`}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s",
              }}
            >
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </button>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginTop: "1.5rem",
          }}
        >
          {exp.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const lineRef = useRef(null);
  useTimelineLine(lineRef);

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="reveal">
          <p className="section-label">Where I've worked</p>
          <h2 className="section-title">Experience</h2>
          <div className="section-divider" />
        </div>

        <div style={{ position: "relative", paddingLeft: "2rem" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "8px",
              bottom: 0,
              width: "1px",
              background:
                "linear-gradient(to bottom, var(--accent) 0%, rgba(37,99,235,0.1) 100%)",
              transformOrigin: "top",
              transform: "scaleY(0)",
              transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1)",
            }}
            ref={lineRef}
          />

          <div
            style={{
              position: "absolute",
              left: "-5px",
              top: "8px",
              width: "11px",
              height: "11px",
              borderRadius: "50%",
              background: "var(--accent)",
              boxShadow: "0 0 14px var(--accent)",
              zIndex: 1,
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            {EXPERIENCE.map((exp, i) => (
              <ExpCard key={i} exp={exp} index={i} />
            ))}
          </div>

          <div
            style={{
              marginTop: "2rem",
              paddingLeft: "0.25rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--success)",
                boxShadow: "0 0 10px var(--success)",
                animation: "pulse 2s infinite",
                flexShrink: 0,
                marginLeft: "-4px",
              }}
            />
            <span
              style={{
                fontSize: "0.8rem",
                color: "var(--muted)",
                fontStyle: "italic",
              }}
            >
              Currently here — building great things 🚀
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
      `}</style>
    </section>
  );
}

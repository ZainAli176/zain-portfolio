import { SKILLS_PRIMARY, SKILLS_SECONDARY } from "../constants/index";

const double = (arr) => [...arr, ...arr];

function MarqueeRow({ skills, reverse = false, speed = 30 }) {
  return (
    <div
      style={{
        overflow: "hidden",
        maskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "0.85rem",
          width: "max-content",
          animation: `marquee${reverse ? "Rev" : ""} ${speed}s linear infinite`,
        }}
      >
        {double(skills).map((skill, i) => (
          <SkillBadge key={i} skill={skill} />
        ))}
      </div>
    </div>
  );
}

function SkillBadge({ skill }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.55rem",
        padding: "0.55rem 1.1rem",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        fontSize: "0.85rem",
        fontWeight: 500,
        color: "var(--text)",
        whiteSpace: "nowrap",
        transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent)";
        e.currentTarget.style.boxShadow = "0 0 18px rgba(37,99,235,0.25)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <i
        className={skill.icon}
        style={{ fontSize: "1.15rem", lineHeight: 1 }}
      />
      {skill.name}
    </div>
  );
}

function RowLabel({ text }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "0.75rem",
      }}
    >
      <span
        style={{
          fontSize: "0.68rem",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--muted)",
          whiteSpace: "nowrap",
          minWidth: "80px",
        }}
      >
        {text}
      </span>
      <div
        style={{
          flex: 1,
          height: "1px",
          background: "var(--border)",
        }}
      />
    </div>
  );
}

const half = Math.ceil(SKILLS_PRIMARY.length / 2);
const ROW_1 = SKILLS_PRIMARY.slice(0, half);
const ROW_2 = SKILLS_PRIMARY.slice(half);

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ overflow: "hidden" }}>
      <div className="container">
        <div className="reveal">
          <p className="section-label">What I work with</p>
          <h2 className="section-title">Skills</h2>
          <div className="section-divider" />
        </div>
      </div>

      <div className="reveal" style={{ marginBottom: "3rem" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 clamp(1.5rem, 5vw, 4rem)",
            }}
          >
            <RowLabel text="Primary" />
          </div>
        </div>

        <div style={{ marginBottom: "0.85rem" }}>
          <MarqueeRow skills={ROW_1} reverse={false} speed={32} />
        </div>

        <MarqueeRow skills={ROW_2} reverse={true} speed={28} />
      </div>

      <div className="container">
        <div className="reveal delay-2">
          <RowLabel text="Also know" />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.85rem",
              marginTop: "0.25rem",
            }}
          >
            {SKILLS_SECONDARY.map((skill, i) => (
              <div
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  padding: "0.55rem 1.1rem",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "var(--muted)",
                  transition:
                    "border-color 0.25s, box-shadow 0.25s, transform 0.25s, color 0.25s",
                  cursor: "default",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.boxShadow =
                    "0 0 16px rgba(37,99,235,0.2)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.color = "var(--text)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                <i
                  className={skill.icon}
                  style={{ fontSize: "1.15rem", lineHeight: 1 }}
                />
                {skill.name}

                <span
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    background: "rgba(37,99,235,0.1)",
                    border: "1px solid rgba(37,99,235,0.2)",
                    borderRadius: "100px",
                    padding: "0.1rem 0.45rem",
                    marginLeft: "0.25rem",
                  }}
                >
                  learning
                </span>
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: "1.25rem",
              fontSize: "0.78rem",
              color: "var(--muted)",
              fontStyle: "italic",
            }}
          >
            * Explored through personal projects — continuously expanding my
            stack.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marqueeRev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        /* Pause on hover */
        div:has(> div[style*="marquee"]):hover > div {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}

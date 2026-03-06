import { useRef, useEffect } from "react";
import { ABOUT, HERO } from "../constants/index";

function useCounter(ref, target, duration = 1500) {
  useEffect(() => {
    if (!ref.current) return;
    const isFloat = target.toString().includes(".");
    const isPlus = target.toString().includes("+");
    const num = parseFloat(target);

    let start = null;
    let raf;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();

        function step(ts) {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 4);
          const current = isFloat
            ? (ease * num).toFixed(2)
            : Math.floor(ease * num);

          ref.current.textContent = current + (isPlus ? "+" : "");
          if (progress < 1) raf = requestAnimationFrame(step);
        }
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );

    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}

function StatCard({ num, label, delay }) {
  const numRef = useRef(null);
  useCounter(numRef, num, 1400);

  return (
    <div
      className="card reveal"
      style={{
        padding: "1.75rem",
        textAlign: "center",
        transitionDelay: delay,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "40%",
          height: "2px",
          background: "var(--accent)",
          boxShadow: "0 0 10px var(--glow)",
          borderRadius: "0 0 4px 4px",
        }}
      />

      <div
        ref={numRef}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 4vw, 2.8rem)",
          fontWeight: 800,
          color: "var(--accent)",
          lineHeight: 1,
          marginBottom: "0.5rem",
        }}
      >
        {num}
      </div>
      <div
        style={{
          fontSize: "0.78rem",
          color: "var(--muted)",
          fontWeight: 500,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function useSpotlight(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--sx", `${x}px`);
      el.style.setProperty("--sy", `${y}px`);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
}

export default function About() {
  const spotlightRef = useRef(null);
  useSpotlight(spotlightRef);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="reveal">
          <p className="section-label">Get to know me</p>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            gap: "clamp(2rem, 5vw, 5rem)",
            alignItems: "center",
          }}
        >
          <div>
            <div
              ref={spotlightRef}
              style={{
                position: "relative",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "clamp(1.5rem, 4vw, 2.5rem)",
                overflow: "hidden",
                "--sx": "50%",
                "--sy": "50%",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(300px circle at var(--sx) var(--sy), rgba(37,99,235,0.07), transparent 70%)",
                  pointerEvents: "none",
                  transition: "background 0.1s",
                }}
              />

              {ABOUT.bio.map((para, i) => (
                <p
                  key={i}
                  className="reveal"
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.975rem",
                    lineHeight: 1.8,
                    marginBottom: i < ABOUT.bio.length - 1 ? "1rem" : 0,
                    transitionDelay: `${i * 0.1}s`,
                  }}
                  dangerouslySetInnerHTML={{ __html: para }}
                />
              ))}

              <style>{`
                #about strong {
                  color: var(--text);
                  font-weight: 600;
                }
              `}</style>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1.5rem",
                marginTop: "1.5rem",
              }}
            >
              {[
                {
                  icon: (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  text: HERO.location,
                },
                {
                  icon: (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  text: HERO.email,
                  href: `mailto:${HERO.email}`,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "0.82rem",
                    color: "var(--muted)",
                  }}
                >
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      style={{
                        color: "var(--muted)",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "var(--accent2)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "var(--muted)")
                      }
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {ABOUT.stats.map((stat, i) => (
              <StatCard
                key={i}
                num={stat.num}
                label={stat.label}
                delay={`${i * 0.1}s`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_9t84p6h";
const EMAILJS_TEMPLATE_ID = "template_9bu716n";
const EMAILJS_PUBLIC_KEY = "XeHO3s6PYFVO88JWp";

const INQUIRY_TYPES = [
  {
    id: "freelance",
    label: "💼 Freelance Project",
    desc: "One-time or ongoing work",
  },
  {
    id: "fulltime",
    label: "🏢 Full-time Role",
    desc: "Looking to hire me full time",
  },
  {
    id: "collaboration",
    label: "🤝 Collaboration",
    desc: "Let's build something together",
  },
  {
    id: "hello",
    label: "👋 Just saying hi",
    desc: "No agenda, just connecting",
  },
];

const inputStyle = (focused) => ({
  width: "100%",
  padding: "0.75rem 1rem",
  background: "rgba(255,255,255,0.03)",
  border: `1px solid ${focused ? "var(--accent)" : "var(--border)"}`,
  borderRadius: "8px",
  color: "var(--text)",
  fontSize: "0.9rem",
  fontFamily: "var(--font-body)",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  boxShadow: focused ? "0 0 0 3px rgba(37,99,235,0.12)" : "none",
  resize: "none",
});

function StepBar({ current, total }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "0.4rem",
        marginBottom: "1.75rem",
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: "3px",
            borderRadius: "2px",
            background: i < current ? "var(--accent)" : "var(--border)",
            boxShadow: i < current ? "0 0 8px var(--glow)" : "none",
            transition: "background 0.4s, box-shadow 0.4s",
          }}
        />
      ))}
    </div>
  );
}

function Step1({ value, onChange, onNext }) {
  return (
    <div style={{ animation: "stepIn 0.35s ease" }}>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.3rem",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: "0.4rem",
          letterSpacing: "-0.02em",
        }}
      >
        What are you looking for?
      </h3>
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--muted)",
          marginBottom: "1.25rem",
        }}
      >
        Pick the option that best describes your need.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.6rem",
          marginBottom: "1.5rem",
        }}
      >
        {INQUIRY_TYPES.map((type) => {
          const selected = value === type.id;
          return (
            <button
              key={type.id}
              onClick={() => onChange(type.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                padding: "0.85rem 1rem",
                background: selected
                  ? "rgba(37,99,235,0.12)"
                  : "rgba(255,255,255,0.02)",
                border: `1px solid ${selected ? "var(--accent)" : "var(--border)"}`,
                borderRadius: "8px",
                color: selected ? "var(--text)" : "var(--muted)",
                textAlign: "left",
                cursor: "none",
                transition: "all 0.2s",
                boxShadow: selected ? "0 0 16px rgba(37,99,235,0.15)" : "none",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                if (!selected) {
                  e.currentTarget.style.borderColor = "rgba(37,99,235,0.4)";
                  e.currentTarget.style.color = "var(--text)";
                }
              }}
              onMouseLeave={(e) => {
                if (!selected) {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--muted)";
                }
              }}
            >
              {/* Radio circle */}
              <div
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  border: `2px solid ${selected ? "var(--accent)" : "var(--border)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "border-color 0.2s",
                }}
              >
                {selected && (
                  <div
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "var(--accent)",
                      boxShadow: "0 0 6px var(--accent)",
                    }}
                  />
                )}
              </div>

              <div>
                <div style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                  {type.label}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--muted)",
                    marginTop: "0.1rem",
                  }}
                >
                  {type.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={onNext}
        disabled={!value}
        className="btn btn-primary"
        style={{
          width: "100%",
          justifyContent: "center",
          opacity: value ? 1 : 0.4,
          cursor: value ? "none" : "default",
          transition: "opacity 0.2s",
        }}
      >
        Continue
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12,5 19,12 12,19" />
        </svg>
      </button>
    </div>
  );
}

function Step2({ name, email, onName, onEmail, onNext, onBack }) {
  const [focusedName, setFocusedName] = useState(false);
  const [focusedEmail, setFocusedEmail] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const valid = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email);

  return (
    <div style={{ animation: "stepIn 0.35s ease" }}>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.3rem",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: "0.4rem",
          letterSpacing: "-0.02em",
        }}
      >
        Nice! Who are you?
      </h3>
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--muted)",
          marginBottom: "1.25rem",
        }}
      >
        So I know who to reply to.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          marginBottom: "1.5rem",
        }}
      >
        <div>
          <label
            style={{
              display: "block",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "0.4rem",
            }}
          >
            Your Name
          </label>
          <input
            ref={nameRef}
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => onName(e.target.value)}
            onFocus={() => setFocusedName(true)}
            onBlur={() => setFocusedName(false)}
            style={inputStyle(focusedName)}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: "0.4rem",
            }}
          >
            Your Email
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => onEmail(e.target.value)}
            onFocus={() => setFocusedEmail(true)}
            onBlur={() => setFocusedEmail(false)}
            onKeyDown={(e) => e.key === "Enter" && valid && onNext()}
            style={inputStyle(focusedEmail)}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button
          onClick={onBack}
          className="btn btn-outline"
          style={{ flex: 1, justifyContent: "center" }}
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!valid}
          className="btn btn-primary"
          style={{
            flex: 2,
            justifyContent: "center",
            opacity: valid ? 1 : 0.4,
            cursor: valid ? "none" : "default",
          }}
        >
          Continue
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12,5 19,12 12,19" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Step3({ message, onChange, onNext, onBack, loading }) {
  const [focused, setFocused] = useState(false);
  const valid = message.trim().length > 5;

  return (
    <div style={{ animation: "stepIn 0.35s ease" }}>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.3rem",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: "0.4rem",
          letterSpacing: "-0.02em",
        }}
      >
        Tell me more 💬
      </h3>
      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--muted)",
          marginBottom: "1.25rem",
        }}
      >
        Share any details, ideas, or questions you have.
      </p>

      <div style={{ marginBottom: "1.5rem" }}>
        <textarea
          rows={5}
          placeholder="Hi Zain, I'd love to discuss..."
          value={message}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={inputStyle(focused)}
          autoFocus
        />
        <div
          style={{
            textAlign: "right",
            fontSize: "0.72rem",
            color: message.length > 10 ? "var(--accent)" : "var(--muted)",
            marginTop: "0.35rem",
            transition: "color 0.2s",
          }}
        >
          {message.length} chars
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button
          onClick={onBack}
          disabled={loading}
          className="btn btn-outline"
          style={{ flex: 1, justifyContent: "center" }}
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!valid || loading}
          className="btn btn-primary"
          style={{
            flex: 2,
            justifyContent: "center",
            opacity: valid && !loading ? 1 : 0.4,
            cursor: valid && !loading ? "none" : "default",
          }}
        >
          {loading ? (
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ animation: "spin 0.8s linear infinite" }}
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Sending...
            </>
          ) : (
            <>Send Message 🚀</>
          )}
        </button>
      </div>
    </div>
  );
}

function StepSuccess({ name, onClose }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "1rem 0",
        animation: "stepIn 0.4s ease",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "rgba(34,197,94,0.12)",
          border: "2px solid rgba(34,197,94,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1.5rem",
          animation: "popIn 0.5s cubic-bezier(0.175,0.885,0.32,1.275)",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22c55e"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <polyline
            points="20,6 9,17 4,12"
            style={{
              animation: "drawCheck 0.4s 0.3s ease forwards",
              strokeDasharray: 20,
              strokeDashoffset: 20,
            }}
          />
        </svg>
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.4rem",
          fontWeight: 800,
          color: "var(--text)",
          letterSpacing: "-0.02em",
          marginBottom: "0.5rem",
        }}
      >
        Message sent! 🎉
      </h3>

      <p
        style={{
          fontSize: "0.875rem",
          color: "var(--muted)",
          lineHeight: 1.7,
          marginBottom: "0.75rem",
        }}
      >
        Thanks <strong style={{ color: "var(--text)" }}>{name}</strong>! I got
        your message and will get back to you as soon as possible.
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.3rem 0.85rem",
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: "100px",
          fontSize: "0.75rem",
          color: "#4ade80",
          marginBottom: "2rem",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#22c55e",
            boxShadow: "0 0 6px #22c55e",
          }}
        />
        Usually replies within 24 hours
      </div>

      <button
        onClick={onClose}
        className="btn btn-outline"
        style={{ width: "100%", justifyContent: "center" }}
      >
        Close
      </button>
    </div>
  );
}

export default function HireMe({ onClose }) {
  const [step, setStep] = useState(1);
  const [inquiryType, setInquiryType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const overlayRef = useRef(null);

  const onOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          inquiry_type:
            INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label ||
            inquiryType,
          message,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setStep(4);
    } catch (err) {
      setError("Something went wrong. Please try emailing me directly.");
    } finally {
      setLoading(false);
    }
  };

  const TOTAL_STEPS = 3;

  return (
    <div
      ref={overlayRef}
      onClick={onOverlayClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5,8,22,0.85)",
        backdropFilter: "blur(8px)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        animation: "fadeIn 0.25s ease",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "clamp(1.5rem, 5vw, 2.25rem)",
          position: "relative",
          boxShadow:
            "0 0 60px rgba(37,99,235,0.15), 0 32px 64px rgba(0,0,0,0.5)",
          animation: "slideUp 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "2rem",
            right: "2rem",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, var(--accent), transparent)",
            boxShadow: "0 0 10px var(--accent)",
          }}
        />

        {step !== 4 && (
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "1.1rem",
              right: "1.1rem",
              width: "30px",
              height: "30px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              color: "var(--muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}

        {step <= 3 && <StepBar current={step} total={TOTAL_STEPS} />}

        {step <= 3 && (
          <p
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "0.75rem",
            }}
          >
            Step {step} of {TOTAL_STEPS}
          </p>
        )}

        {/* Steps */}
        {step === 1 && (
          <Step1
            value={inquiryType}
            onChange={setInquiryType}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step2
            name={name}
            email={email}
            onName={setName}
            onEmail={setEmail}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <Step3
            message={message}
            onChange={setMessage}
            onNext={handleSubmit}
            onBack={() => setStep(2)}
            loading={loading}
          />
        )}
        {step === 4 && <StepSuccess name={name} onClose={onClose} />}

        {error && (
          <p
            style={{
              marginTop: "1rem",
              fontSize: "0.8rem",
              color: "#f87171",
              textAlign: "center",
            }}
          >
            {error}
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes stepIn  { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes popIn   { from { transform: scale(0); } to { transform: scale(1); } }
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes drawCheck { to { stroke-dashoffset: 0; } }
      `}</style>
    </div>
  );
}

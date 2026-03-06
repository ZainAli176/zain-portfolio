import { useState, useEffect, useRef } from "react";
import { HERO, CONTACT } from "../constants/index";

const COMMANDS = [
  {
    group: "Navigation",
    items: [
      {
        id: "home",
        label: "Go to Home",
        icon: "🏠",
        action: () =>
          document
            .querySelector("#hero")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "about",
        label: "Go to About",
        icon: "👤",
        action: () =>
          document
            .querySelector("#about")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "experience",
        label: "Go to Experience",
        icon: "💼",
        action: () =>
          document
            .querySelector("#experience")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "skills",
        label: "Go to Skills",
        icon: "🛠",
        action: () =>
          document
            .querySelector("#skills")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "projects",
        label: "Go to Projects",
        icon: "🚀",
        action: () =>
          document
            .querySelector("#projects")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "contact",
        label: "Go to Contact",
        icon: "📬",
        action: () =>
          document
            .querySelector("#contact")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
    ],
  },
  {
    group: "Actions",
    items: [
      {
        id: "cv",
        label: "Download CV",
        icon: "📄",
        action: () => {
          const a = document.createElement("a");
          a.href = "/Zain_Ali_Resume.pdf";
          a.download = "Zain_Ali_Resume.pdf";
          a.click();
        },
      },
      {
        id: "email",
        label: "Send Email",
        icon: "✉️",
        action: () => window.open(`mailto:${CONTACT.email}`),
      },
      {
        id: "github",
        label: "Open GitHub",
        icon: "🐙",
        action: () => window.open(CONTACT.github, "_blank"),
      },
      {
        id: "top",
        label: "Scroll to Top",
        icon: "⬆️",
        action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      },
    ],
  },
  {
    group: "Theme",
    items: [
      {
        id: "copy",
        label: "Copy Email Address",
        icon: "📋",
        action: () =>
          navigator.clipboard
            .writeText(CONTACT.email)
            .then(() => alert("Email copied!")),
      },
    ],
  },
];

export default function CommandPalette({ onClose, onHireMe }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const ALL_COMMANDS = [
    ...COMMANDS[0].items,
    {
      id: "hireme",
      label: "Hire Me — Open Form",
      icon: "💬",
      action: onHireMe,
    },
    ...COMMANDS[1].items,
    ...COMMANDS[2].items,
  ];

  const filtered = query.trim()
    ? ALL_COMMANDS.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase()),
      )
    : ALL_COMMANDS;

  const grouped = query.trim()
    ? [{ group: "Results", items: filtered }]
    : [
        { group: "Navigation", items: COMMANDS[0].items },
        {
          group: "Actions",
          items: [
            {
              id: "hireme",
              label: "Hire Me — Open Form",
              icon: "💬",
              action: onHireMe,
            },
            ...COMMANDS[1].items,
          ],
        },
        { group: "Other", items: COMMANDS[2].items },
      ];

  const flatItems = grouped.flatMap((g) => g.items);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, flatItems.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const item = flatItems[active];
        if (item) {
          item.action();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, flatItems]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (item) => {
    item.action();
    onClose();
  };

  let flatIndex = -1;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(5,8,22,0.88)",
        backdropFilter: "blur(10px)",
        zIndex: 300,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "clamp(5rem, 15vh, 10rem)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "560px",
          margin: "0 1rem",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          overflow: "hidden",
          boxShadow:
            "0 0 80px rgba(37,99,235,0.2), 0 32px 64px rgba(0,0,0,0.6)",
          animation: "slideDown 0.25s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: "var(--text)",
              fontSize: "0.975rem",
              fontFamily: "var(--font-body)",
              caretColor: "var(--accent)",
            }}
          />
          <kbd
            style={{
              padding: "0.2rem 0.5rem",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid var(--border)",
              borderRadius: "5px",
              fontSize: "0.7rem",
              color: "var(--muted)",
              fontFamily: "monospace",
            }}
          >
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          style={{
            maxHeight: "380px",
            overflowY: "auto",
            padding: "0.5rem",
          }}
        >
          {grouped.map((group) => (
            <div key={group.group}>
              <p
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  padding: "0.5rem 0.75rem 0.3rem",
                }}
              >
                {group.group}
              </p>
              {group.items.map((item) => {
                flatIndex++;
                const idx = flatIndex;
                const isActive = active === idx;
                return (
                  <div
                    key={item.id}
                    data-index={idx}
                    onClick={() => run(item)}
                    onMouseEnter={() => setActive(idx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.85rem",
                      padding: "0.65rem 0.75rem",
                      borderRadius: "8px",
                      background: isActive
                        ? "rgba(37,99,235,0.12)"
                        : "transparent",
                      border: `1px solid ${isActive ? "rgba(37,99,235,0.25)" : "transparent"}`,
                      cursor: "none",
                      transition: "background 0.15s, border-color 0.15s",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1rem",
                        width: "28px",
                        textAlign: "center",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </span>
                    <span
                      style={{
                        fontSize: "0.875rem",
                        color: isActive ? "var(--text)" : "var(--muted)",
                        fontWeight: isActive ? 500 : 400,
                        transition: "color 0.15s",
                        flex: 1,
                      }}
                    >
                      {item.label}
                    </span>
                    {isActive && (
                      <kbd
                        style={{
                          padding: "0.15rem 0.45rem",
                          background: "rgba(37,99,235,0.15)",
                          border: "1px solid rgba(37,99,235,0.3)",
                          borderRadius: "4px",
                          fontSize: "0.65rem",
                          color: "var(--accent2)",
                          fontFamily: "monospace",
                        }}
                      >
                        ↵
                      </kbd>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "2.5rem 1rem",
                color: "var(--muted)",
                fontSize: "0.875rem",
              }}
            >
              No results for "
              <strong style={{ color: "var(--text)" }}>{query}</strong>"
            </div>
          )}
        </div>

        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "0.6rem 1.25rem",
            display: "flex",
            gap: "1.25rem",
            alignItems: "center",
          }}
        >
          {[
            { keys: ["↑", "↓"], label: "navigate" },
            { keys: ["↵"], label: "select" },
            { keys: ["ESC"], label: "close" },
          ].map(({ keys, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.7rem",
                color: "var(--muted)",
              }}
            >
              {keys.map((k) => (
                <kbd
                  key={k}
                  style={{
                    padding: "0.15rem 0.4rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    fontFamily: "monospace",
                    fontSize: "0.68rem",
                    color: "var(--muted2)",
                  }}
                >
                  {k}
                </kbd>
              ))}
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { HERO } from "../constants/index";
import * as THREE from "three";
import { gsap } from "gsap";

function useTyping(roles, elRef) {
  useEffect(() => {
    if (!elRef.current) return;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function tick() {
      const current = roles[roleIndex];
      if (!deleting) {
        elRef.current.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 80);
      } else {
        elRef.current.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timer = setTimeout(tick, 400);
          return;
        }
        timer = setTimeout(tick, 40);
      }
    }

    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, []);
}

function useThreeScene(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.innerWidth < 768) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.offsetWidth / canvas.offsetHeight,
      0.1,
      100,
    );
    camera.position.z = 5;

    const geo = new THREE.IcosahedronGeometry(1.6, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const ringGeo = new THREE.TorusGeometry(2.2, 0.008, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.2,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.005, 8, 120),
      new THREE.MeshBasicMaterial({
        color: 0x2563eb,
        transparent: true,
        opacity: 0.12,
      }),
    );
    ring2.rotation.x = Math.PI / 5;
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    const particleCount = 80;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: 0.025,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let mouseX = 0,
      mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    let raf;
    const clock = new THREE.Clock();

    function animate() {
      raf = requestAnimationFrame(animate);
      if (!visible) return;

      const t = clock.getElapsedTime();

      mesh.rotation.x = t * 0.12 + mouseY * 0.3;
      mesh.rotation.y = t * 0.18 + mouseX * 0.3;

      ring.rotation.z = t * 0.08;
      ring2.rotation.z = -t * 0.05;
      ring2.rotation.x = t * 0.04;

      particles.rotation.y = t * 0.02;
      particles.rotation.x = t * 0.01;

      mat.opacity = 0.28 + 0.1 * Math.sin(t * 0.8);

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      renderer.dispose();
      geo.dispose();
      mat.dispose();
    };
  }, []);
}

function useGSAPName(nameRef) {
  useEffect(() => {
    if (!nameRef.current) return;

    const chars = nameRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { y: "110%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.055,
        delay: 0.3,
      },
    );
  }, []);
}

function SplitName({ name }) {
  return name.split("").map((char, i) =>
    char === " " ? (
      <span key={i} style={{ display: "inline-block", width: "0.28em" }} />
    ) : (
      <span
        key={i}
        className="char"
        style={{
          display: "inline-block",
          overflow: "hidden",
          lineHeight: 1,
        }}
      >
        {char}
      </span>
    ),
  );
}

export default function Hero({ onHireMe }) {
  const canvasRef = useRef(null);
  const typingRef = useRef(null);
  const nameRef = useRef(null);

  useThreeScene(canvasRef);
  useTyping(HERO.roles, typingRef);
  useGSAPName(nameRef);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "68px",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "55%",
          height: "100%",
          zIndex: 1,
          opacity: 0.85,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "10%",
          transform: "translate(0, -50%)",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div
        className="container"
        style={{ position: "relative", zIndex: 2, width: "100%" }}
      >
        <div style={{ maxWidth: "680px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.35rem 1rem",
              border: "1px solid var(--border)",
              borderRadius: "100px",
              fontSize: "0.78rem",
              color: "var(--muted)",
              marginBottom: "1.75rem",
              background: "rgba(13,18,36,0.7)",
              backdropFilter: "blur(8px)",
              opacity: 0,
              animation: "heroFadeUp 0.6s 0.1s forwards",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "var(--success)",
                boxShadow: "0 0 8px var(--success)",
                animation: "pulse 2s infinite",
                flexShrink: 0,
              }}
            />
            Available for opportunities
          </div>
          <div
            style={{
              marginTop: "1.5rem",
              marginLeft: "1.2rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.75rem",
              color: "var(--muted)",
              opacity: 0,
              animation: "heroFadeUp 0.6s 2.3s forwards",
            }}
          >
            <kbd
              style={{
                padding: "0.2rem 0.5rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
                borderRadius: "5px",
                fontSize: "0.7rem",
                fontFamily: "monospace",
                color: "var(--muted2)",
              }}
            >
              Ctrl
            </kbd>
            +
            <kbd
              style={{
                padding: "0.2rem 0.5rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
                borderRadius: "5px",
                fontSize: "0.7rem",
                fontFamily: "monospace",
                color: "var(--muted2)",
              }}
            >
              K
            </kbd>
            <span>to open command palette</span>
          </div>

          <div
            ref={nameRef}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.8rem, 10vw, 8rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
              marginBottom: "1rem",
              overflow: "hidden",
            }}
          >
            <div style={{ overflow: "hidden" }}>
              <SplitName name="Zain" />
            </div>
            <div style={{ overflow: "hidden" }}>
              <span style={{ color: "var(--accent)" }}>
                <SplitName name="Ali" />
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
              color: "var(--muted)",
              fontWeight: 300,
              marginBottom: "1.25rem",
              opacity: 0,
              animation: "heroFadeUp 0.6s 1.3s forwards",
              minHeight: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            I'm a{" "}
            <span
              style={{
                color: "var(--text)",
                fontWeight: 500,
                borderRight: "2px solid var(--accent)",
                paddingRight: "3px",
                minWidth: "1ch",
              }}
              ref={typingRef}
            />
          </div>

          <p
            style={{
              fontSize: "0.975rem",
              color: "var(--muted)",
              maxWidth: "480px",
              lineHeight: 1.75,
              marginBottom: "2.5rem",
              opacity: 0,
              animation: "heroFadeUp 0.6s 1.6s forwards",
            }}
          >
            {HERO.description}
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              opacity: 0,
              animation: "heroFadeUp 0.6s 1.9s forwards",
            }}
          >
            <button onClick={onHireMe} className="btn btn-primary">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Hire Me
            </button>
            <a href={HERO.cv} download className="btn btn-outline">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </a>
            <a
              href={HERO.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginTop: "2.5rem",
              fontSize: "0.8rem",
              color: "var(--muted)",
              opacity: 0,
              animation: "heroFadeUp 0.6s 2.1s forwards",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {HERO.location}
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "0.65rem",
          color: "var(--muted)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          opacity: 0,
          animation: "heroFadeUp 0.6s 2.5s forwards",
          zIndex: 2,
        }}
      >
        Scroll
        <div
          style={{
            width: "1px",
            height: "44px",
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 0.8; }
          50%       { transform: scaleY(0.6); opacity: 0.3; }
        }
        @media (max-width: 768px) {
          #hero canvas { display: none; }
        }
      `}</style>
    </section>
  );
}

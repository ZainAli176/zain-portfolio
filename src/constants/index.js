export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "Zain Ali",
  roles: [
    "Frontend Developer",
    "Next.js Engineer",
    "React Specialist",
    "UI Craftsman",
  ],
  description:
    "I build fast, modern, and visually immersive web experiences. Currently interning at Osso AI, crafting interfaces that users love.",
  location: "Rawalpindi, Pakistan",
  email: "zaynalii176@gmail.com",
  github: "https://github.com/ZainAli176",
  cv: "/Zain_Ali_Resume.pdf",
};

export const ABOUT = {
  bio: [
    "I'm a <strong>Frontend Developer</strong> from Rawalpindi, Pakistan, with a passion for building web experiences that are not just functional — but unforgettable.",
    "Currently interning at <strong>Osso AI</strong>, I work daily with React, Next.js, TypeScript, and Tailwind CSS to craft interfaces that are fast, accessible, and visually sharp.",
    "I graduated with a <strong>BSSE from Gomal University</strong> and have been building real-world projects ever since — from AI-powered tools to social platforms.",
  ],
  stats: [
    { num: "8+", label: "Projects Shipped" },
    { num: "1", label: "Internship" },
    { num: "3+", label: "Years Coding" },
  ],
};

export const EXPERIENCE = [
  {
    role: "Frontend Developer Intern",
    company: "Osso AI",
    url: "https://osso-ai.com",
    period: "Sep 2025 – Present",
    duration: "6 months",
    bullets: [
      "Developed and maintained responsive UIs using Next.js, TypeScript, and Tailwind CSS.",
      "Integrated RESTful APIs and third-party services including Clerk authentication and Stripe.",
      "Implemented real-time features using WebSockets in collaboration with the backend team.",
      "Improved component architecture with Shadcn UI and Framer Motion animations.",
      "Participated in code reviews, improving overall code quality and best practices.",
      "Assisted in debugging, performance optimization, and deployment of production features.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Clerk",
      "Stripe",
      "WebSockets",
    ],
  },
];

export const SKILLS_PRIMARY = [
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Next.js", icon: "devicon-nextjs-plain" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain colored" },
  { name: "Shadcn UI", icon: "devicon-react-original" },
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "Express.js", icon: "devicon-express-original" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "Supabase", icon: "devicon-supabase-plain colored" },
  { name: "Three.js", icon: "devicon-threejs-original" },
  { name: "Framer Motion", icon: "devicon-react-original" },
  { name: "GSAP", icon: "devicon-javascript-plain colored" },
  { name: "WebSockets", icon: "devicon-nodejs-plain" },
  { name: "Clerk Auth", icon: "devicon-react-original" },
  { name: "Zod", icon: "devicon-typescript-plain" },
  { name: "Git / GitHub", icon: "devicon-github-original" },
  { name: "AI Integration", icon: "devicon-python-plain colored" },
];

export const SKILLS_SECONDARY = [
  { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
  { name: "WordPress", icon: "devicon-wordpress-plain colored" },
];

export const PROJECTS = [
  {
    title: "AI Resume Improver",
    description:
      "AI-powered resume enhancement tool built with Next.js and Google Gemini AI. Features ATS optimization and smart suggestions — deployed live on Vercel.",
    tags: ["Next.js", "Gemini AI", "TypeScript", "Tailwind CSS"],
    github: null,
    live: "https://resume-improver-ecru.vercel.app/",
    featured: true,
  },
  {
    title: "TypeMaster",
    description:
      "Advanced typing speed app with multiple game modes (Time, Words, Quote, Custom), profession-specific word banks, Ghost Mode, global leaderboard via Supabase, keystroke heatmap, and race track UI.",
    tags: [
      "Next.js",
      "React 19",
      "Tailwind CSS v4",
      "Supabase",
      "Zustand",
      "Framer Motion",
      "Recharts",
    ],
    github: "https://github.com/ZainAli176/typing_speed_app",
    live: null,
    featured: true,
  },
  {
    title: "Personal Portfolio",
    description:
      "This portfolio itself! Built with React, Three.js, GSAP, and Framer Motion. Features a 3D hero scene, custom cursor with trail effect, Ctrl+K command palette, multi-step hire me form powered by EmailJS, infinite skill marquee, and smooth Lenis scroll.",
    tags: [
      "React",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "EmailJS",
      "Tailwind CSS",
    ],
    github: "https://github.com/ZainAli176/portfolio",
    live: "https://zainali.dev",
    featured: true,
  },
  {
    title: "Movie Hive",
    description:
      "Full-featured movie browsing app integrating the TMDB API. Includes Clerk authentication, dark mode, and a polished Shadcn UI interface.",
    tags: ["Next.js", "TypeScript", "Shadcn UI", "Clerk", "TMDB API"],
    github: "https://github.com/ZainAli176/Movie-Hive",
    live: null,
    featured: true,
  },
  {
    title: "Bookverse Social App",
    description:
      "Social platform for book lovers to search, save, and share books. Built with Next.js and the Open Library API with Clerk authentication.",
    tags: ["Next.js", "Open Library API", "Clerk", "Tailwind CSS"],
    github: "https://github.com/ZainAli176/Bookverse-social-app",
    live: null,
  },
  {
    title: "NexStore",
    description:
      "E-commerce product listing app consuming the FakeStore API with smooth Framer Motion animations and a clean Shadcn UI design.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Shadcn UI"],
    github: "https://github.com/ZainAli176/nex-store",
    live: null,
  },
  {
    title: "Next Notes",
    description:
      "Notes application built on the Tiptap rich-text editor using Next.js and TypeScript. Create, save, and manage notes with a clean UI.",
    tags: ["Next.js", "TypeScript", "Tiptap"],
    github: "https://github.com/ZainAli176/Next-Notes",
    live: null,
  },
  {
    title: "MetaNext",
    description:
      "Metaverse-themed website UI showcasing modern frontend design principles, animations, and immersive visual effects.",
    tags: ["JavaScript", "HTML", "CSS", "Animations"],
    github: "https://github.com/ZainAli176/MetaNext",
    live: null,
  },
];

export const CONTACT = {
  email: "zaynalii176@gmail.com",
  github: "https://github.com/ZainAli176",
  linkedin: "https://www.linkedin.com/in/zain-ali160/",
  phone: "+92 346 4236944",
};

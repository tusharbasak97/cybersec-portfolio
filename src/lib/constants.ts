// ──────────────────────────────────────────────
// Portfolio Configuration — All content lives here
// ──────────────────────────────────────────────

export const siteConfig = {
  name: "CyberPortfolio",
  title: "Cybersecurity Analyst | IT Support Engineer | Full-Stack Builder",
  description:
    "Portfolio of Tushar Basak (@tusharbasak97) — Cybersecurity Analyst, Technical Consultant, and IT Support Engineer showcasing security tooling, full-stack projects, and defense credentials.",
  url: "https://tusharbasak.vercel.app/",
  ogImage: "/og.png",
  author: "Tushar Basak",
};

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Lab", href: "#homelab" },
  { label: "Achievements", href: "#achievements" },
  { label: "Blog", href: "#blog" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const heroData = {
  greeting: "Hello, I'm",
  name: "Tushar Basak",
  titles: [
    "Cybersecurity Analyst",
    "IT Support Engineer",
    "Technical Consultant",
    "Linux & Network Enthusiast",
    "SOC Operations Analyst",
    "Full-Stack Security Builder",
  ],
  description:
    "Defending digital infrastructure through proactive threat detection, system hardening, and secure web engineering. MCA graduate and Tata Strive | SAP India cybersecurity trainee.",
  stats: [
    { label: "Years Experience", value: 3, suffix: "+" },
    { label: "Repositories", value: 22, suffix: "+" },
    { label: "Active Credential", value: 1, suffix: "" },
    { label: "MCA CGPA", value: 8, suffix: ".92" },
    { label: "Roadmap Targets", value: 5, suffix: "" },
    { label: "Endpoints Supported", value: 100, suffix: "+" },
  ],
  resumeUrl: "/resume.pdf",
  socialLinks: {
    github: "https://github.com/tusharbasak97",
    linkedin: "https://www.linkedin.com/in/tusharbasak97/",
    hackthebox: "https://tusharbasak.vercel.app/",
    tryhackme: "https://tryhackme.com/p/tusharbasak97",
  },
};

export const aboutData = {
  bio: [
    "I'm Tushar Basak (@tusharbasak97), an MCA Postgraduate (8.92 CGPA, Manipal University Jaipur) and B.Sc Distinction graduate working at the intersection of Cybersecurity Operations, IT Infrastructure Support, and Full-Stack Development.",
    "Certified through the Tata Strive | SAP India Cybersecurity Trainee program (Sep 2024), I combine practical Linux, networking, and endpoint troubleshooting experience from Secure Life HR Service Private Ltd. with hands-on security engineering.",
    "Outside daily IT and security operations, I build open-source security utilities like PassG and TodoPomo alongside production full-stack Next.js and client web platforms hosted across GitHub and Vercel.",
  ],
  mission:
    "To build resilient digital infrastructure through proactive defense, secure-by-default engineering, and continuous learning.",
  vision:
    "Reliable, privacy-respecting systems where security telemetry and clean software architecture reinforce one another.",
  timeline: [
    { year: "2016–2019", title: "B.Sc (68.5% Distinction)", description: "Swami Vivekananda Subharti University, Meerut — Science & Computing Foundations" },
    { year: "2021–2023", title: "MCA [PG] (8.92 CGPA)", description: "Manipal University Jaipur — Master of Computer Applications" },
    { year: "2023–2024", title: "Technical Consultant", description: "Secure Life HR Service Private Ltd. (Jan'23 – May'24)" },
    { year: "Sep 2024", title: "Cybersecurity Trainee", description: "Tata Strive | SAP India — Certified Hands-On Cybersecurity Defense" },
    { year: "2024–2026", title: "IT Support Engineer (Off-Role)", description: "Secure Life HR Service Private Ltd. (Oct'24 – Aug'26)" },
    { year: "2026–2027", title: "Security Tooling & Roadmap", description: "Building open-source apps while targeting Security+, eJPT, GSEC, CISSP & OSCP" },
  ],
};

export interface Skill {
  name: string;
  proficiency: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  projects: number;
  description: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Linux",
    icon: "🐧",
    skills: [
      { name: "Ubuntu / Debian", proficiency: 92, level: "Expert", projects: 12, description: "Server administration, hardening, automation" },
      { name: "Kali Linux", proficiency: 90, level: "Expert", projects: 14, description: "Security auditing, labs, TryHackMe workflows" },
      { name: "CentOS / RHEL", proficiency: 82, level: "Advanced", projects: 6, description: "Enterprise Linux fundamentals and system hygiene" },
      { name: "Shell & System Internals", proficiency: 88, level: "Advanced", projects: 10, description: "Process monitoring, systemd, troubleshooting" },
    ],
  },
  {
    category: "Networking",
    icon: "🌐",
    skills: [
      { name: "TCP/IP & DNS", proficiency: 90, level: "Expert", projects: 10, description: "Packet flow diagnostics, troubleshooting, HTTP security" },
      { name: "Firewall Management", proficiency: 86, level: "Advanced", projects: 8, description: "iptables, UFW, traffic filtering and segmentation" },
      { name: "VPN / Remote Access", proficiency: 85, level: "Advanced", projects: 6, description: "Secure endpoint connectivity & troubleshooting" },
      { name: "VLAN & Segmentation", proficiency: 80, level: "Advanced", projects: 5, description: "Network isolation & zero-trust lab concepts" },
    ],
  },
  {
    category: "Security",
    icon: "🛡️",
    skills: [
      { name: "Wireshark", proficiency: 90, level: "Expert", projects: 12, description: "Packet inspection, protocol troubleshooting" },
      { name: "Nmap", proficiency: 90, level: "Expert", projects: 14, description: "Network discovery and port enumeration" },
      { name: "Burp Suite", proficiency: 82, level: "Advanced", projects: 8, description: "Web request inspection and OWASP testing" },
      { name: "Splunk / ELK Basics", proficiency: 78, level: "Advanced", projects: 5, description: "Log aggregation and security triage concepts" },
      { name: "Wazuh / IDS Labs", proficiency: 80, level: "Advanced", projects: 4, description: "Host alerting & compliance experimentation" },
      { name: "Metasploit", proficiency: 78, level: "Intermediate", projects: 6, description: "Lab vulnerability validation & defense awareness" },
    ],
  },
  {
    category: "Programming",
    icon: "💻",
    skills: [
      { name: "Python", proficiency: 92, level: "Expert", projects: 15, description: "Security scripting, FastAPI, Streamlit & CLI automation" },
      { name: "JavaScript / TypeScript", proficiency: 90, level: "Expert", projects: 16, description: "Next.js, React, Express & client web security" },
      { name: "Bash", proficiency: 88, level: "Advanced", projects: 14, description: "Linux administration and workflow automation" },
      { name: "SQL / Prisma", proficiency: 84, level: "Advanced", projects: 8, description: "PostgreSQL schemas, SQLite, parameterized queries" },
    ],
  },
  {
    category: "Cloud & WebOps",
    icon: "☁️",
    skills: [
      { name: "Vercel & Edge Deployments", proficiency: 90, level: "Expert", projects: 12, description: "Security headers, CSP tuning, serverless builds" },
      { name: "Docker", proficiency: 82, level: "Advanced", projects: 6, description: "Containerized labs & isolated runtime setups" },
      { name: "Git & GitHub", proficiency: 94, level: "Expert", projects: 22, description: "Clean commit workflows, GitHub Pages, CI hygiene" },
      { name: "Cloudflare Turnstile & Auth", proficiency: 84, level: "Advanced", projects: 5, description: "Bot defense, NextAuth/RBAC & API rate limiting" },
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  securityImpact: "Low" | "Medium" | "High" | "Critical";
  github?: string;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    title: "PassG — Password Generator & Breach Checker",
    description: "Zero-knowledge password entropy generator with k-anonymity HaveIBeenPwned breach checking and dual UI themes.",
    longDescription: "Client-side cryptographic password generator and HIBP range-query breach check using Web Crypto CSPRNG.",
    techStack: ["HTML5", "Tailwind CSS", "JavaScript", "Web Crypto API", "HIBP API"],
    tags: ["Security", "AppSec", "Privacy"],
    difficulty: "Advanced",
    securityImpact: "High",
    github: "https://github.com/tusharbasak97/passG",
    liveUrl: "https://tusharbasak97.github.io/passG/",
  },
  {
    title: "Elyvix — Cyberpunk Tech Showcase",
    description: "Interactive Three.js WebGL sphere showcase built with Next.js, Tailwind CSS v4, and dynamic sitemap/SEO.",
    longDescription: "Three.js powered cyberpunk hardware & learning experience built for Elyvix / Tushar Basak.",
    techStack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "SEO"],
    tags: ["Web", "Three.js", "Architecture"],
    difficulty: "Advanced",
    securityImpact: "Medium",
    github: "https://github.com/tusharbasak97/elyvix",
  },
  {
    title: "Main Portfolio — tusharbasak.vercel.app",
    description: "Production Next.js developer and cybersecurity portfolio showcasing verified credentials, experience, and flagship builds.",
    longDescription: "Flagship personal website connecting resume downloads, Tata Strive credential PDF, and repository live links.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    tags: ["Portfolio", "Web", "Production"],
    difficulty: "Advanced",
    securityImpact: "Medium",
    github: "https://github.com/tusharbasak97/website",
    liveUrl: "https://tusharbasak.vercel.app/",
  },
  {
    title: "TodoPomo — Zero-Knowledge Focus PWA",
    description: "Offline-first focus timer and task tracker with service worker caching and strict client-side storage.",
    longDescription: "Zero-tracking Pomodoro timer and task list engineered with Service Workers, Wake Lock, and modular vanilla JS.",
    techStack: ["JavaScript", "PWA", "Service Worker", "CSS3", "LocalStorage"],
    tags: ["PWA", "Privacy", "Automation"],
    difficulty: "Intermediate",
    securityImpact: "Medium",
    github: "https://github.com/tusharbasak97/todopomo",
    liveUrl: "https://tusharbasak97.github.io/todopomo/",
  },
  {
    title: "Aayu Sanjeevni — Healthcare Platform",
    description: "Full-stack Next.js healthcare portal with Prisma/PostgreSQL, RBAC admin dashboard, HTML sanitization, and Cloudinary media.",
    longDescription: "Medical services CMS featuring server-side sanitization, admin auth guards, and optimized asset management.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Resend", "Cloudinary"],
    tags: ["AppSec", "Full-Stack", "Compliance"],
    difficulty: "Expert",
    securityImpact: "High",
    github: "https://github.com/tusharbasak97/aayu-sanjeevni",
  },
  {
    title: "Vayu / Sodhak — Air Purifier E-Commerce",
    description: "Static-first multi-page product storefront with Express server, dynamic cart drawer, and AQI monitoring concepts.",
    longDescription: "Full multi-page air purification brand catalog featuring interactive sizing calculators and filter subscription tools.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Express.js", "JSON-LD"],
    tags: ["Web", "Full-Stack", "Architecture"],
    difficulty: "Advanced",
    securityImpact: "Medium",
    github: "https://github.com/tusharbasak97/vayu",
  },
  {
    title: "BVDB — Community Healthcare Directory",
    description: "Fast single-page blood donor and health directory paired with mobile UPI QR support and optimized JS.",
    longDescription: "Clean healthcare directory engineered for rapid lookup and low-bandwidth accessibility.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    tags: ["Web", "Community"],
    difficulty: "Intermediate",
    securityImpact: "Low",
    github: "https://github.com/tusharbasak97/bvdb",
  },
  {
    title: "BasakPort — Streamlit Security Portfolio",
    description: "Python Streamlit multi-page interactive portfolio showcasing credentials, technical writing, and contact routing.",
    longDescription: "Multi-page Streamlit app refactored with cross-platform Pathlib asset resolution and clean dependency specs.",
    techStack: ["Python", "Streamlit", "Pathlib", "CSS3"],
    tags: ["Python", "Automation"],
    difficulty: "Intermediate",
    securityImpact: "Low",
    github: "https://github.com/tusharbasak97/basakport",
  },
  {
    title: "Link-in-Bio Dark Hub",
    description: "Minimalist dark-themed social hub consolidating Vercel portfolio, TryHackMe, Medium, LinkedIn, and GitHub links.",
    longDescription: "Fast GitHub Pages hub acting as the unified directory across all repositories.",
    techStack: ["HTML5", "CSS3", "GitHub Pages", "SEO"],
    tags: ["Web", "Portfolio"],
    difficulty: "Beginner",
    securityImpact: "Low",
    github: "https://github.com/tusharbasak97/link-in-bio-website-dark",
    liveUrl: "https://tusharbasak97.github.io/link-in-bio-website-dark/",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  status: "Completed" | "In Progress" | "Planned";
  credentialUrl?: string;
  color: string;
}

export const certificationsData: Certification[] = [
  {
    name: "Cybersecurity Trainee",
    issuer: "Tata Strive | SAP India",
    date: "Sep 2024",
    status: "Completed",
    credentialUrl: "https://tusharbasak.vercel.app/assets/Strive.pdf",
    color: "oklch(85% 0.18 155)",
  },
  { name: "CompTIA Security+", issuer: "CompTIA", date: "2027 Target", status: "Planned", color: "oklch(60% 0.20 25)" },
  { name: "eJPT", issuer: "INE Security", date: "2027 Target", status: "Planned", color: "oklch(75% 0.15 235)" },
  { name: "GIAC GSEC", issuer: "SANS / GIAC", date: "2027 Target", status: "Planned", color: "oklch(75% 0.16 75)" },
  { name: "CISSP", issuer: "ISC²", date: "2027 Target", status: "Planned", color: "oklch(72% 0.17 145)" },
  { name: "OSCP", issuer: "OffSec", date: "2027 Target", status: "Planned", color: "oklch(65% 0.20 290)" },
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experienceData: Experience[] = [
  {
    title: "IT Support Engineer (Project-Based, Off-Role)",
    company: "Secure Life HR Service Private Ltd.",
    period: "Oct 2024 — Aug 2026",
    description:
      "Delivering enterprise endpoint troubleshooting, OS hardening, access hygiene, and incident escalation for project operations.",
    achievements: [
      "Resolved hardware, networking, and workstation security issues across multi-user environments",
      "Maintained OS patching hygiene, peripheral compliance, and standard endpoint baselines",
      "Supported onboarding access provisioning and SLA-driven technical issue resolution",
    ],
    technologies: ["Linux", "Windows", "Networking", "Endpoint Support", "IT Operations"],
  },
  {
    title: "Technical Consultant",
    company: "Secure Life HR Service Private Ltd.",
    period: "Jan 2023 — May 2024",
    description:
      "Provided technical consulting, workflow automation guidance, and infrastructure support for organizational IT operations.",
    achievements: [
      "Audited operational software workflows and advised on reliable tooling improvements",
      "Assisted engineering and support staff with structured root-cause diagnostics",
      "Standardized technical documentation and troubleshooting runbooks",
    ],
    technologies: ["Systems Troubleshooting", "Technical Consulting", "Documentation", "Web Tooling"],
  },
  {
    title: "Cybersecurity Trainee",
    company: "Tata Strive | SAP India",
    period: "Completed Sep 2024",
    description:
      "Intensive instructor-led training covering defensive security operations, Linux/network hardening, and web vulnerability assessment.",
    achievements: [
      "Completed hands-on modules in packet analysis, Nmap reconnaissance, and OWASP defense",
      "Practiced log triage workflows and Linux privilege hygiene in simulated lab environments",
      "Earned verified completion credential issued Sep 07, 2024",
    ],
    technologies: ["Wireshark", "Nmap", "Kali Linux", "Burp Suite", "SOC Fundamentals"],
  },
];

export interface HomelabNode {
  id: string;
  label: string;
  type: "server" | "firewall" | "switch" | "router" | "cloud" | "vm" | "monitoring";
  description: string;
  specs?: string;
  x: number;
  y: number;
}

export const homelabData: HomelabNode[] = [
  { id: "router", label: "Edge Gateway", type: "router", description: "NAT, DNS filtering, local segmentation", x: 50, y: 10 },
  { id: "firewall", label: "pfSense / UFW", type: "firewall", description: "Stateful firewall rules & VLAN policies", x: 50, y: 25 },
  { id: "core-switch", label: "Virtual Switch", type: "switch", description: "Isolated lab subnet bridging", x: 50, y: 40 },
  { id: "proxmox1", label: "Linux Host", type: "server", description: "Ubuntu Workstation — Docker & KVM Labs", x: 25, y: 55 },
  { id: "proxmox2", label: "App Sandbox", type: "server", description: "Isolated test environment for Next.js & APIs", x: 50, y: 55 },
  { id: "nas", label: "Backup Node", type: "server", description: "Local snapshot & recovery lab", x: 75, y: 55 },
  { id: "ad", label: "OWASP Lab", type: "vm", description: "Web vulnerability & input sanitization testing", x: 15, y: 72 },
  { id: "siem", label: "SIEM Lab", type: "monitoring", description: "Log parsing, alert rules & triage practice", x: 38, y: 72 },
  { id: "ids", label: "Packet Capture", type: "monitoring", description: "Wireshark / tcpdump traffic inspection", x: 62, y: 72 },
  { id: "kali", label: "Kali Linux VM", type: "vm", description: "Authorized CTF & TryHackMe room host", x: 85, y: 72 },
  { id: "docker", label: "Docker Compose", type: "server", description: "Isolated PostgreSQL & API containers", x: 30, y: 88 },
  { id: "grafana", label: "Sysmon / Health", type: "monitoring", description: "Host resource & uptime telemetry", x: 70, y: 88 },
];

export const homelabConnections: [string, string][] = [
  ["router", "firewall"],
  ["firewall", "core-switch"],
  ["core-switch", "proxmox1"],
  ["core-switch", "proxmox2"],
  ["core-switch", "nas"],
  ["proxmox1", "ad"],
  ["proxmox1", "siem"],
  ["proxmox1", "docker"],
  ["proxmox2", "ids"],
  ["nas", "kali"],
  ["nas", "grafana"],
];

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  slug: string;
  url: string;
}

export const blogData: BlogPost[] = [
  {
    title: "Password Security Without Leakage: k-Anonymity in PassG",
    excerpt: "How client-side Web Crypto entropy generation pairs with 5-character SHA-1 prefix queries to check breached passwords safely.",
    date: "2026-02-10",
    readTime: "6 min",
    category: "AppSec",
    tags: ["Web Crypto", "Privacy", "HIBP"],
    slug: "k-anonymity-passg",
    url: "https://medium.com/@tusharbasak97/",
  },
  {
    title: "Hardening Next.js Contact Routes with CSP & Turnstile",
    excerpt: "Practical lessons configuring Content-Security-Policy frames, server-side rate limiting, and fail-closed mail delivery.",
    date: "2026-01-22",
    readTime: "8 min",
    category: "Web Security",
    tags: ["Next.js", "CSP", "Turnstile"],
    slug: "hardening-nextjs-csp",
    url: "https://medium.com/@tusharbasak97/",
  },
  {
    title: "Linux Troubleshooting Essentials for Support Engineers",
    excerpt: "Field notes on diagnosing permissions, port bindings, service failures, and network latency cleanly on Ubuntu systems.",
    date: "2025-11-18",
    readTime: "7 min",
    category: "Linux",
    tags: ["Linux", "Troubleshooting", "Operations"],
    slug: "linux-troubleshooting-essentials",
    url: "https://medium.com/@tusharbasak97/",
  },
  {
    title: "Packet Inspection Fundamentals with Wireshark & Nmap",
    excerpt: "Building practical network visibility from TCP handshake inspection to service enumeration in controlled labs.",
    date: "2024-10-05",
    readTime: "9 min",
    category: "Network Security",
    tags: ["Wireshark", "Nmap", "Blue Team"],
    slug: "wireshark-nmap-fundamentals",
    url: "https://medium.com/@tusharbasak97/",
  },
];

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  help           — Show this help message
  whoami         — Display Tushar Basak profile info
  skills         — List technical & security skills
  projects       — Show repositories under @tusharbasak97
  certifications — List verified credential & 2027 roadmap
  contact        — Contact information
  resume         — Download resume link
  clear          — Clear terminal
  neofetch       — System info
  ifconfig       — Network interfaces
  ls             — List workspace directory
  cat about.txt  — About me
  history        — Sample commands
  ping           — Ping test
  ssh            — Security notice
  matrix         — Enter the matrix`,

  whoami: `┌──────────────────────────────────────────┐
│  Tushar Basak (@tusharbasak97)           │
│  Cybersecurity Analyst | CyberBasak      │
│  IT Support Engineer · MCA (8.92 CGPA)   │
│                                          │
│  Location: India                         │
│  Status: Available for opportunities     │
└──────────────────────────────────────────┘`,

  neofetch: `        .-/+oossssoo+/-.           tushar@cybersec
     \`:+ssssssssssssssssss+:\`       ─────────────────
   -+ssssssssssssssssssyyssss+-     OS: Ubuntu / Kali Linux
  .ossssssssssssssssssdMMMNysssso.  Role: Cybersecurity Analyst
 /ssssssssssshdmmNNmmyNMMMMhssssss/ Degree: MCA (8.92 CGPA)
+ssssssssshmydMMMMMMMNddddyssssssss+Cert: Tata Strive | SAP India
/sssssssshNMMMyhhyyyyhmNMMMNhssssssss/
.ssssssssdMMMNhsssssssssshNMMMdssssssss.
+sssshhhyNMMNyssssssssssssyNMMMysssssss+Editor: Neovim / VS Code
ossyNMMMNyMMhsssssssssssssshmmmhsssssssRepos: 22+ Open Source
+sssshhhyNMMNyssssssssssssyNMMMysssssss+Host: tusharbasak.vercel.app
.ssssssssdMMMNhsssssssssshNMMMdssssssss.
 /sssssssshNMMMyhhyyyyhdNMMMNhssssssss/ Profile: github.com/tusharbasak97
  +sssssssssdmydMMMMMMMMddddyssssssss+  THM: tryhackme.com/p/tusharbasak97
   /ssssssssssshdmNNNNmyNMMMMhssssss/
    .ossssssssssssssssssdMMMNysssso.
      -+sssssssssssssssssyyyssss+-
        \`:+ssssssssssssssssss+:\`
            .-/+oossssoo+/-.`,

  ifconfig: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 10.0.0.100  netmask 255.255.255.0  broadcast 10.0.0.255
        txqueuelen 1000  (Ethernet)

wg0: flags=209<UP,POINTOPOINT,RUNNING,NOARP>  mtu 1420
        inet 10.13.37.1  netmask 255.255.255.0`,

  "ip addr": `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536
    inet 127.0.0.1/8 scope host lo
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 10.0.0.100/24 brd 10.0.0.255 scope global eth0`,

  ls: `-rw-r--r--  about.txt
drwxr-xr-x  projects/
drwxr-xr-x  certifications/
drwxr-xr-x  skills/
drwxr-xr-x  homelab/
-rw-r--r--  resume.pdf
-rw-r--r--  contact.txt`,

  "cat about.txt": `═══════════════════════════════════════════
  Tushar Basak — Cybersecurity & Web Dev
═══════════════════════════════════════════

MCA Postgraduate (Manipal University Jaipur, 8.92 CGPA)
and B.Sc Distinction graduate combining IT infrastructure
experience with hands-on cybersecurity defense.

Credentials:
  → Cybersecurity Trainee — Tata Strive | SAP India (Sep 2024)
  → 2027 Roadmap: Security+, eJPT, GSEC, CISSP, OSCP`,

  ping: `PING tusharbasak.vercel.app (10.0.0.100) 56(84) bytes of data.
64 bytes from 10.0.0.100: icmp_seq=1 ttl=64 time=0.042 ms
64 bytes from 10.0.0.100: icmp_seq=2 ttl=64 time=0.038 ms
--- tusharbasak.vercel.app ping statistics ---
2 packets transmitted, 2 received, 0% packet loss`,

  ssh: `╔══════════════════════════════════════════╗
║  Authorized Portfolio Terminal Session   ║
║  User: tushar@cybersec (@tusharbasak97)  ║
╚══════════════════════════════════════════╝`,

  contact: `┌─── Contact Information ────────────────┐
│                                        │
│  📧 Email:    tusharbasak97@gmail.com  │
│  🔗 LinkedIn: /in/tusharbasak97        │
│  🐙 GitHub:   /tusharbasak97           │
│  🎯 THM:      /p/tusharbasak97         │
│  🌐 Web:      tusharbasak.vercel.app   │
│                                        │
│  Status: Open to opportunities         │
└────────────────────────────────────────┘`,

  resume: `📄 Resume available for download at:
   → /resume.pdf
   → https://tusharbasak.vercel.app/assets/resume.pdf`,

  history: `  1  nmap -sV -sC 10.0.0.0/24
  2  sudo tcpdump -i eth0 -nn
  3  python3 -m py_compile app.py
  4  git status
  5  npm run lint`,

  matrix: `Wake up, Neo...
The Matrix has you...
Follow the white rabbit.

🐇 Knock, knock.`,

  skills: `┌─── Technical Skills ───────────────────┐
│                                        │
│  🐍  Python     █████████████████░ 92% │
│  🌐  JS / Next  ████████████████░░ 90% │
│  🐧  Linux      █████████████████░ 92% │
│  🛡️  Security   ████████████████░░ 88% │
│  🔍  Wireshark  ████████████████░░ 90% │
│  ⚙️  Bash/Git   █████████████████░ 90% │
│                                        │
└────────────────────────────────────────┘`,

  projects: `┌─── Selected Repositories (@tusharbasak97) ──┐
│                                              │
│  [01] PassG — Entropy & HIBP Checker         │
│  [02] Elyvix — Three.js Cyberpunk Showcase   │
│  [03] Website — tusharbasak.vercel.app       │
│  [04] TodoPomo — Zero-Knowledge Focus PWA    │
│  [05] Aayu Sanjeevni — Healthcare Portal     │
│  [06] Vayu / Sodhak — Purifier Storefront    │
│                                              │
└──────────────────────────────────────────────┘`,

  certifications: `┌─── Credentials & 2027 Roadmap ─────────────┐
│                                            │
│  ✅ Tata Strive | SAP India  [Sep 2024]    │
│  📋 CompTIA Security+        [2027 Target] │
│  📋 eJPT                     [2027 Target] │
│  📋 GIAC GSEC                [2027 Target] │
│  📋 CISSP                    [2027 Target] │
│  📋 OSCP                     [2027 Target] │
│                                            │
└────────────────────────────────────────────┘`,
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/tusharbasak97", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/tusharbasak97/", icon: "linkedin" },
  { name: "TryHackMe", url: "https://tryhackme.com/p/tusharbasak97", icon: "tryhackme" },
  { name: "Medium", url: "https://medium.com/@tusharbasak97/", icon: "medium" },
  { name: "Portfolio", url: "https://tusharbasak.vercel.app/", icon: "globe" },
  { name: "Email", url: "mailto:tusharbasak97@gmail.com", icon: "email" },
];

export const securityQuotes = [
  "\"Security is always going to be a cat and mouse game.\" — Kevin Mitnick",
  "\"The only truly secure system is one that is powered off.\" — Gene Spafford",
  "\"There are only two types of companies: those that have been hacked and those that will be.\" — Robert Mueller",
  "\"In the world of cybersecurity, the weakest link is always the human.\" — Kevin Mitnick",
  "\"Privacy is not an option, and it shouldn't be the price we accept for just getting on the Internet.\" — Gary Kovacs",
];

// ── Achievements ─────────────────────────
export interface Achievement {
  title: string;
  description: string;
  icon: string;
  metric: string;
  color: string;
}

export const achievementsData: Achievement[] = [
  { title: "MCA Distinction", description: "Graduated Master of Computer Applications from Manipal University Jaipur with strong academic standing.", icon: "🎓", metric: "8.92 CGPA", color: "oklch(85% 0.18 155)" },
  { title: "Tata Strive Certified", description: "Completed structured Cybersecurity Trainee program backed by Tata Strive and SAP India (Sep 2024).", icon: "🛡️", metric: "Sep 2024", color: "oklch(75% 0.15 235)" },
  { title: "Open Source Suite", description: "Authored and maintained 22+ public web, cybersecurity, and Python repositories under @tusharbasak97.", icon: "🌐", metric: "22+ Repos", color: "oklch(72% 0.17 145)" },
  { title: "IT Operations Experience", description: "Hands-on experience across Technical Consulting and IT Support Engineering at Secure Life HR Service Pvt. Ltd.", icon: "💼", metric: "3+ Years", color: "oklch(75% 0.16 75)" },
  { title: "B.Sc Distinction", description: "Completed Bachelor of Science at Swami Vivekananda Subharti University, Meerut with Distinction.", icon: "📚", metric: "68.5%", color: "oklch(65% 0.20 290)" },
  { title: "Technical Writing", description: "Sharing engineering walkthroughs, defensive setups, and cybersecurity insights on Medium.", icon: "📝", metric: "Medium", color: "oklch(75% 0.15 235)" },
  { title: "TryHackMe Practice", description: "Active defensive and offensive hands-on room completion at tryhackme.com/p/tusharbasak97.", icon: "🔥", metric: "Active Labs", color: "oklch(60% 0.20 25)" },
  { title: "Full-Stack Hardening", description: "Implemented fail-closed server validation, HTML sanitization, CSP tuning, and k-anonymity lookup tools.", icon: "🔒", metric: "AppSec Focus", color: "oklch(88% 0.18 135)" },
];

// ── GitHub Overview Data ─────────────────
export const githubStatsData = {
  username: "tusharbasak97",
  totalRepos: 22,
  totalStars: 15,
  totalCommits: 450,
  followers: 10,
  languages: [
    { name: "TypeScript / JS", percentage: 44, color: "oklch(58% 0.14 260)" },
    { name: "Python", percentage: 26, color: "oklch(55% 0.10 250)" },
    { name: "HTML / CSS", percentage: 20, color: "oklch(52% 0.18 25)" },
    { name: "Bash / SQL", percentage: 10, color: "oklch(82% 0.15 130)" },
  ],
  pinnedRepos: [
    { name: "website", description: "Canonical personal developer & cybersecurity portfolio on Vercel", stars: 5, forks: 1, language: "TypeScript", languageColor: "oklch(58% 0.14 260)" },
    { name: "passG", description: "Zero-knowledge password entropy & HIBP k-anonymity breach checker", stars: 4, forks: 1, language: "JavaScript", languageColor: "oklch(75% 0.16 75)" },
    { name: "elyvix", description: "Interactive Three.js cyberpunk showcase & telemetry landing app", stars: 3, forks: 0, language: "TypeScript", languageColor: "oklch(58% 0.14 260)" },
    { name: "todopomo", description: "Offline-first focus & Pomodoro PWA with dark-mode persistence", stars: 2, forks: 0, language: "JavaScript", languageColor: "oklch(75% 0.16 75)" },
    { name: "aayu-sanjeevni", description: "Full-stack Next.js healthcare portal with Prisma & sanitized CMS", stars: 2, forks: 0, language: "TypeScript", languageColor: "oklch(58% 0.14 260)" },
    { name: "cybersec-portfolio", description: "Interactive dark terminal & SOC visualization security portfolio", stars: 2, forks: 0, language: "TypeScript", languageColor: "oklch(58% 0.14 260)" },
  ],
  contributionData: [
    4, 2, 5, 3, 0, 1, 6, 3, 7, 2, 4, 5, 1, 0,
    3, 6, 8, 2, 4, 1, 5, 7, 3, 2, 6, 4, 1, 0,
    5, 3, 7, 4, 2, 6, 8, 1, 3, 5, 4, 2, 7, 3,
    2, 5, 3, 1, 6, 4, 0, 2, 5, 7,
  ],
};

// ── Certifications Timeline ──────────────
export interface CertTimelineItem {
  name: string;
  status: "Completed" | "In Progress" | "Planned";
  year: string;
  color: string;
}

export const certTimelineData: CertTimelineItem[] = [
  { name: "Tata Strive | SAP India (Cybersecurity)", status: "Completed", year: "2024", color: "oklch(85% 0.18 155)" },
  { name: "CompTIA Security+", status: "Planned", year: "2027", color: "oklch(60% 0.20 25)" },
  { name: "eJPT", status: "Planned", year: "2027", color: "oklch(75% 0.15 235)" },
  { name: "GIAC GSEC", status: "Planned", year: "2027", color: "oklch(75% 0.16 75)" },
  { name: "CISSP", status: "Planned", year: "2027", color: "oklch(72% 0.17 145)" },
  { name: "OSCP", status: "Planned", year: "2027", color: "oklch(65% 0.20 290)" },
];

// ── Network Visualization ────────────────
export interface NetworkNode {
  id: string;
  label: string;
  type: "endpoint" | "server" | "firewall" | "router" | "cloud" | "attacker" | "soc";
  x: number;
  y: number;
}

export const networkVisNodes: NetworkNode[] = [
  { id: "internet", label: "Internet", type: "cloud", x: 50, y: 8 },
  { id: "attacker", label: "Threat Actor", type: "attacker", x: 15, y: 20 },
  { id: "fw-ext", label: "External FW", type: "firewall", x: 50, y: 25 },
  { id: "dmz-web", label: "Web Server", type: "server", x: 30, y: 40 },
  { id: "dmz-mail", label: "Mail Server", type: "server", x: 70, y: 40 },
  { id: "fw-int", label: "Internal FW", type: "firewall", x: 50, y: 55 },
  { id: "ids", label: "IDS/IPS", type: "soc", x: 80, y: 55 },
  { id: "core-sw", label: "Core Switch", type: "router", x: 50, y: 70 },
  { id: "ws1", label: "Workstation", type: "endpoint", x: 20, y: 85 },
  { id: "ws2", label: "Workstation", type: "endpoint", x: 40, y: 85 },
  { id: "srv-db", label: "Database", type: "server", x: 60, y: 85 },
  { id: "soc", label: "SOC / SIEM", type: "soc", x: 80, y: 85 },
];

export const networkVisConnections: [string, string][] = [
  ["internet", "fw-ext"],
  ["attacker", "internet"],
  ["fw-ext", "dmz-web"],
  ["fw-ext", "dmz-mail"],
  ["fw-ext", "fw-int"],
  ["fw-int", "ids"],
  ["fw-int", "core-sw"],
  ["core-sw", "ws1"],
  ["core-sw", "ws2"],
  ["core-sw", "srv-db"],
  ["core-sw", "soc"],
  ["ids", "soc"],
];

// ── Attack Surface Layers ────────────────
export const attackSurfaceLayers = [
  { name: "SIEM", color: "oklch(85% 0.18 155)", radius: 0.95 },
  { name: "SOC", color: "oklch(72% 0.17 145)", radius: 0.85 },
  { name: "Endpoint", color: "oklch(75% 0.15 235)", radius: 0.75 },
  { name: "Cloud", color: "oklch(50% 0.20 260)", radius: 0.65 },
  { name: "VPN", color: "oklch(65% 0.20 290)", radius: 0.55 },
  { name: "IPS", color: "oklch(75% 0.16 75)", radius: 0.45 },
  { name: "IDS", color: "oklch(60% 0.20 25)", radius: 0.35 },
  { name: "Firewall", color: "oklch(60% 0.20 25)", radius: 0.25 },
];

// ── Keyboard Shortcuts ───────────────────
export const keyboardShortcuts = [
  { keys: ["g", "h"], label: "Go to Home", action: "#home" },
  { keys: ["g", "a"], label: "Go to About", action: "#about" },
  { keys: ["g", "s"], label: "Go to Skills", action: "#skills" },
  { keys: ["g", "e"], label: "Go to Experience", action: "#experience" },
  { keys: ["g", "p"], label: "Go to Projects", action: "#projects" },
  { keys: ["g", "c"], label: "Go to Certifications", action: "#certifications" },
  { keys: ["g", "l"], label: "Go to Lab", action: "#homelab" },
  { keys: ["g", "b"], label: "Go to Blog", action: "#blog" },
  { keys: ["g", "r"], label: "Go to Resume", action: "#resume" },
  { keys: ["g", "x"], label: "Go to Contact", action: "#contact" },
  { keys: ["?"], label: "Show Shortcuts", action: "shortcuts" },
];

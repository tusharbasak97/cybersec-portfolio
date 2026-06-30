// ──────────────────────────────────────────────
// Portfolio Configuration — All content lives here
// ──────────────────────────────────────────────

export const siteConfig = {
  name: "CyberPortfolio",
  title: "Cybersecurity Analyst | Network Engineer | Linux Specialist",
  description:
    "Portfolio of a Cybersecurity Analyst, Network Engineer, and Linux Specialist — showcasing projects, labs, certifications, and expertise in threat hunting, SOC operations, and infrastructure security.",
  url: "https://yourportfolio.dev",
  ogImage: "/og.png",
  author: "Alex Cipher",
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
  name: "Alex Cipher",
  titles: [
    "Cybersecurity Analyst",
    "Network Engineer",
    "Linux Administrator",
    "SOC Analyst",
    "Threat Hunter",
    "Infrastructure Security Engineer",
    "DevSecOps Enthusiast",
  ],
  description:
    "Defending digital infrastructure through proactive threat hunting, network hardening, and security automation. Specializing in SOC operations, incident response, and zero-trust architecture.",
  stats: [
    { label: "Years Experience", value: 5, suffix: "+" },
    { label: "Projects", value: 30, suffix: "+" },
    { label: "Labs Built", value: 12, suffix: "" },
    { label: "CTFs Completed", value: 50, suffix: "+" },
    { label: "Certifications", value: 8, suffix: "" },
    { label: "Systems Secured", value: 200, suffix: "+" },
  ],
  resumeUrl: "/resume.pdf",
  socialLinks: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    hackthebox: "https://app.hackthebox.com/profile/yourid",
    tryhackme: "https://tryhackme.com/p/yourusername",
  },
};

export const aboutData = {
  bio: [
    "I'm a cybersecurity professional with deep expertise in network engineering, Linux administration, and cloud security. My journey began with building home labs and tearing apart network packets — today I defend enterprise infrastructure against sophisticated threats.",
    "My approach combines Blue Team defense with Red Team awareness, creating a Purple Team mindset. I believe in proactive security: threat hunting, continuous monitoring, and automated incident response.",
    "When I'm not securing systems, I'm building security tools, contributing to open-source projects, and mentoring the next generation of security professionals.",
  ],
  mission:
    "To build resilient digital infrastructure through proactive security, continuous monitoring, and knowledge sharing.",
  vision:
    "A world where cybersecurity is embedded in every layer of technology, from code to cloud.",
  timeline: [
    { year: "2019", title: "Started Cybersecurity Journey", description: "Built first home lab, earned CompTIA Security+" },
    { year: "2020", title: "Network Engineering", description: "Earned CCNA, deployed enterprise network infrastructure" },
    { year: "2021", title: "SOC Analyst", description: "Joined a Security Operations Center, deployed SIEM solutions" },
    { year: "2022", title: "Threat Hunting", description: "Advanced to threat hunting, built detection rules and automation" },
    { year: "2023", title: "Cloud & DevSecOps", description: "Expanded into cloud security, container security, and DevSecOps" },
    { year: "2024", title: "Senior Security Engineer", description: "Leading security architecture, zero-trust implementation, and IR" },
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
      { name: "Ubuntu / Debian", proficiency: 95, level: "Expert", projects: 15, description: "Server administration, hardening, automation" },
      { name: "CentOS / RHEL", proficiency: 90, level: "Expert", projects: 10, description: "Enterprise Linux, SELinux, system hardening" },
      { name: "Arch Linux", proficiency: 80, level: "Advanced", projects: 5, description: "Custom builds, system internals" },
      { name: "Kali Linux", proficiency: 92, level: "Expert", projects: 20, description: "Penetration testing, security auditing" },
    ],
  },
  {
    category: "Networking",
    icon: "🌐",
    skills: [
      { name: "Cisco IOS", proficiency: 88, level: "Advanced", projects: 8, description: "Routing, switching, ASA firewalls" },
      { name: "BGP / OSPF", proficiency: 82, level: "Advanced", projects: 6, description: "Dynamic routing protocols" },
      { name: "VPN / IPSec", proficiency: 90, level: "Expert", projects: 10, description: "Site-to-site, remote access VPNs" },
      { name: "Firewall Management", proficiency: 92, level: "Expert", projects: 12, description: "pfSense, OPNsense, iptables" },
      { name: "VLAN / Network Segmentation", proficiency: 88, level: "Advanced", projects: 8, description: "Zero-trust network architecture" },
    ],
  },
  {
    category: "Security",
    icon: "🛡️",
    skills: [
      { name: "Wireshark", proficiency: 94, level: "Expert", projects: 18, description: "Packet analysis, traffic inspection" },
      { name: "Nmap", proficiency: 92, level: "Expert", projects: 15, description: "Network scanning, service enumeration" },
      { name: "Metasploit", proficiency: 85, level: "Advanced", projects: 10, description: "Exploitation framework, post-exploitation" },
      { name: "Burp Suite", proficiency: 82, level: "Advanced", projects: 8, description: "Web application security testing" },
      { name: "Splunk / ELK", proficiency: 90, level: "Expert", projects: 12, description: "SIEM deployment, log analysis" },
      { name: "Suricata / Snort", proficiency: 88, level: "Advanced", projects: 8, description: "IDS/IPS configuration and tuning" },
      { name: "Wazuh", proficiency: 86, level: "Advanced", projects: 6, description: "Host-based IDS, compliance monitoring" },
      { name: "YARA / Sigma", proficiency: 80, level: "Advanced", projects: 5, description: "Malware detection rules, detection engineering" },
    ],
  },
  {
    category: "Programming",
    icon: "💻",
    skills: [
      { name: "Python", proficiency: 90, level: "Expert", projects: 20, description: "Security automation, scripting, tool development" },
      { name: "Bash", proficiency: 92, level: "Expert", projects: 25, description: "System administration, automation scripts" },
      { name: "PowerShell", proficiency: 78, level: "Advanced", projects: 8, description: "Windows administration, incident response" },
      { name: "Go", proficiency: 65, level: "Intermediate", projects: 3, description: "Security tooling, network utilities" },
      { name: "JavaScript / TypeScript", proficiency: 75, level: "Advanced", projects: 6, description: "Web applications, dashboards" },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      { name: "AWS", proficiency: 82, level: "Advanced", projects: 8, description: "VPC, IAM, GuardDuty, Security Hub" },
      { name: "Azure", proficiency: 78, level: "Advanced", projects: 6, description: "Sentinel, Defender, AD" },
      { name: "Docker", proficiency: 88, level: "Advanced", projects: 12, description: "Containerization, security scanning" },
      { name: "Kubernetes", proficiency: 75, level: "Advanced", projects: 5, description: "Container orchestration, network policies" },
      { name: "Terraform", proficiency: 72, level: "Intermediate", projects: 4, description: "Infrastructure as Code, compliance" },
      { name: "Ansible", proficiency: 80, level: "Advanced", projects: 7, description: "Configuration management, hardening playbooks" },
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
    title: "Enterprise SIEM Deployment",
    description: "Full-scale Splunk SIEM deployment with custom detection rules, dashboards, and automated alerting.",
    longDescription: "Designed and deployed a comprehensive SIEM solution using Splunk Enterprise.",
    techStack: ["Splunk", "Python", "Sigma", "Syslog", "REST API"],
    tags: ["SIEM", "Detection", "Blue Team"],
    difficulty: "Expert",
    securityImpact: "Critical",
    github: "https://github.com/yourusername/siem-deployment",
  },
  {
    title: "SOC Automation Dashboard",
    description: "Real-time security operations dashboard with automated incident triage and response workflows.",
    longDescription: "Built a custom SOC dashboard integrating multiple security feeds.",
    techStack: ["React", "Python", "ELK Stack", "Wazuh", "Docker"],
    tags: ["SOC", "Automation", "Dashboard"],
    difficulty: "Advanced",
    securityImpact: "High",
    github: "https://github.com/yourusername/soc-dashboard",
  },
  {
    title: "Threat Detection Pipeline",
    description: "Automated threat detection using Suricata IDS with custom rules and ELK Stack visualization.",
    longDescription: "Deployed Suricata IDS/IPS with 500+ custom rules.",
    techStack: ["Suricata", "Elasticsearch", "Logstash", "Kibana", "Python"],
    tags: ["IDS/IPS", "Detection", "Network Security"],
    difficulty: "Advanced",
    securityImpact: "Critical",
    github: "https://github.com/yourusername/threat-detection",
  },
  {
    title: "Network Monitoring System",
    description: "Comprehensive network monitoring with Prometheus, Grafana, and custom alerting rules.",
    longDescription: "Designed a full network monitoring stack.",
    techStack: ["Prometheus", "Grafana", "SNMP", "Python", "Docker"],
    tags: ["Monitoring", "Network", "DevOps"],
    difficulty: "Intermediate",
    securityImpact: "Medium",
    github: "https://github.com/yourusername/network-monitoring",
  },
  {
    title: "Linux Hardening Toolkit",
    description: "Automated CIS benchmark compliance toolkit for Ubuntu, CentOS, and RHEL servers.",
    longDescription: "Created an Ansible-based hardening toolkit.",
    techStack: ["Ansible", "Bash", "Python", "CIS Benchmarks"],
    tags: ["Hardening", "Compliance", "Linux"],
    difficulty: "Advanced",
    securityImpact: "High",
    github: "https://github.com/yourusername/linux-hardening",
  },
  {
    title: "Home Lab Infrastructure",
    description: "Enterprise-grade home lab with Proxmox, AD, SIEM, IDS, and full network segmentation.",
    longDescription: "Built a comprehensive home lab simulating enterprise infrastructure.",
    techStack: ["Proxmox", "pfSense", "Active Directory", "Splunk", "Wazuh"],
    tags: ["Home Lab", "Infrastructure", "Virtualization"],
    difficulty: "Expert",
    securityImpact: "High",
    github: "https://github.com/yourusername/homelab",
  },
  {
    title: "Security Automation Framework",
    description: "Python-based security automation for vulnerability scanning, reporting, and remediation.",
    longDescription: "Developed a modular Python framework automating security workflows.",
    techStack: ["Python", "Docker", "REST APIs", "Nessus", "Jira"],
    tags: ["Automation", "Python", "Vulnerability Management"],
    difficulty: "Advanced",
    securityImpact: "High",
    github: "https://github.com/yourusername/security-automation",
  },
  {
    title: "Malware Analysis Sandbox",
    description: "Isolated malware analysis environment with automated detonation and behavioral analysis.",
    longDescription: "Built an isolated malware analysis sandbox.",
    techStack: ["REMNUX", "FlareVM", "YARA", "Python", "Wireshark"],
    tags: ["Malware Analysis", "Forensics", "Red Team"],
    difficulty: "Expert",
    securityImpact: "Critical",
    github: "https://github.com/yourusername/malware-sandbox",
  },
  {
    title: "Cloud Security Posture Manager",
    description: "AWS/Azure security posture monitoring with automated compliance checks and remediation.",
    longDescription: "Built a cloud security posture management tool.",
    techStack: ["Python", "AWS SDK", "Azure SDK", "Terraform", "Docker"],
    tags: ["Cloud Security", "Compliance", "AWS", "Azure"],
    difficulty: "Advanced",
    securityImpact: "High",
    github: "https://github.com/yourusername/cloud-security",
  },
  {
    title: "Incident Response Toolkit",
    description: "Comprehensive IR toolkit with evidence collection, analysis scripts, and reporting templates.",
    longDescription: "Developed a portable incident response toolkit.",
    techStack: ["Python", "PowerShell", "Bash", "Volatility", "Velociraptor"],
    tags: ["Incident Response", "Forensics", "Blue Team"],
    difficulty: "Expert",
    securityImpact: "Critical",
    github: "https://github.com/yourusername/ir-toolkit",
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
  { name: "CompTIA Security+", issuer: "CompTIA", date: "2020", status: "Completed", color: "oklch(60% 0.20 25)" },
  { name: "CompTIA Network+", issuer: "CompTIA", date: "2020", status: "Completed", color: "oklch(75% 0.16 75)" },
  { name: "CompTIA CySA+", issuer: "CompTIA", date: "2021", status: "Completed", color: "oklch(65% 0.20 290)" },
  { name: "CompTIA PenTest+", issuer: "CompTIA", date: "2022", status: "Completed", color: "oklch(60% 0.20 25)" },
  { name: "CompTIA Linux+", issuer: "CompTIA", date: "2021", status: "Completed", color: "oklch(72% 0.17 145)" },
  { name: "CCNA", issuer: "Cisco", date: "2021", status: "Completed", color: "oklch(50% 0.20 260)" },
  { name: "CCNP Security", issuer: "Cisco", date: "2023", status: "In Progress", color: "oklch(75% 0.15 235)" },
  { name: "AWS Security Specialty", issuer: "Amazon", date: "2023", status: "Completed", color: "oklch(75% 0.16 75)" },
  { name: "Azure Security Engineer", issuer: "Microsoft", date: "2024", status: "In Progress", color: "oklch(50% 0.20 260)" },
  { name: "RHCSA", issuer: "Red Hat", date: "2022", status: "Completed", color: "oklch(60% 0.20 25)" },
  { name: "CEH", issuer: "EC-Council", date: "2022", status: "Completed", color: "oklch(72% 0.17 145)" },
  { name: "eJPT", issuer: "INE", date: "2021", status: "Completed", color: "oklch(85% 0.18 155)" },
  { name: "eCPPT", issuer: "INE", date: "2023", status: "In Progress", color: "oklch(75% 0.15 235)" },
  { name: "OSCP", issuer: "OffSec", date: "2025", status: "Planned", color: "oklch(65% 0.20 290)" },
  { name: "OSWE", issuer: "OffSec", date: "2025", status: "Planned", color: "oklch(65% 0.20 290)" },
  { name: "CISSP", issuer: "ISC²", date: "2026", status: "Planned", color: "oklch(85% 0.18 155)" },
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
    title: "Senior Security Engineer",
    company: "Enterprise Corp",
    period: "2023 — Present",
    description: "Leading security architecture and zero-trust implementation for a Fortune 500 company.",
    achievements: [
      "Designed zero-trust network architecture reducing attack surface by 70%",
      "Led incident response for 15+ critical security incidents",
      "Deployed SOAR platform automating 80% of L1 alert triage",
      "Mentored team of 5 junior security analysts",
    ],
    technologies: ["Splunk", "CrowdStrike", "Palo Alto", "AWS", "Terraform"],
  },
  {
    title: "SOC Analyst II",
    company: "SecureOps Inc",
    period: "2021 — 2023",
    description: "Threat hunting and advanced detection engineering in a 24/7 Security Operations Center.",
    achievements: [
      "Created 200+ custom Sigma detection rules",
      "Reduced mean time to detect (MTTD) by 45%",
      "Built automated threat intelligence enrichment pipeline",
      "Analyzed 10,000+ security alerts monthly",
    ],
    technologies: ["ELK Stack", "Suricata", "YARA", "Python", "Wazuh"],
  },
  {
    title: "Network Security Engineer",
    company: "NetDefend Solutions",
    period: "2020 — 2021",
    description: "Designing and implementing secure network infrastructure for enterprise clients.",
    achievements: [
      "Deployed firewalls and VPN infrastructure for 20+ client sites",
      "Implemented network segmentation reducing lateral movement risk",
      "Automated network compliance checks with Python scripting",
      "Achieved 99.99% network uptime across managed infrastructure",
    ],
    technologies: ["Cisco", "pfSense", "Wireshark", "Ansible", "BGP/OSPF"],
  },
  {
    title: "Junior Systems Administrator",
    company: "TechStart LLC",
    period: "2019 — 2020",
    description: "Linux server administration and infrastructure support.",
    achievements: [
      "Managed 50+ Linux servers (Ubuntu, CentOS)",
      "Implemented automated backup and disaster recovery",
      "Reduced security vulnerabilities by 60% through hardening",
      "Built monitoring stack with Prometheus and Grafana",
    ],
    technologies: ["Linux", "Docker", "Ansible", "Prometheus", "Bash"],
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
  { id: "router", label: "Edge Router", type: "router", description: "Mikrotik RB4011 — BGP, NAT, QoS", x: 50, y: 10 },
  { id: "firewall", label: "OPNsense FW", type: "firewall", description: "pfSense/OPNsense — IDS/IPS, VPN", x: 50, y: 25 },
  { id: "core-switch", label: "Core Switch", type: "switch", description: "Managed L3 Switch — VLANs, Trunk", x: 50, y: 40 },
  { id: "proxmox1", label: "Proxmox Node 1", type: "server", description: "64GB RAM, 2TB SSD — VMs & CTs", x: 20, y: 55 },
  { id: "proxmox2", label: "Proxmox Node 2", type: "server", description: "32GB RAM, 1TB SSD — VMs & CTs", x: 50, y: 55 },
  { id: "nas", label: "TrueNAS", type: "server", description: "NAS — 8TB RAID-Z2", x: 80, y: 55 },
  { id: "ad", label: "Active Directory", type: "vm", description: "Windows Server 2022 — DC, DNS, DHCP", x: 10, y: 72 },
  { id: "siem", label: "Splunk SIEM", type: "monitoring", description: "Log aggregation, detection rules", x: 30, y: 72 },
  { id: "ids", label: "Suricata IDS", type: "monitoring", description: "Network IDS/IPS", x: 50, y: 72 },
  { id: "wazuh", label: "Wazuh EDR", type: "monitoring", description: "Host-based IDS, FIM", x: 70, y: 72 },
  { id: "kali", label: "Kali Linux", type: "vm", description: "Penetration testing VM", x: 90, y: 72 },
  { id: "docker", label: "Docker Swarm", type: "server", description: "Container orchestration", x: 20, y: 88 },
  { id: "k8s", label: "K8s Cluster", type: "server", description: "3-node Kubernetes", x: 50, y: 88 },
  { id: "grafana", label: "Grafana Stack", type: "monitoring", description: "Grafana + Prometheus + Loki", x: 80, y: 88 },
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
  ["proxmox2", "wazuh"],
  ["proxmox2", "k8s"],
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
}

export const blogData: BlogPost[] = [
  {
    title: "Building a Zero-Trust Network Architecture",
    excerpt: "A comprehensive guide to implementing zero-trust principles in enterprise networks, from micro-segmentation to identity-aware proxies.",
    date: "2024-03-15",
    readTime: "12 min",
    category: "Network Security",
    tags: ["Zero Trust", "Architecture", "Network"],
    slug: "zero-trust-architecture",
  },
  {
    title: "Detection Engineering with Sigma Rules",
    excerpt: "How to write effective Sigma detection rules and deploy them across multiple SIEM platforms for consistent threat detection.",
    date: "2024-02-28",
    readTime: "8 min",
    category: "Detection",
    tags: ["Sigma", "SIEM", "Detection Engineering"],
    slug: "sigma-rules-guide",
  },
  {
    title: "Linux Server Hardening: CIS Benchmark Deep Dive",
    excerpt: "Step-by-step walkthrough of implementing CIS benchmarks on Ubuntu and RHEL servers with automated compliance checking.",
    date: "2024-01-20",
    readTime: "15 min",
    category: "Linux",
    tags: ["Linux", "Hardening", "Compliance"],
    slug: "linux-hardening-cis",
  },
  {
    title: "Incident Response Playbook: Ransomware",
    excerpt: "A battle-tested IR playbook for ransomware incidents, covering detection, containment, eradication, and recovery.",
    date: "2024-01-05",
    readTime: "10 min",
    category: "Incident Response",
    tags: ["IR", "Ransomware", "Blue Team"],
    slug: "ir-playbook-ransomware",
  },
  {
    title: "Container Security: Docker & Kubernetes",
    excerpt: "Best practices for securing containerized applications, from image scanning to runtime protection and network policies.",
    date: "2023-12-10",
    readTime: "11 min",
    category: "Cloud Security",
    tags: ["Docker", "Kubernetes", "Container Security"],
    slug: "container-security",
  },
];

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  help          — Show this help message
  whoami        — Display profile info
  skills        — List technical skills
  projects      — Show recent projects
  certifications — List certifications
  contact       — Contact information
  resume        — Download resume link
  clear         — Clear terminal
  neofetch      — System info
  ifconfig      — Network interfaces
  ls            — List directory
  cat about.txt — About me
  history       — Command history
  ping          — Ping test
  ssh           — SSH banner
  matrix        — Enter the matrix`,

  whoami: `┌──────────────────────────────────┐
│  Alex Cipher                     │
│  Cybersecurity Analyst           │
│  Network Engineer                │
│  Linux Specialist                │
│                                  │
│  Location: Cyberspace            │
│  Status: Available               │
│  Clearance: Top Secret           │
└──────────────────────────────────┘`,

  neofetch: `        .-/+oossssoo+/-.           alex@cybersec
     \`:+ssssssssssssssssss+:\`       ─────────────────
   -+ssssssssssssssssssyyssss+-     OS: Kali GNU/Linux
  .ossssssssssssssssssdMMMNysssso.  Kernel: 6.1.0-kali9
 /ssssssssssshdmmNNmmyNMMMMhssssss/ Uptime: 1337 days
+ssssssssshmydMMMMMMMNddddyssssssss+Shell: zsh 5.9
/sssssssshNMMMyhhyyyyhmNMMMNhssssssss/
.ssssssssdMMMNhsssssssssshNMMMdssssssss.
+sssshhhyNMMNyssssssssssssyNMMMysssssss+CPU: AMD Ryzen 9
ossyNMMMNyMMhsssssssssssssshmmmhsssssssMemory: 64GB DDR5
+sssshhhyNMMNyssssssssssssyNMMMysssssss+Disk: 4TB NVMe
.ssssssssdMMMNhsssssssssshNMMMdssssssss.
 /sssssssshNMMMyhhyyyyhdNMMMNhssssssss/ Certs: 8 Active
  +sssssssssdmydMMMMMMMMddddyssssssss+  Labs: 12 Running
   /ssssssssssshdmNNNNmyNMMMMhssssss/
    .ossssssssssssssssssdMMMNysssso.
      -+sssssssssssssssssyyyssss+-
        \`:+ssssssssssssssssss+:\`
            .-/+oossssoo+/-.`,

  ifconfig: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 10.0.0.100  netmask 255.255.255.0  broadcast 10.0.0.255
        ether de:ad:be:ef:ca:fe  txqueuelen 1000
        RX packets 1337420  bytes 42069000 (42.0 GB)
        TX packets 900000  bytes 31337000 (31.3 GB)

wg0: flags=209<UP,POINTOPOINT,RUNNING,NOARP>  mtu 1420
        inet 10.13.37.1  netmask 255.255.255.0
        RX packets 420420  bytes 13371337 (13.3 GB)`,

  "ip addr": `1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536
    inet 127.0.0.1/8 scope host lo
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 10.0.0.100/24 brd 10.0.0.255 scope global eth0
3: wg0: <POINTOPOINT,NOARP,UP,LOWER_UP> mtu 1420
    inet 10.13.37.1/24 scope global wg0
4: docker0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500
    inet 172.17.0.1/16 brd 172.17.255.255 scope global docker0`,

  ls: `drwxr-xr-x  about.txt
drwxr-xr-x  projects/
drwxr-xr-x  certifications/
drwxr-xr-x  skills/
drwxr-xr-x  homelab/
-rw-r--r--  resume.pdf
-rw-r--r--  contact.txt
-rw-r--r--  .bash_history`,

  "cat about.txt": `═══════════════════════════════════════════
  Cybersecurity Professional & Linux Enthusiast
═══════════════════════════════════════════

I'm a passionate cybersecurity analyst with deep expertise
in network engineering, Linux administration, and cloud
security. My mission is to build resilient digital
infrastructure through proactive security.

Specializations:
  → Threat Hunting & Detection Engineering
  → SOC Operations & Incident Response
  → Network Architecture & Segmentation
  → Linux Server Hardening
  → Cloud Security (AWS/Azure)
  → Security Automation & DevSecOps`,

  ping: `PING cybersec.portfolio (10.0.0.100) 56(84) bytes of data.
64 bytes from 10.0.0.100: icmp_seq=1 ttl=64 time=0.042 ms
64 bytes from 10.0.0.100: icmp_seq=2 ttl=64 time=0.038 ms
64 bytes from 10.0.0.100: icmp_seq=3 ttl=64 time=0.035 ms
--- cybersec.portfolio ping statistics ---
3 packets transmitted, 3 received, 0% packet loss`,

  ssh: `╔══════════════════════════════════════════╗
║                                          ║
║  ⚠  AUTHORIZED ACCESS ONLY  ⚠           ║
║                                          ║
║  This system is monitored.               ║
║  Unauthorized access will be             ║
║  prosecuted to the full extent           ║
║  of the law.                             ║
║                                          ║
╚══════════════════════════════════════════╝
Connection established. Welcome, operator.`,

  contact: `┌─── Contact Information ────────────────┐
│                                        │
│  📧 Email:    hello@alexcipher.dev     │
│  🔗 LinkedIn: /in/alexcipher           │
│  🐙 GitHub:   /alexcipher              │
│  🎯 HTB:      /profile/alexcipher      │
│  💬 Discord:  alexcipher#0001          │
│                                        │
│  Status: Open to opportunities         │
└────────────────────────────────────────┘`,

  resume: `📄 Resume available for download at:
   → /resume.pdf

Type 'contact' for contact information.`,

  history: `  1  nmap -sV -sC 10.0.0.0/24
  2  sudo tcpdump -i eth0 -nn
  3  grep -r "CRITICAL" /var/log/suricata/
  4  python3 detect_anomaly.py --live
  5  ansible-playbook hardening.yml
  6  kubectl get pods -n security
  7  docker ps --format "table {{.Names}}\\t{{.Status}}"
  8  splunk search "index=main sourcetype=syslog FAILED"
  9  cat /etc/shadow
  10 sudo wazuh-control status`,

  matrix: `Wake up, Neo...
The Matrix has you...
Follow the white rabbit.

🐇 Knock, knock.`,

  skills: `┌─── Technical Skills ───────────────────┐
│                                        │
│  🛡️  Security   ████████████████░░ 92% │
│  🌐  Networking ███████████████░░░ 88% │
│  🐧  Linux      ████████████████░░ 95% │
│  💻  Python     ████████████████░░ 90% │
│  ☁️  Cloud      ██████████████░░░░ 82% │
│  🐳  Docker     ███████████████░░░ 88% │
│  ⚙️  Automation ██████████████░░░░ 85% │
│  📊  SIEM       ████████████████░░ 90% │
│                                        │
└────────────────────────────────────────┘`,

  projects: `┌─── Recent Projects ────────────────────┐
│                                        │
│  [01] Enterprise SIEM Deployment       │
│  [02] SOC Automation Dashboard         │
│  [03] Threat Detection Pipeline        │
│  [04] Linux Hardening Toolkit          │
│  [05] Malware Analysis Sandbox         │
│  [06] Cloud Security Posture Manager   │
│  [07] Incident Response Toolkit        │
│  [08] Home Lab Infrastructure          │
│                                        │
└────────────────────────────────────────┘`,

  certifications: `┌─── Certifications ─────────────────────┐
│                                        │
│  ✅ CompTIA Security+     [2020]       │
│  ✅ CompTIA Network+      [2020]       │
│  ✅ CompTIA CySA+         [2021]       │
│  ✅ CompTIA Linux+        [2021]       │
│  ✅ CCNA                  [2021]       │
│  ✅ CEH                   [2022]       │
│  ✅ RHCSA                 [2022]       │
│  ✅ AWS Security          [2023]       │
│  🔄 CCNP Security        [In Progress]│
│  🔄 Azure Security       [In Progress]│
│  📋 OSCP                  [Planned]    │
│  📋 CISSP                 [Planned]    │
│                                        │
└────────────────────────────────────────┘`,
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/yourusername", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "linkedin" },
  { name: "HackTheBox", url: "https://app.hackthebox.com/profile/yourid", icon: "hackthebox" },
  { name: "TryHackMe", url: "https://tryhackme.com/p/yourusername", icon: "tryhackme" },
  { name: "Discord", url: "https://discord.com/users/yourid", icon: "discord" },
  { name: "Email", url: "mailto:hello@alexcipher.dev", icon: "email" },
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
  { title: "CTF Competitions", description: "Top 5% in multiple CTF events including PicoCTF, HackTheBox, and TryHackMe competitions.", icon: "🏆", metric: "50+ Completed", color: "oklch(75% 0.16 75)" },
  { title: "Bug Bounties", description: "Discovered and responsibly disclosed critical vulnerabilities in web applications and APIs.", icon: "🐛", metric: "12 Accepted", color: "oklch(60% 0.20 25)" },
  { title: "Open Source", description: "Active contributor to security tools including Sigma rules, YARA signatures, and detection scripts.", icon: "🌐", metric: "30+ PRs", color: "oklch(85% 0.18 155)" },
  { title: "Security Articles", description: "Published technical articles on threat hunting, detection engineering, and incident response.", icon: "📝", metric: "25 Published", color: "oklch(75% 0.15 235)" },
  { title: "Speaking Events", description: "Presented at local security meetups and internal conferences on SOC operations and automation.", icon: "🎤", metric: "8 Talks", color: "oklch(65% 0.20 290)" },
  { title: "Mentorship", description: "Mentored junior analysts and interns, guiding them through SOC operations and career development.", icon: "🎓", metric: "15 Mentees", color: "oklch(72% 0.17 145)" },
  { title: "HackTheBox Rank", description: "Achieved Pro Hacker rank on HackTheBox with 40+ machines pwned and active challenge participation.", icon: "💀", metric: "Pro Hacker", color: "oklch(88% 0.18 135)" },
  { title: "TryHackMe Streak", description: "Maintained a 200+ day learning streak on TryHackMe completing rooms across all difficulty levels.", icon: "🔥", metric: "200+ Day Streak", color: "oklch(70% 0.16 20)" },
];

// ── GitHub Mock Stats ────────────────────
export const githubStatsData = {
  username: "alexcipher",
  totalRepos: 42,
  totalStars: 256,
  totalCommits: 1847,
  followers: 128,
  languages: [
    { name: "Python", percentage: 38, color: "oklch(55% 0.10 250)" },
    { name: "Bash", percentage: 22, color: "oklch(82% 0.15 130)" },
    { name: "TypeScript", percentage: 15, color: "oklch(58% 0.14 260)" },
    { name: "Go", percentage: 10, color: "oklch(70% 0.12 230)" },
    { name: "PowerShell", percentage: 8, color: "oklch(30% 0.08 260)" },
    { name: "Other", percentage: 7, color: "oklch(70% 0.01 270)" },
  ],
  pinnedRepos: [
    { name: "siem-automation", description: "Automated SIEM deployment and configuration toolkit", stars: 48, forks: 12, language: "Python", languageColor: "oklch(55% 0.10 250)" },
    { name: "sigma-rules-collection", description: "Custom Sigma detection rules for advanced threats", stars: 92, forks: 34, language: "YAML", languageColor: "oklch(52% 0.18 25)" },
    { name: "linux-hardening-scripts", description: "CIS benchmark compliance automation scripts", stars: 36, forks: 8, language: "Bash", languageColor: "oklch(82% 0.15 130)" },
    { name: "network-monitor", description: "Real-time network traffic analysis and alerting", stars: 24, forks: 6, language: "Go", languageColor: "oklch(70% 0.12 230)" },
    { name: "ir-toolkit", description: "Portable incident response evidence collection", stars: 31, forks: 11, language: "Python", languageColor: "oklch(55% 0.10 250)" },
    { name: "cloud-security-scanner", description: "AWS/Azure security posture assessment tool", stars: 25, forks: 7, language: "TypeScript", languageColor: "oklch(58% 0.14 260)" },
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
  { name: "CompTIA Security+", status: "Completed", year: "2020", color: "oklch(60% 0.20 25)" },
  { name: "CompTIA Network+", status: "Completed", year: "2020", color: "oklch(75% 0.16 75)" },
  { name: "CCNA", status: "Completed", year: "2021", color: "oklch(50% 0.20 260)" },
  { name: "CompTIA CySA+", status: "Completed", year: "2021", color: "oklch(65% 0.20 290)" },
  { name: "CompTIA Linux+", status: "Completed", year: "2021", color: "oklch(72% 0.17 145)" },
  { name: "eJPT", status: "Completed", year: "2021", color: "oklch(85% 0.18 155)" },
  { name: "CEH", status: "Completed", year: "2022", color: "oklch(72% 0.17 145)" },
  { name: "RHCSA", status: "Completed", year: "2022", color: "oklch(60% 0.20 25)" },
  { name: "CompTIA PenTest+", status: "Completed", year: "2022", color: "oklch(60% 0.20 25)" },
  { name: "AWS Security", status: "Completed", year: "2023", color: "oklch(75% 0.16 75)" },
  { name: "CCNP Security", status: "In Progress", year: "2024", color: "oklch(75% 0.15 235)" },
  { name: "eCPPT", status: "In Progress", year: "2024", color: "oklch(75% 0.15 235)" },
  { name: "Azure Security", status: "In Progress", year: "2024", color: "oklch(50% 0.20 260)" },
  { name: "OSCP", status: "Planned", year: "2025", color: "oklch(65% 0.20 290)" },
  { name: "OSWE", status: "Planned", year: "2025", color: "oklch(65% 0.20 290)" },
  { name: "CISSP", status: "Planned", year: "2026", color: "oklch(85% 0.18 155)" },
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


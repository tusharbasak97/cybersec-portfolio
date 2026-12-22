<!-- Epic Header -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=gradient&customColorList=12&text=CyberSec%20Portfolio&fontColor=fff&fontSize=35&animation=fadeIn&fontAlignY=35&desc=Tushar%20Basak%20%7C%20Cybersecurity%20%26%20Infrastructure%20Showcase&descAlignY=55&descSize=15" alt="Header"/>
</div>

# Cyber Portfolio — Tushar Basak (`@tusharbasak97`)

A dark-mode cybersecurity showcase built for **Tushar Basak** (`Cybersecurity Analyst · IT Support Engineer · Full-Stack Builder`), featuring an interactive terminal emulator, canvas attack-surface & lab visualizations, verified Tata Strive credentials, and Cloudflare Turnstile contact protection.

## Features

- **Terminal Emulator:** Interactive CLI supporting custom commands (`help`, `whoami`, `neofetch`, `projects`, `certifications`, `contact`, `resume`, `matrix`).
- **Interactive Lab & Attack Surface Maps:** Canvas-based visualizations demonstrating network segmentation, monitoring paths, and defensive controls.
- **Dynamic Glow Cards & 3D Cert Cards:** Interactive cards with pointer-reactive radial glows, 3D flips, and external credential verification links.
- **Verified Identity & Roadmap:** Accurately reflects **Tata Strive | SAP India Cybersecurity Trainee** completion alongside 2027 certification targets (`Security+`, `eJPT`, `GSEC`, `CISSP`, `OSCP`).
- **Security Hardening:** Strict Content-Security-Policy (allowing Cloudflare Turnstile scripts & frames), HSTS/XFO headers, rate-limited `/api/contact`, and Resend delivery support.

## Tech Stack

- **Framework:** Next.js 16 (`next@16.2.9`, React 19, App Router)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), OKLCH color tokens, custom typography
- **Animations & Scroll:** Framer Motion + Lenis Smooth Scroll
- **Security & Icons:** Cloudflare Turnstile (`@marsidev/react-turnstile`), Lucide React, React Icons

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/tusharbasak97/cybersec-portfolio.git
   ```
2. Install dependencies and configure optional environment variables (`TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `RESEND_API_KEY`):
   ```bash
   npm install
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000).

## Links & Ecosystem

- **Canonical Portfolio:** [tusharbasak.vercel.app](https://tusharbasak.vercel.app/)
- **Link-in-Bio Hub:** [tusharbasak97.github.io/link-in-bio-website-dark](https://tusharbasak97.github.io/link-in-bio-website-dark/)
- **GitHub:** [github.com/tusharbasak97](https://github.com/tusharbasak97)
- **LinkedIn:** [linkedin.com/in/tusharbasak97](https://www.linkedin.com/in/tusharbasak97/)
- **TryHackMe:** [tryhackme.com/p/tusharbasak97](https://tryhackme.com/p/tusharbasak97)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<!-- Epic Footer -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12&height=100&section=footer&animation=twinkling" alt="Footer"/>
</div>

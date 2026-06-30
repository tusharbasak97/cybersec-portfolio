# Cyber Portfolio

A modern, high-performance portfolio website built for Cybersecurity Analysts, Network Engineers, and Linux Specialists. Designed with a sleek, dark-mode, tech-forward aesthetic.

## Features

- **Terminal Emulator:** Interactive command-line interface with custom commands (`help`, `whoami`, `neofetch`, etc.)
- **Interactive Home Lab Visualization:** Canvas-based interactive topology of network nodes and homelab infrastructure
- **Network Attack Surface Map:** Animated network infrastructure map demonstrating threat actor paths and security controls
- **Dynamic Glow Cards:** Beautiful glass-morphic cards that track mouse movement to render a dynamic radial glow
- **Cyber-themed Timeline:** Roadmap and certification journey tracker
- **Fully Responsive:** Optimized for both desktop and mobile viewing
- **SEO Ready:** Next.js metadata and dynamic sitemap integration

## Tech Stack

- **Framework:** Next.js 15 (React 19)
- **Styling:** Vanilla CSS with custom modern properties (`oklch()`, custom properties, standard flex/grid)
- **Animations:** Framer Motion (page transitions, 3D flips, network animations)
- **Icons:** React Icons (Feather)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

You can easily customize the portfolio content by editing `src/lib/constants.ts`, which acts as a central configuration file for:
- Profile details and skills
- Certification data and timelines
- Home Lab and Network topology configurations
- Terminal commands output

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

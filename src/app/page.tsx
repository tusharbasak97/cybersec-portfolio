import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

// Lazy load heavy sections for performance
const About = dynamic(() => import("@/components/sections/About"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const Certifications = dynamic(() => import("@/components/sections/Certifications"));
const CertTimeline = dynamic(() => import("@/components/sections/CertTimeline"));
const HomeLab = dynamic(() => import("@/components/sections/HomeLab"));
const Achievements = dynamic(() => import("@/components/sections/Achievements"));
const GitHubStats = dynamic(() => import("@/components/sections/GitHubStats"));
const SecurityDashboard = dynamic(() => import("@/components/interactive/SecurityDashboard"));
const NetworkVisualization = dynamic(() => import("@/components/interactive/NetworkVisualization"));
const AttackSurface = dynamic(() => import("@/components/interactive/AttackSurface"));
const Terminal = dynamic(() => import("@/components/interactive/Terminal"));
const Blog = dynamic(() => import("@/components/sections/Blog"));
const Resume = dynamic(() => import("@/components/sections/Resume"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const CommandPalette = dynamic(() => import("@/components/interactive/CommandPalette"));
const KeyboardShortcuts = dynamic(() => import("@/components/interactive/KeyboardShortcuts"));
const CursorTrail = dynamic(() => import("@/components/interactive/CursorTrail"));

export default function Home() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <KeyboardShortcuts />
      <CursorTrail />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <CertTimeline />
        <HomeLab />
        <SecurityDashboard />
        <NetworkVisualization />
        <AttackSurface />
        <Achievements />
        <GitHubStats />
        <Terminal />
        <Blog />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

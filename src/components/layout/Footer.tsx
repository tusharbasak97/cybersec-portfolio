"use client";

import { FiGithub, FiLinkedin, FiMail, FiTerminal } from "react-icons/fi";
import { securityQuotes } from "@/lib/constants";
import { useEffect, useState } from "react";

export default function Footer() {
  const [quote, setQuote] = useState(securityQuotes[0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuote(securityQuotes[Math.floor(Math.random() * securityQuotes.length)]);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#05070D]">
      {/* Gradient line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF9D]/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <FiTerminal className="h-5 w-5 text-[#00FF9D]" />
            <span className="font-mono text-sm font-bold tracking-wider text-white">
              CYBER<span className="text-[#00FF9D]">SEC</span>
            </span>
          </div>

          {/* Quote */}
          <p className="max-w-md text-center text-xs italic text-[#9CA3AF]/60 font-mono">
            {quote}
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: "https://github.com/tusharbasak97" },
              { icon: FiLinkedin, href: "https://www.linkedin.com/in/tusharbasak97/" },
              { icon: FiMail, href: "mailto:tusharbasak97@gmail.com" },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/[0.06] p-2.5 text-[#9CA3AF] transition-all hover:border-[#00FF9D]/20 hover:text-[#00FF9D]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/[0.04] pt-6 text-center">
          <p className="text-xs text-[#9CA3AF]/40 font-mono">
            © {new Date().getFullYear()} Tushar Basak. Secured with 🛡️ &amp; ☕
          </p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";

const SmoothScroll = dynamic(() => import("@/components/layout/SmoothScroll"));

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Alex Cipher | Cybersecurity Analyst · Network Engineer · Linux Specialist",
  description:
    "Portfolio of a Cybersecurity Analyst, Network Engineer, and Linux Specialist — showcasing projects, labs, certifications, and expertise in threat hunting, SOC operations, and infrastructure security.",
  keywords: [
    "cybersecurity",
    "network engineer",
    "linux",
    "SOC analyst",
    "threat hunting",
    "SIEM",
    "penetration testing",
    "cloud security",
    "DevSecOps",
    "portfolio",
  ],
  authors: [{ name: "Alex Cipher" }],
  openGraph: {
    title: "Alex Cipher | Cybersecurity Portfolio",
    description: "Cybersecurity Analyst · Network Engineer · Linux Specialist",
    url: "https://yourportfolio.dev",
    siteName: "CyberPortfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Cipher | Cybersecurity Portfolio",
    description: "Cybersecurity Analyst · Network Engineer · Linux Specialist",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alex Cipher",
  url: "https://yourportfolio.dev",
  jobTitle: "Cybersecurity Analyst",
  description:
    "Cybersecurity Analyst, Network Engineer, and Linux Specialist specializing in SOC operations, threat hunting, and infrastructure security.",
  sameAs: [
    "https://github.com/yourusername",
    "https://linkedin.com/in/yourusername",
    "https://app.hackthebox.com/profile/yourid",
    "https://tryhackme.com/p/yourusername",
  ],
  knowsAbout: [
    "Cybersecurity",
    "Network Engineering",
    "Linux Administration",
    "SOC Operations",
    "Threat Hunting",
    "Cloud Security",
    "DevSecOps",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-space-grotesk), var(--font-inter), system-ui, sans-serif" }}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}


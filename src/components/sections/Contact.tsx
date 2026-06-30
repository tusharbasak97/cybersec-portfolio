"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlowCard from "../ui/GlowCard";
import MagneticButton from "../ui/MagneticButton";
import { Turnstile } from "@marsidev/react-turnstile";
import { FiSend, FiCheckCircle, FiMail, FiMapPin, FiGithub, FiLinkedin, FiBox, FiFlag, FiMessageCircle, FiAlertTriangle } from "react-icons/fi";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    
    if (!turnstileToken && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
      setSubmitError("Please complete the security check.");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, turnstileToken }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setSubmitError(err.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[var(--text-secondary)]/40 outline-none transition-all focus:border-[var(--accent-green)]/30 focus:bg-white/[0.05] focus:ring-1 focus:ring-[var(--accent-green)]/20";

  return (
    <section id="contact" className="relative bg-[var(--bg-secondary)] py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          badge="Comms"
          title="Get In Touch"
          subtitle="Have a security challenge or opportunity? Let's connect."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="space-y-6 lg:col-span-2">
            <GlowCard className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-green)]/10">
                  <FiMail className="h-5 w-5 text-[var(--accent-green)]" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">Email</p>
                  <p className="text-sm font-medium text-white">
                    hello@alexcipher.dev
                  </p>
                </div>
              </div>
            </GlowCard>

            <GlowCard className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-cyan)]/10">
                  <FiMapPin className="h-5 w-5 text-[var(--accent-cyan)]" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">Location</p>
                  <p className="text-sm font-medium text-white">Cyberspace</p>
                </div>
              </div>
            </GlowCard>

            <GlowCard className="p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                Connect
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: FiGithub, href: "https://github.com/alexcipher", color: "var(--text-primary)", label: "GitHub" },
                  { icon: FiLinkedin, href: "https://linkedin.com/in/alexcipher", color: "var(--accent-cyan)", label: "LinkedIn" },
                  { icon: FiBox, href: "https://app.hackthebox.com/users/alexcipher", color: "var(--accent-green)", label: "HackTheBox" },
                  { icon: FiFlag, href: "https://tryhackme.com/p/alexcipher", color: "var(--danger)", label: "TryHackMe" },
                  { icon: FiMessageCircle, href: "https://discord.com/users/alexcipher", color: "var(--accent-purple)", label: "Discord" },
                ].map(({ icon: Icon, href, color, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] transition-all hover:border-white/20"
                    aria-label={label}
                    title={label}
                  >
                    <Icon className="h-4 w-4" style={{ color }} />
                  </a>
                ))}
              </div>
            </GlowCard>

            <div className="rounded-lg border border-[var(--success)]/20 bg-[var(--success)]/5 p-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                </span>
                <span className="text-xs text-[var(--success)]">
                  Available for new opportunities
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center rounded-xl border border-[var(--success)]/20 bg-[var(--success)]/5 p-12 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--success)]/10">
                  <FiCheckCircle className="h-8 w-8 text-[var(--success)]" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">
                  Message Sent!
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-6 text-xs text-[var(--accent-green)] hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`${inputClass} ${errors.name ? "border-[var(--danger)]/40" : ""}`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[var(--danger)]">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${inputClass} ${errors.email ? "border-[var(--danger)]/40" : ""}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[var(--danger)]">{errors.email}</p>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass}
                />
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none ${errors.message ? "border-[var(--danger)]/40" : ""}`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[var(--danger)]">{errors.message}</p>
                  )}
                </div>
                
                {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
                  <div className="flex justify-center py-2">
                    <Turnstile
                      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                      onSuccess={(token) => setTurnstileToken(token)}
                      options={{ theme: "dark" }}
                    />
                  </div>
                )}
                
                {submitError && (
                  <div className="flex items-center gap-2 rounded-lg bg-[var(--danger)]/10 px-4 py-3 text-[var(--danger)]">
                    <FiAlertTriangle className="h-4 w-4" />
                    <p className="text-sm font-medium">{submitError}</p>
                  </div>
                )}

                <MagneticButton
                  className="w-full gap-2 bg-[var(--accent-green)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-green)]/90 disabled:opacity-50"
                  onClick={() => {}}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Encrypting...
                    </>
                  ) : (
                    <>
                      <FiSend className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

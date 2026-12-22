import { NextResponse } from "next/server";

// Basic in-memory rate limiter for the API route.
// For multi-instance deployments, swap for Redis (Upstash) or a database.
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();

const RATE_LIMIT = 3; // Max requests
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || record.expiresAt < now) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = req.headers.get("x-forwarded-for") || "unknown_ip";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // 2. Parse Request Body
    const body = await req.json();
    const { name, email, subject, message, turnstileToken } = body ?? {};

    // 3. Field Validation
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      );
    }

    // 4. Cloudflare Turnstile Verification (enforced whenever TURNSTILE_SECRET_KEY is configured)
    const secretKey = process.env.TURNSTILE_SECRET_KEY;
    if (secretKey) {
      if (typeof turnstileToken !== "string" || !turnstileToken.trim()) {
        return NextResponse.json(
          { error: "Security verification token is required." },
          { status: 400 }
        );
      }

      const verifyEndpoint = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
      const res = await fetch(verifyEndpoint, {
        method: "POST",
        body: `secret=${encodeURIComponent(secretKey)}&response=${encodeURIComponent(turnstileToken)}`,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const data = await res.json();
      if (!data.success) {
        return NextResponse.json(
          { error: "CAPTCHA verification failed." },
          { status: 403 }
        );
      }
    }

    // 5. Deliver via Resend when RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          error:
            "Contact delivery is not configured yet. Please email tusharbasak97@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL || "tusharbasak97@gmail.com";
    const emailSubject =
      typeof subject === "string" && subject.trim()
        ? `[Portfolio] ${subject.trim()}`
        : `[Portfolio] Message from ${name.trim()}`;

    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: emailSubject,
        text: `From: ${name.trim()} <${email.trim()}>\nSubject: ${subject?.trim() || "(none)"}\n\n${message.trim()}`,
      }),
    });

    if (!mailRes.ok) {
      console.error("Resend delivery failed:", await mailRes.text());
      return NextResponse.json(
        { error: "Failed to deliver message. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact Form API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

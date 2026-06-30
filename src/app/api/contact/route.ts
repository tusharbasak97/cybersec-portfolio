import { NextResponse } from "next/server";
import crypto from "crypto";

// Basic in-memory rate limiter for the API route.
// In a real production deployment, you should use Redis (Upstash) or a DB.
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
    const isAllowed = checkRateLimit(ip);

    if (!isAllowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // 2. Parse Request Body
    const body = await req.json();
    const { name, email, subject, message, turnstileToken } = body;

    // 3. Validation
    if (!name || !email || !message || !turnstileToken) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    // 4. Cloudflare Turnstile Verification
    // The secret key should be stored in environment variables.
    // For demo purposes, we will mock the verification if the secret is missing.
    const secretKey = process.env.TURNSTILE_SECRET_KEY;
    
    if (secretKey) {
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
    } else {
      // Dummy mock delay for development without keys
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    // 5. Success (Mock Email Sending)
    // Here you would integrate with Resend, SendGrid, Amazon SES, etc.
    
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

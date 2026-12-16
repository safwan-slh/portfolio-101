import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "SAFWAN.DEV Portfolio <onboarding@resend.dev>";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-IP rate limiter (5 submissions / 10 min)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);

  // Prevent unbounded memory growth across long-lived instances
  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }

  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(name: string, email: string, message: string): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  return `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #fdf8f8; color: #1c1b1b; border: 1px solid #c4c7c7;">
      <p style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: 0.8px; text-transform: uppercase; color: #444748; margin: 0 0 12px 0;">
        SAFWAN.DEV // NEW PORTFOLIO INQUIRY
      </p>
      <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 16px 0; padding-bottom: 12px; border-bottom: 1px solid #c4c7c7;">
        Message from ${safeName}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 13px;">
        <tr>
          <td style="padding: 6px 0; color: #444748; font-family: ui-monospace, monospace; width: 96px;">SENDER</td>
          <td style="padding: 6px 0; color: #1c1b1b; font-weight: 500;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #444748; font-family: ui-monospace, monospace;">EMAIL</td>
          <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #000000;">${safeEmail}</a></td>
        </tr>
      </table>
      <div style="background: #ffffff; border: 1px solid #c4c7c7; padding: 16px; font-size: 14px; line-height: 1.6; color: #1c1b1b;">
        ${safeMessage}
      </div>
      <p style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; color: #747878; margin: 16px 0 0 0;">
        Reply directly to this email to respond to ${safeName}.
      </p>
    </div>
  `.trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID PAYLOAD" },
      { status: 400 },
    );
  }

  // Honeypot field: silently acknowledge automated bots without sending
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "TOO MANY REQUESTS — TRY AGAIN LATER" },
      { status: 429 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "PLEASE ENTER YOUR NAME OR COMPANY" },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "PLEASE ENTER A VALID WORK EMAIL" },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: "MESSAGE MUST BE AT LEAST 10 CHARACTERS" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  if (!apiKey || !toEmail) {
    console.error(
      "[/api/contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL in environment variables.",
    );
    return NextResponse.json(
      { ok: false, error: "EMAIL SERVICE NOT CONFIGURED" },
      { status: 503 },
    );
  }

  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio Inquiry] ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: buildEmailHtml(name, email, message),
      }),
    });

    if (!resendResponse.ok) {
      const errBody = await resendResponse.text().catch(() => "");
      console.error(
        `[/api/contact] Resend API error (${resendResponse.status}):`,
        errBody,
      );
      return NextResponse.json(
        { ok: false, error: "DELIVERY FAILED — USE DIRECT EMAIL" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/contact] Network error calling Resend:", err);
    return NextResponse.json(
      { ok: false, error: "NETWORK ERROR — TRY AGAIN" },
      { status: 502 },
    );
  }
}

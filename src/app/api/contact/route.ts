import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  // TODO: Wire real email provider (Resend / Nodemailer / Web3Forms) here
  // using environment variables such as RESEND_API_KEY and CONTACT_TO_EMAIL.

  return NextResponse.json({ ok: true });
}

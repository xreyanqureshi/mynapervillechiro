import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/lib/site";

/**
 * Contact form handler.
 *
 * Delivers submissions by email via Resend when RESEND_API_KEY is set. Until
 * it's configured, it validates and logs server-side so the form still works
 * end-to-end (nothing breaks pre-launch). Configure with:
 *   RESEND_API_KEY      — your Resend API key
 *   CONTACT_TO_EMAIL    — inbox that receives inquiries (default: the practice email)
 *   CONTACT_FROM_EMAIL  — verified sender (default: Resend's test sender)
 */
export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot — silently accept bots without doing anything.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;

  // Not configured yet: log so submissions are visible during development.
  if (!apiKey) {
    console.info("[contact] new submission (email not configured):", {
      name,
      email,
      service: body.service,
    });
    return NextResponse.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    const to = process.env.CONTACT_TO_EMAIL || SITE.contact.email;
    const from = process.env.CONTACT_FROM_EMAIL || `${SITE.shortName} <onboarding@resend.dev>`;

    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      body.phone ? `Phone: ${body.phone}` : null,
      body.service ? `Interested in: ${body.service}` : null,
      "",
      message,
    ].filter(Boolean) as string[];

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New website inquiry from ${name}`,
      text: lines.join("\n"),
    });

    if (error) {
      console.error("[contact] resend error:", error);
      return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send exception:", err);
    return NextResponse.json({ ok: false, error: "Send failed" }, { status: 500 });
  }
}

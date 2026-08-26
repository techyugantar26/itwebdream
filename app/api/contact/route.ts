import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, phone, message } = (body ?? {}) as Record<
    string,
    unknown
  >;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email.trim())) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const phoneValue = typeof phone === "string" ? phone.trim() : "";

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const toEmail = process.env.RESEND_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    console.error("Contact form: missing Resend environment variables.");
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safePhone = escapeHtml(phoneValue);
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

  try {
    const [internalResult, confirmationResult] = await Promise.allSettled([
      resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email.trim(),
        subject: `New project inquiry from ${name.trim()}`,
        html: `
          <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto;">
            <h2 style="margin-bottom: 4px;">New contact form submission</h2>
            <p style="color: #666; margin-top: 0;">Submitted via the ItWebDream website</p>
            <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
              <tr><td style="padding: 6px 0; color: #666; width: 90px;">Name</td><td style="padding: 6px 0;">${safeName}</td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Email</td><td style="padding: 6px 0;">${safeEmail}</td></tr>
              ${safePhone ? `<tr><td style="padding: 6px 0; color: #666;">Phone</td><td style="padding: 6px 0;">${safePhone}</td></tr>` : ""}
            </table>
            <p style="color: #666; margin-bottom: 4px;">Message</p>
            <p style="white-space: pre-wrap; line-height: 1.6;">${safeMessage}</p>
          </div>
        `,
      }),
      resend.emails.send({
        from: fromEmail,
        to: email.trim(),
        subject: "We've received your message — ItWebDream",
        html: `
          <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto;">
            <h2>Thanks for reaching out, ${safeName}!</h2>
            <p style="line-height: 1.6; color: #333;">
              We've received your message and a member of the ItWebDream team
              will get back to you within one business day.
            </p>
            <p style="color: #666; margin-bottom: 4px;">Here's a copy of what you sent us:</p>
            <p style="white-space: pre-wrap; line-height: 1.6; background: #f5f5f5; padding: 12px 16px; border-radius: 8px;">${safeMessage}</p>
            <p style="line-height: 1.6; color: #333;">
              In the meantime, feel free to reach us directly at
              <a href="mailto:itwebdream@gmail.com">itwebdream@gmail.com</a>
              or +91 8707579029.
            </p>
            <p style="color: #333;">— The ItWebDream team</p>
          </div>
        `,
      }),
    ]);

    if (internalResult.status === "rejected") {
      console.error("Contact form: failed to notify team", internalResult.reason);
      return NextResponse.json(
        { error: "Something went wrong. Please try again later." },
        { status: 502 },
      );
    }

    if (confirmationResult.status === "rejected") {
      console.error(
        "Contact form: failed to send confirmation email",
        confirmationResult.reason,
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form: unexpected error", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}

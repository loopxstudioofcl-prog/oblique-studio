import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { agency } from "@/data/site";

type Payload = {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[c];
  });
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length < 2 || name.length > 120) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!projectType || projectType.length > 120) {
    return NextResponse.json({ ok: false, error: "Please select a project type." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Please tell us a little more about your project (at least 10 characters)." },
      { status: 400 }
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    name,
    email,
    projectType,
    message,
    submittedAt: new Date().toISOString(),
  };

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Oblique Studio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL ?? agency.email],
          reply_to: email,
          subject: `New project enquiry — ${projectType}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Project type: ${projectType}`,
            "",
            message,
          ].join("\n"),
          html: `<h2>New project enquiry</h2><p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}<br/><strong>Project type:</strong> ${escapeHtml(projectType)}</p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
        }),
      });
      if (!response.ok) {
        console.error("Resend rejected enquiry:", response.status, await response.text());
        return NextResponse.json(
          { ok: false, error: "We couldn't deliver your message right now. Please email us directly." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, delivery: "email", message: "Thanks — your enquiry is with us." });
    } catch (err) {
      console.error("Email delivery failed:", err);
      return NextResponse.json(
        { ok: false, error: "We couldn't deliver your message right now. Please email us directly." },
        { status: 502 }
      );
    }
  }

  // No email provider configured: store locally (dev) or in /tmp (serverless),
  // and keep a copy in runtime logs so enquiries are never silently lost.
  console.info("Contact enquiry received:", JSON.stringify(entry));
  const dirs = [path.join(process.cwd(), "data"), tmpdir()];
  let saved = false;
  for (const dir of dirs) {
    try {
      const file = path.join(dir, "submissions.json");
      await mkdir(dir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const parsed = JSON.parse(await readFile(file, "utf8"));
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      await writeFile(file, JSON.stringify([...existing, entry], null, 2), "utf8");
      saved = true;
      break;
    } catch (err) {
      console.warn(`Could not persist enquiry in ${dir}:`, err);
    }
  }

  if (!saved) {
    return NextResponse.json(
      { ok: false, error: "We couldn't save your message right now. Please email us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, delivery: "local", message: "Thanks — your enquiry is with us." });
}

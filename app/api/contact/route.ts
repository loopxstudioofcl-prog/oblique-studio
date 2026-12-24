import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type Payload = {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, "submissions.json");
    await mkdir(dir, { recursive: true });
    let existing: unknown[] = [];
    try {
      const raw = await readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    await writeFile(file, JSON.stringify([...existing, entry], null, 2), "utf8");
  } catch (err) {
    console.error("Failed to persist contact submission:", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't save your message right now. Please email us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, message: "Thanks — your enquiry is with us." }, { status: 200 });
}

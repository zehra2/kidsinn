import { NextResponse } from "next/server";
import { spawn } from "child_process";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TO = "hello@bestkidbooks.online";
const FROM = "hello@bestkidbooks.online";

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// Strip CR/LF so user input can never inject extra mail headers.
function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled = bot. Pretend success, send nothing.
  if (clean(body.website, 100)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const topic = clean(body.topic, 100) || "Website contact form";
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please add your name, a valid email and a message." },
      { status: 400 }
    );
  }

  const mail = [
    `To: ${TO}`,
    `From: BEST KidSbooks Website <${FROM}>`,
    `Reply-To: ${headerSafe(name)} <${headerSafe(email)}>`,
    `Subject: [Contact form] ${headerSafe(topic)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    "",
    message,
    "",
  ].join("\n");

  try {
    await new Promise<void>((resolve, reject) => {
      const proc = spawn("/usr/sbin/sendmail", ["-t", "-i", "-f", FROM]);
      let stderr = "";
      proc.stderr.on("data", (d) => (stderr += d.toString()));
      proc.on("error", reject);
      proc.on("close", (code) =>
        code === 0 ? resolve() : reject(new Error(stderr || `sendmail exited ${code}`))
      );
      proc.stdin.end(mail);
    });
  } catch (err) {
    console.error("[contact] sendmail failed:", err);
    return NextResponse.json(
      { error: `We could not send that just now. Please email ${TO} directly.` },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

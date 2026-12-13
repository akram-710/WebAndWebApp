import { NextResponse } from "next/server";

// POST /api/contact — validates a contact request. Persist and route messages after a mail/database provider is configured.
export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const { name, email, subject, message } = body;
    if (typeof name !== "string" || name.trim().length < 2 || name.length > 100 || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || email.length > 254 || typeof subject !== "string" || subject.length > 120 || typeof message !== "string" || message.trim().length < 10 || message.length > 5000) {
      return NextResponse.json({ error: "Please review the required fields" }, { status: 400 });
    }
    return NextResponse.json({ received: true, messageId: crypto.randomUUID() }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

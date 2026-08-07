import { randomUUID } from "node:crypto";

import { createQuickServer } from "@quickengine/quick";

/**
 * Contact form -> a client record in QuickDash.
 *
 * 🔴 This route exists because a browser key cannot capture a lead. Creating a
 * client needs `clients:write`, which is server-only by design, and the
 * `forms-intake` module is not built yet — so every public site that wants a
 * contact form needs exactly this shim. It is the smallest honest version of it.
 *
 * The secret never reaches the browser: it is read here, in a route handler,
 * from an unprefixed variable.
 */

const apiUrl =
  process.env.QUICKDASH_API_URL ?? process.env.NEXT_PUBLIC_QUICKDASH_API_URL;
const workspaceId =
  process.env.QUICKDASH_WORKSPACE_ID ??
  process.env.NEXT_PUBLIC_QUICKDASH_WORKSPACE_ID;
const token = process.env.QUICKDASH_API_KEY;

type Submission = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  /** Honeypot. A real person leaves it empty; most bots fill everything in. */
  website?: unknown;
};

const asTrimmedString = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  if (!apiUrl || !workspaceId || !token) {
    console.error(
      "[contact] QuickDash is not configured; dropping submission.",
    );
    return Response.json(
      { error: "Contact is not configured yet." },
      { status: 503 },
    );
  }

  let submission: Submission;
  try {
    submission = (await request.json()) as Submission;
  } catch {
    return Response.json({ error: "Expected JSON." }, { status: 400 });
  }

  // Silently accept and discard: telling a bot it was detected only teaches it.
  if (asTrimmedString(submission.website, 1) !== "") {
    return Response.json({ ok: true });
  }

  const name = asTrimmedString(submission.name, 120);
  const email = asTrimmedString(submission.email, 200);
  const message = asTrimmedString(submission.message, 5000);

  if (!name || !email || !message) {
    return Response.json(
      { error: "Name, email and message are all required." },
      { status: 400 },
    );
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: "That email looks wrong." }, { status: 400 });
  }

  const quick = createQuickServer({
    baseUrl: apiUrl,
    workspaceId,
    credential: { type: "scoped", token },
  });

  try {
    await quick.clients.create(
      {
        name,
        email,
        notes: message,
        // Where the lead came from, so the operator can tell the contact form
        // apart from a client they added by hand.
        fields: { source: "portfolio-contact-form" },
      },
      // QuickDash is idempotent on this key. A fresh one per submission is
      // correct: two people may legitimately send the same words.
      randomUUID(),
    );
  } catch (error) {
    const detail = error as { code?: string; requestId?: string | null };
    console.error(
      "[contact] client create failed:",
      detail.code,
      detail.requestId,
    );
    return Response.json(
      { error: "Could not send that. Try again shortly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

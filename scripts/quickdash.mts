/**
 * Register this site's content slots with its QuickDash workspace, and seed them.
 *
 *   pnpm quickdash:sync    declare the slots (safe, idempotent, run on deploy)
 *   pnpm quickdash:seed    push the current values in (one-time, overwrites)
 *   pnpm quickdash:status  what the workspace currently holds
 *
 * 🔴 Uses the SERVER key. Writing content needs `catalog:write`, which a browser
 * key can never carry, so this is a build/ops step and never runs in the app.
 *
 * ⚠️ The SDK has no content-management resource — `quick.site.content()` is
 * read-only — so the manage endpoints go through `client.request()` directly.
 */

import { createQuickServer } from "@quickengine/quick";

import { defaults } from "../src/lib/quickdash/defaults.ts";
import { manifestSlots, slots } from "../src/lib/quickdash/manifest.ts";
import type { ContentKey } from "../src/lib/quickdash/types.ts";

const apiUrl =
  process.env.QUICKDASH_API_URL ?? process.env.NEXT_PUBLIC_QUICKDASH_API_URL;
const workspaceId =
  process.env.QUICKDASH_WORKSPACE_ID ??
  process.env.NEXT_PUBLIC_QUICKDASH_WORKSPACE_ID;
const token = process.env.QUICKDASH_API_KEY;

if (!apiUrl || !workspaceId || !token) {
  console.error(
    "Missing configuration. Needs QUICKDASH_API_KEY plus an API url and workspace id.\n" +
      "Copy .env.example to .env.local and fill it in from the Connect page.",
  );
  process.exit(1);
}

const quick = createQuickServer({
  baseUrl: apiUrl,
  workspaceId,
  credential: { type: "scoped", token },
});

/** Declare the slots. Carries no values, so it cannot overwrite anyone's words. */
async function sync() {
  const payload = manifestSlots();
  await quick.request("/content/manage/manifest", {
    method: "POST",
    body: { slots: payload },
  });
  console.log(`Registered ${payload.length} slots.`);
  for (const slot of payload) {
    console.log(`  ${slot.group.padEnd(10)} ${slot.key}`);
  }
}

/**
 * Push the local values up, then publish them.
 *
 * ⚠️ Overwrites whatever is in the workspace. This is a first-run convenience so
 * the operator opens a populated dashboard instead of empty boxes — not
 * something to run on deploy, or it would undo their edits every time.
 */
async function seed() {
  const keys = Object.keys(slots) as ContentKey[];

  for (const key of keys) {
    const slot = slots[key];
    await quick.request(`/content/manage/${encodeURIComponent(key)}`, {
      method: "PUT",
      body: {
        type: slot.type,
        kind: slot.kind,
        label: slot.label,
        description: slot.description ?? null,
        group: slot.group,
        value: defaults[key],
      },
    });
    console.log(`  wrote ${key}`);
  }

  await quick.request("/content/manage/publish", {
    method: "POST",
    body: { keys, published: true },
  });
  console.log(`Seeded and published ${keys.length} slots.`);
}

/** What the workspace actually holds — published and draft. */
async function status() {
  const { data } = await quick.request<{
    entries: Array<{ key: string; published: boolean; group: string | null }>;
  }>("/content/manage/all");

  const entries = data.entries ?? [];
  if (entries.length === 0) {
    console.log("No slots registered yet. Run `pnpm quickdash:sync`.");
    return;
  }

  console.log(`${entries.length} slots in the workspace:`);
  for (const entry of entries) {
    console.log(
      `  ${entry.published ? "published" : "draft    "}  ${entry.key}`,
    );
  }

  const declared = new Set(Object.keys(slots));
  const orphans = entries.filter((entry) => !declared.has(entry.key));
  if (orphans.length > 0) {
    console.log(
      `\n${orphans.length} slot(s) in the workspace this site no longer declares:`,
    );
    for (const orphan of orphans) console.log(`  ${orphan.key}`);
  }
}

const command = process.argv[2];
const commands: Record<string, () => Promise<void>> = { sync, seed, status };

const run = commands[command ?? ""];
if (!run) {
  console.error(
    `Unknown command "${command ?? ""}". Use sync, seed, or status.`,
  );
  process.exit(1);
}

try {
  await run();
} catch (error) {
  // QuickApiError carries a stable code and a requestId worth quoting in a bug
  // report, so surface both rather than a generic stack.
  const detail = error as {
    code?: string;
    status?: number;
    requestId?: string | null;
  };
  if (detail.code) {
    console.error(
      `\nFailed: ${detail.code}${detail.status ? ` (${detail.status})` : ""}` +
        `${detail.requestId ? `\nrequestId: ${detail.requestId}` : ""}`,
    );
    if (detail.code === "module_disabled") {
      console.error(
        "Enable the Content module on this workspace in QuickDash.",
      );
    }
    if (detail.code === "capability_denied") {
      console.error(
        "This key lacks catalog:write. Issue a scoped server key that has it.",
      );
    }
    process.exit(1);
  }
  throw error;
}

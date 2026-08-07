import type { ContentKey } from "./types";

/**
 * What the operator sees in QuickDash.
 *
 * `pnpm quickdash:sync` POSTs this to `/v1/content/manage/manifest`. The call is
 * idempotent and carries no values, so re-syncing on every deploy can never wipe
 * words somebody wrote in the dashboard.
 *
 * `label` and `description` are the entire UI — the Content module renders a
 * form from this and nothing else, so a vague label here is a confusing input
 * box there.
 */

/** Mirrors `CONTENT_TYPES` in @quickengine/db — the module rejects anything else. */
export type SlotType =
  | "text"
  | "richtext"
  | "image"
  | "url"
  | "number"
  | "boolean"
  | "json";

export type Slot = {
  type: SlotType;
  /** `single`: the value is the value. `list`: the value is an ordered array. */
  kind: "single" | "list";
  label: string;
  description?: string;
  /** Groups slots into sections in the dashboard. */
  group: string;
};

/**
 * Keyed by `ContentKey`, so a slot added to `ContentShape` without a manifest
 * entry — or the reverse — fails to compile rather than silently going missing
 * from the dashboard.
 */
export const slots: Record<ContentKey, Slot> = {
  "site.footer.bio": {
    type: "text",
    kind: "single",
    label: "Footer bio",
    description: "The short paragraph under your name in the footer.",
    group: "Site",
  },
  "site.social": {
    type: "json",
    kind: "list",
    label: "Social links",
    description:
      "Each entry: label, url. Shown in the footer. An entry with an empty url is skipped.",
    group: "Site",
  },

  "home.hero.name": {
    type: "text",
    kind: "single",
    label: "Hero name",
    description: "The large name on the homepage. Line breaks are preserved.",
    group: "Home",
  },
  "home.hero.tagline": {
    type: "text",
    kind: "single",
    label: "Hero tagline",
    description: "The line under your name. Line breaks are preserved.",
    group: "Home",
  },
  "home.profile.image": {
    type: "image",
    kind: "single",
    label: "Profile photo",
    description: "The portrait beside the hero.",
    group: "Home",
  },

  "projects.eyebrow": {
    type: "text",
    kind: "single",
    label: "Page label",
    group: "Projects",
  },
  "projects.heading": {
    type: "text",
    kind: "single",
    label: "Page heading",
    group: "Projects",
  },
  "projects.intro": {
    type: "text",
    kind: "single",
    label: "Page intro",
    group: "Projects",
  },
  "projects.items": {
    type: "json",
    kind: "list",
    label: "Projects",
    description:
      "Each entry: number, title, description, stack (a list of technologies). Order here is the order on the page.",
    group: "Projects",
  },

  "journal.eyebrow": {
    type: "text",
    kind: "single",
    label: "Page label",
    group: "Journal",
  },
  "journal.heading": {
    type: "text",
    kind: "single",
    label: "Page heading",
    group: "Journal",
  },
  "journal.intro": {
    type: "text",
    kind: "single",
    label: "Page intro",
    group: "Journal",
  },
  "journal.entries": {
    type: "json",
    kind: "list",
    label: "Journal entries",
    description:
      "Each entry: date, title, body. Newest first — order here is the order on the page.",
    group: "Journal",
  },

  "about.eyebrow": {
    type: "text",
    kind: "single",
    label: "Page label",
    group: "About",
  },
  "about.heading": {
    type: "text",
    kind: "single",
    label: "Page heading",
    group: "About",
  },
  "about.intro": {
    type: "text",
    kind: "single",
    label: "Page intro",
    group: "About",
  },
  "about.sections": {
    type: "json",
    kind: "list",
    label: "About sections",
    description:
      "Each entry: heading, paragraphs (a list of paragraphs). Order here is the order on the page.",
    group: "About",
  },

  "guestbook.entries": {
    type: "json",
    kind: "list",
    label: "Guestbook messages",
    description:
      "Each entry: message, author. Add real notes people send you. The section is hidden entirely while this is empty.",
    group: "Guestbook",
  },
};

/** The payload `/v1/content/manage/manifest` expects. */
export function manifestSlots() {
  return Object.entries(slots).map(([key, slot]) => ({
    key,
    type: slot.type,
    kind: slot.kind,
    label: slot.label,
    description: slot.description ?? null,
    group: slot.group,
  }));
}

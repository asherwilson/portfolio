import { cache } from "react";

import { quickRead } from "./client";
import { defaults } from "./defaults";
import type { ContentKey, ContentShape } from "./types";

/**
 * Read the site's content.
 *
 * One request per render pass — `GET /v1/content` returns every published slot
 * as a flat map, so there is nothing to batch and no reason for a page to ask
 * twice. `cache()` dedupes across components in the same pass.
 *
 * 🔴 Never throws. A page render must not depend on QuickDash being reachable,
 * so every failure path lands on `defaults`. That is what makes it safe to ship
 * a site before its workspace exists, and what stops an outage turning into a
 * blank page instead of a stale one.
 */
export const getContent = cache(async (): Promise<Content> => {
  const quick = quickRead();
  if (!quick) return new Content({});

  try {
    const { data } = await quick.site.content();
    return new Content(data.content ?? {});
  } catch (error) {
    // Worth a log: a misconfigured key fails exactly like a disabled module,
    // and both look like "the site just shows the old words".
    console.error("[quickdash] content read failed, using defaults:", error);
    return new Content({});
  }
});

/**
 * Published content, with the local default standing in wherever the workspace
 * has nothing to say yet.
 */
export class Content {
  constructor(private readonly published: Record<string, unknown>) {}

  /**
   * The value for a slot.
   *
   * Falls back when the slot is absent, null, or an empty string — an operator
   * clearing a field should get the default back, not an empty page. An empty
   * *array* is respected: deliberately emptying a list is a real edit.
   */
  get<K extends ContentKey>(key: K): ContentShape[K] {
    const value = this.published[key];
    if (value === undefined || value === null || value === "") {
      return defaults[key];
    }
    return value as ContentShape[K];
  }

  /** True when this slot came from QuickDash rather than `defaults.ts`. */
  isManaged(key: ContentKey): boolean {
    const value = this.published[key];
    return value !== undefined && value !== null && value !== "";
  }
}

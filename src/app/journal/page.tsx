import type { Metadata } from "next";
import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Small updates and notes from the process.",
};

export default async function JournalPage() {
  const content = await getContent();
  const entries = content.get("journal.entries");

  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">
          {content.get("journal.eyebrow")}
        </p>

        <h1 className="mt-6 whitespace-pre-line text-6xl leading-[0.95] tracking-tight">
          {content.get("journal.heading")}
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          {content.get("journal.intro")}
        </p>
      </header>

      <div className="mt-24 space-y-16">
        {entries.map((entry) => (
          <article
            key={entry.title}
            className="relative border-l border-neutral-200 pl-8"
          >
            <p className="text-sm text-neutral-500">{entry.date}</p>

            <h2 className="mt-3 text-2xl tracking-tight">{entry.title}</h2>

            <p className="mt-4 leading-relaxed text-neutral-600">
              {entry.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

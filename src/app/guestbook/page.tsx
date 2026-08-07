import type { Metadata } from "next";
import Link from "next/link";

import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Leave a note.",
};

export default async function GuestbookPage() {
  const content = await getContent();
  const entries = content.get("guestbook.entries");

  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Guestbook</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Leave a note.
          <br />
          Say hello.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A small corner of the internet where visitors can leave a message.
        </p>
      </header>

      <div className="mt-24">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Sign the guestbook
          </h2>

          {/*
            Honest placeholder rather than a form that does nothing. Guestbook
            entries need a public write path, and the only one QuickDash offers
            today would file a visitor as a client record, which is the wrong
            shape. Until `forms-intake` exists, this points somewhere real.
          */}
          <p className="mt-8 leading-relaxed text-neutral-600">
            Signing isn&apos;t open yet. In the meantime,{" "}
            <Link href="/contact" className="underline underline-offset-4">
              send me a message
            </Link>{" "}
            and I&apos;ll add it here.
          </p>
        </section>

        {entries.length > 0 && (
          <section className="mt-24 border-t border-neutral-200 pt-12">
            <h2 className="text-sm uppercase tracking-widest text-neutral-500">
              Recent messages
            </h2>

            <div className="mt-10 space-y-10">
              {entries.map((entry) => (
                <article key={`${entry.author}-${entry.message}`}>
                  <p className="text-lg leading-relaxed">{entry.message}</p>

                  <p className="mt-3 text-sm text-neutral-500">
                    — {entry.author}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

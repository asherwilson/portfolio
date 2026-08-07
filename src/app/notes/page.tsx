import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short observations, half-formed and kept anyway.",
};

export default function NotesPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Notes</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Small ideas,
          <br />
          collected.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          Short thoughts, observations, and ideas worth keeping.
        </p>
      </header>

      <div className="mt-24 space-y-12">
        <article>
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-neutral-500">Software</p>

            <p className="text-sm text-neutral-500">August 2026</p>
          </div>

          <h2 className="mt-4 text-2xl tracking-tight">
            Systems should make complexity invisible.
          </h2>

          <p className="mt-4 leading-relaxed text-neutral-600">
            The best software does not remove complexity. It hides it behind
            thoughtful interfaces.
          </p>
        </article>

        <article>
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-neutral-500">Design</p>

            <p className="text-sm text-neutral-500">July 2026</p>
          </div>

          <h2 className="mt-4 text-2xl tracking-tight">
            Good design reduces friction.
          </h2>

          <p className="mt-4 leading-relaxed text-neutral-600">
            Interfaces should help people accomplish things without forcing them
            to understand the machinery underneath.
          </p>
        </article>

        <article>
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-neutral-500">Learning</p>

            <p className="text-sm text-neutral-500">July 2026</p>
          </div>

          <h2 className="mt-4 text-2xl tracking-tight">
            Build before you optimize.
          </h2>

          <p className="mt-4 leading-relaxed text-neutral-600">
            Understanding the problem deeply usually matters more than
            prematurely improving the solution.
          </p>
        </article>
      </div>
    </section>
  );
}

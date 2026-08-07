import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archive",
  description: "Older projects, experiments and research.",
};

export default function ArchivePage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Archive</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Everything
          <br />
          collected.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of projects, experiments, notes, ideas, and things
          I&apos;ve worked on over time.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            2026
          </h2>

          <div className="mt-10 space-y-12">
            <article>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl tracking-tight">QuickDash</h3>

                <span className="text-sm text-neutral-500">Project</span>
              </div>

              <p className="mt-4 leading-relaxed text-neutral-600">
                A modular business operating system built for modern teams.
              </p>
            </article>

            <article>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl tracking-tight">NeoEngine</h3>

                <span className="text-sm text-neutral-500">Experiment</span>
              </div>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Exploring decentralized infrastructure and distributed compute
                systems.
              </p>
            </article>

            <article>
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl tracking-tight">Maschina</h3>

                <span className="text-sm text-neutral-500">Research</span>
              </div>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Exploring autonomous software systems and AI agent frameworks.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Earlier
          </h2>

          <div className="mt-10 space-y-10">
            <article>
              <h3 className="text-2xl tracking-tight">Previous Experiments</h3>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Smaller ideas, prototypes, designs, and unfinished projects.
              </p>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}

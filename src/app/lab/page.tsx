import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab",
  description: "Work in progress and things still being figured out.",
};

export default function LabPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Lab</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Experiments,
          <br />
          prototypes,
          <br />
          and ideas.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A place for unfinished projects, technical experiments, and ideas that
          are still becoming something.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Active
          </h2>

          <div className="mt-10 space-y-12">
            <article>
              <p className="text-sm text-neutral-500">01</p>

              <h3 className="mt-3 text-2xl tracking-tight">AI Agent Systems</h3>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Exploring how autonomous software agents can collaborate,
                communicate, and complete complex tasks.
              </p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">02</p>

              <h3 className="mt-3 text-2xl tracking-tight">
                Distributed Infrastructure
              </h3>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Researching decentralized systems, compute networks, and
                alternative approaches to infrastructure.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Ideas
          </h2>

          <div className="mt-10 space-y-10">
            <article>
              <h3 className="text-2xl tracking-tight">Future Experiments</h3>

              <p className="mt-4 leading-relaxed text-neutral-600">
                A collection of ideas waiting to be explored.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Archived
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Older prototypes, abandoned ideas, and experiments that taught me
            something.
          </p>
        </section>
      </div>
    </section>
  );
}

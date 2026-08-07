import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design",
  description: "Principles and visual explorations.",
};

export default function DesignPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Design</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Designing
          <br />
          systems and
          <br />
          experiences.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          Exploring the relationship between design, technology, and the way
          people interact with software.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Principles
          </h2>

          <div className="mt-10 space-y-12">
            <article>
              <p className="text-sm text-neutral-500">01</p>

              <h3 className="mt-3 text-3xl tracking-tight">
                Clarity over complexity
              </h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Good interfaces should make complex systems feel simple without
                hiding their power.
              </p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">02</p>

              <h3 className="mt-3 text-3xl tracking-tight">
                Systems over decoration
              </h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Strong foundations create consistency. Design should come from
                structure, not random visual decisions.
              </p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">03</p>

              <h3 className="mt-3 text-3xl tracking-tight">Reduce friction</h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Every interaction should help people move forward naturally.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Explorations
          </h2>

          <div className="mt-10 space-y-10">
            <article className="border border-neutral-200 p-8">
              <div className="aspect-[16/9] border border-neutral-200">
                <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                  Design Exploration
                </div>
              </div>

              <h3 className="mt-6 text-2xl tracking-tight">
                Interface Systems
              </h3>

              <p className="mt-3 text-neutral-600">
                Experiments with layouts, typography, and interaction patterns.
              </p>
            </article>

            <article className="border border-neutral-200 p-8">
              <div className="aspect-[16/9] border border-neutral-200">
                <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                  Visual Experiment
                </div>
              </div>

              <h3 className="mt-6 text-2xl tracking-tight">Visual Language</h3>

              <p className="mt-3 text-neutral-600">
                Exploring how systems create recognizable identities.
              </p>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}

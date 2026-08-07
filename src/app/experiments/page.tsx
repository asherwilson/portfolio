import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experiments",
  description: "Questions explored in code.",
};

export default function ExperimentsPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Experiments</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Testing ideas,
          <br />
          learning by building.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          Technical explorations, design tests, and small investigations into
          how things work.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <article>
          <p className="text-sm text-neutral-500">01</p>

          <h2 className="mt-4 text-3xl tracking-tight">
            Building a Modular Application Architecture
          </h2>

          <div className="mt-8 space-y-5 leading-relaxed text-neutral-600">
            <p>
              <strong className="text-neutral-900">Question:</strong> How can
              large applications stay flexible as they grow?
            </p>

            <p>
              <strong className="text-neutral-900">Exploration:</strong> Testing
              modular systems, reusable components, and scalable application
              structures.
            </p>

            <p>
              <strong className="text-neutral-900">Result:</strong> Better
              understanding of designing systems that can evolve over time.
            </p>
          </div>

          <p className="mt-8 text-sm text-neutral-500">
            Next.js · TypeScript · Architecture
          </p>
        </article>

        <article>
          <p className="text-sm text-neutral-500">02</p>

          <h2 className="mt-4 text-3xl tracking-tight">Exploring AI Agents</h2>

          <div className="mt-8 space-y-5 leading-relaxed text-neutral-600">
            <p>
              <strong className="text-neutral-900">Question:</strong> How can
              software systems become more autonomous?
            </p>

            <p>
              <strong className="text-neutral-900">Exploration:</strong>{" "}
              Studying agent frameworks, workflows, and collaborative systems.
            </p>

            <p>
              <strong className="text-neutral-900">Result:</strong> New
              approaches for thinking about software automation.
            </p>
          </div>

          <p className="mt-8 text-sm text-neutral-500">AI · Agents · Systems</p>
        </article>
      </div>
    </section>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "How I can help, and how I work.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Services</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Building software,
          <br />
          systems,
          <br />
          and products.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          Helping turn ideas into reliable software through development,
          architecture, and thoughtful design.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            What I Do
          </h2>

          <div className="mt-10 space-y-12">
            <article>
              <p className="text-sm text-neutral-500">01</p>

              <h3 className="mt-3 text-3xl tracking-tight">
                Software Development
              </h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Building modern applications, platforms, and tools using
                scalable technologies and thoughtful architecture.
              </p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">02</p>

              <h3 className="mt-3 text-3xl tracking-tight">Systems Design</h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Designing the foundations behind software: architecture,
                workflows, integrations, and infrastructure.
              </p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">03</p>

              <h3 className="mt-3 text-3xl tracking-tight">
                Product Development
              </h3>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Helping shape ideas into products by combining engineering,
                design, and user experience.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            How I Work
          </h2>

          <div className="mt-8 space-y-5 leading-relaxed text-neutral-600">
            <p>
              I focus on understanding the problem first, then building the
              simplest system that can grow with the idea.
            </p>

            <p>
              Every project is approached with an emphasis on clarity,
              maintainability, and long-term thinking.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Interested?
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Have a project, idea, or problem you want to solve?
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block text-xl underline underline-offset-8"
          >
            Start a conversation →
          </a>
        </section>
      </div>
    </section>
  );
}

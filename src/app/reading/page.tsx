import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reading",
  description: "Books read and being read.",
};

export default function ReadingPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Reading</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Books,
          <br />
          ideas,
          <br />
          and influences.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of books, articles, and ideas that have shaped how I
          think and build.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Currently Reading
          </h2>

          <div className="mt-10 space-y-12">
            <article>
              <h3 className="text-3xl tracking-tight">
                Designing Data-Intensive Applications
              </h3>

              <p className="mt-2 text-neutral-500">Martin Kleppmann</p>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Learning more about distributed systems, databases, and the
                architecture behind reliable software.
              </p>
            </article>

            <article>
              <h3 className="text-3xl tracking-tight">
                The Pragmatic Programmer
              </h3>

              <p className="mt-2 text-neutral-500">
                Andrew Hunt &amp; David Thomas
              </p>

              <p className="mt-5 leading-relaxed text-neutral-600">
                Revisiting fundamentals around software craftsmanship and
                engineering practices.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Read
          </h2>

          <div className="mt-10 space-y-10">
            <article>
              <h3 className="text-2xl tracking-tight">Zero to One</h3>

              <p className="mt-2 text-neutral-500">Peter Thiel</p>

              <p className="mt-3 text-neutral-600">
                Thinking about creating new products rather than simply
                improving existing ones.
              </p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Clean Architecture</h3>

              <p className="mt-2 text-neutral-500">Robert C. Martin</p>

              <p className="mt-3 text-neutral-600">
                Exploring software structure, boundaries, and maintainable
                systems.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Topics
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Software architecture, distributed systems, artificial intelligence,
            design, entrepreneurship, creativity, and the future of technology.
          </p>
        </section>
      </div>
    </section>
  );
}

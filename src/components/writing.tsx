export default function Writing() {
  return (
    <section className="py-20 sm:py-24">
      <div>
        <p className="mb-10 text-sm uppercase tracking-[0.2em]">Writing</p>

        <div className="max-w-3xl">
          <h2 className="text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            Thoughts, experiments,
            <br />
            and things I&apos;m learning.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <article className="group border border-neutral-200 p-8 transition-colors hover:bg-neutral-50">
            <div className="flex items-start justify-between">
              <span className="text-sm text-neutral-500">01</span>

              <span className="text-sm text-neutral-500">Featured</span>
            </div>

            <div className="mt-20">
              <h3 className="text-3xl tracking-tight">
                Building the Future of Software
              </h3>

              <p className="mt-4 max-w-md leading-relaxed text-neutral-600">
                Notes on creating systems, products, and software that scale
                beyond simple features.
              </p>

              <div className="mt-8 flex items-center justify-between text-sm">
                <span className="text-neutral-500">Systems · 8 min read</span>

                <span>Read →</span>
              </div>
            </div>
          </article>

          <article className="group border border-neutral-200 p-8 transition-colors hover:bg-neutral-50">
            <div className="flex items-start justify-between">
              <span className="text-sm text-neutral-500">02</span>
            </div>

            <div className="mt-20">
              <h3 className="text-3xl tracking-tight">
                Designing Products That Feel Good
              </h3>

              <p className="mt-4 max-w-md leading-relaxed text-neutral-600">
                Exploring the relationship between engineering, design, and
                human experience.
              </p>

              <div className="mt-8 flex items-center justify-between text-sm">
                <span className="text-neutral-500">Design · 6 min read</span>

                <span>Read →</span>
              </div>
            </div>
          </article>

          <article className="group border border-neutral-200 p-8 lg:col-span-2 transition-colors hover:bg-neutral-50">
            <div className="flex items-start justify-between">
              <span className="text-sm text-neutral-500">03</span>
            </div>

            <div className="mt-20">
              <h3 className="text-3xl tracking-tight">
                Lessons From Building QuickDash
              </h3>

              <p className="mt-4 max-w-xl leading-relaxed text-neutral-600">
                Reflections on building a platform, making architecture
                decisions, and shipping software.
              </p>

              <div className="mt-8 flex items-center justify-between text-sm">
                <span className="text-neutral-500">
                  Engineering · 10 min read
                </span>

                <span>Read →</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

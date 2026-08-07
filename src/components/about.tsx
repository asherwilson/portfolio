export default function About() {
  return (
    <section className="py-20 sm:py-24">
      <div>
        <p className="mb-10 text-sm uppercase tracking-[0.2em]">About</p>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              I build software that turns complex ideas into simple systems.
            </h2>
          </div>

          <div className="space-y-10">
            <p className="max-w-xl text-lg leading-relaxed text-neutral-600">
              I&apos;m a developer and systems designer focused on building
              products, platforms, and experiences that sit between technology
              and people.
            </p>

            <div className="grid gap-8 text-sm sm:grid-cols-2">
              <div>
                <p className="mb-3 text-neutral-500">Currently</p>

                <ul className="space-y-2">
                  <li>Building QuickDash</li>
                  <li>Exploring distributed systems</li>
                  <li>Designing digital products</li>
                </ul>
              </div>

              <div>
                <p className="mb-3 text-neutral-500">Stack</p>

                <ul className="space-y-2">
                  <li>TypeScript</li>
                  <li>Next.js</li>
                  <li>React</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

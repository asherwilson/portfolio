import type { Metadata } from "next";
import TextPage from "@/components/text-page";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, projects and skills.",
};

export default function ResumePage() {
  return (
    <TextPage>
      <header className="text-center">
        <h1 className="text-6xl leading-none tracking-tight">Asher Wilson</h1>

        <p className="mt-6 text-xl">
          Software Developer &amp; Systems Designer
        </p>

        <div className="mt-6 text-sm text-neutral-500">
          <p>Building software systems, products, and infrastructure.</p>

          <p className="mt-2">Email · GitHub · LinkedIn</p>
        </div>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Profile
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Software developer focused on building modern applications, scalable
            systems, and thoughtful digital experiences. Interested in the
            intersection of engineering, design, and emerging technologies.
          </p>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Experience
          </h2>

          <div className="mt-8 space-y-12">
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl">Independent Software Developer</h3>

                <span className="text-sm text-neutral-500">2024 — Present</span>
              </div>

              <p className="mt-4 leading-relaxed text-neutral-600">
                Designing and developing software products, platforms, and
                infrastructure. Building full-stack applications with a focus on
                architecture, user experience, and scalability.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Selected Projects
          </h2>

          <div className="mt-8 space-y-10">
            <div>
              <h3 className="text-xl">QuickDash</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                A modular business operating system designed to help teams
                manage workflows, customers, payments, and operations.
              </p>

              <p className="mt-3 text-sm text-neutral-500">
                Next.js · TypeScript · Supabase · Prisma
              </p>
            </div>

            <div>
              <h3 className="text-xl">NeoEngine</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                Distributed compute infrastructure exploring decentralized
                systems and peer-to-peer resource sharing.
              </p>

              <p className="mt-3 text-sm text-neutral-500">
                Solana · Rust · DePIN
              </p>
            </div>

            <div>
              <h3 className="text-xl">Maschina</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                An AI agent framework exploring autonomous software systems and
                collaborative intelligence.
              </p>

              <p className="mt-3 text-sm text-neutral-500">
                AI · Agents · Infrastructure
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Skills
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-lg">Development</h3>

              <p className="mt-3 text-neutral-600">
                TypeScript, JavaScript, React, Next.js, Node.js, Rust, SQL, APIs
              </p>
            </div>

            <div>
              <h3 className="text-lg">Systems</h3>

              <p className="mt-3 text-neutral-600">
                Distributed systems, infrastructure, databases, architecture,
                product design
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Currently
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Building software products, exploring systems design, and
            documenting the process through writing and experiments.
          </p>
        </section>
      </div>
    </TextPage>
  );
}

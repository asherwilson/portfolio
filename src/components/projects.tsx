import { getContent } from "@/lib/quickdash/content";

import ProjectCard from "./project-card";

export default async function Projects() {
  const content = await getContent();

  // Same slot /projects and /links read. This component used to carry its own
  // copy, and the two had already drifted: NeoEngine was "decentralized compute
  // powered by distributed systems" here and the exact inverse on /projects.
  const projects = content.get("projects.items");

  return (
    <section className="py-20 sm:py-24">
      <div>
        <p className="mb-10 text-sm uppercase tracking-[0.2em]">Projects</p>

        <div className="grid gap-12 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              number={project.number}
              title={project.title}
              description={project.description}
              stack={project.stack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

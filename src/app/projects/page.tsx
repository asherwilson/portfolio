import type { Metadata } from "next";
import ProjectEntry from "@/components/project-entry";
import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software projects, systems and experiments.",
};

export default async function ProjectsPage() {
  const content = await getContent();
  const projects = content.get("projects.items");

  return (
    <section className="mx-auto max-w-5xl py-20">
      <header>
        <p className="text-sm text-neutral-500">
          {content.get("projects.eyebrow")}
        </p>

        <h1 className="mt-6 whitespace-pre-line text-6xl leading-[0.95] tracking-tight">
          {content.get("projects.heading")}
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-neutral-600">
          {content.get("projects.intro")}
        </p>
      </header>

      <div className="mt-32 space-y-32">
        {projects.map((project) => (
          <ProjectEntry
            key={project.title}
            number={project.number}
            title={project.title}
            description={project.description}
            stack={project.stack}
            url={project.url}
          />
        ))}
      </div>
    </section>
  );
}

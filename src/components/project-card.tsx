import TechChip from "./tech-chip";

interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  stack: string[];
}

export default function ProjectCard({
  number,
  title,
  description,
  stack,
}: ProjectCardProps) {
  return (
    <article>
      <div className="aspect-[16/9] w-full bg-neutral-100" />

      <div className="mt-6 flex items-start justify-between gap-8">
        <div>
          <h3 className="text-2xl tracking-tight">{title}</h3>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {stack.map((item) => (
              <TechChip key={item}>{item}</TechChip>
            ))}
          </div>
        </div>

        <span className="text-sm text-neutral-500">{number}</span>
      </div>
    </article>
  );
}

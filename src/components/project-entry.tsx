interface ProjectEntryProps {
  number: string;
  title: string;
  description: string;
  stack: string[];
  url?: string;
}

export default function ProjectEntry({
  number,
  title,
  description,
  stack,
  url,
}: ProjectEntryProps) {
  return (
    <article>
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-neutral-500">{number}</span>

        <span className="text-sm text-neutral-500">Project</span>
      </div>

      <div className="mt-8">
        <h2 className="text-4xl leading-tight tracking-tight">{title}</h2>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
          {description}
        </p>
      </div>

      <div className="mt-10 aspect-[16/9] border border-neutral-200">
        <div className="flex h-full items-center justify-center">
          <span className="text-sm text-neutral-400">
            Project Image Placeholder
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {stack.map((item) => (
          <span
            key={item}
            className="border border-neutral-200 px-3 py-1 text-sm text-neutral-600"
          >
            {item}
          </span>
        ))}
      </div>

      {url && (
        <div className="mt-8">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-sm underline underline-offset-4"
          >
            View project →
          </a>
        </div>
      )}
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am and how I think about building things.",
};

export default async function AboutPage() {
  const content = await getContent();
  const sections = content.get("about.sections");

  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">
          {content.get("about.eyebrow")}
        </p>

        <h1 className="mt-6 whitespace-pre-line text-6xl leading-[0.95] tracking-tight">
          {content.get("about.heading")}
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          {content.get("about.intro")}
        </p>
      </header>

      <div className="mt-24 space-y-20">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-3xl tracking-tight">{section.heading}</h2>

            {section.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`${index === 0 ? "mt-6" : "mt-4"} leading-relaxed text-neutral-600`}
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section>
          <Link
            href="/contact"
            className="text-xl underline underline-offset-8"
          >
            Get in touch →
          </Link>
        </section>
      </div>
    </section>
  );
}

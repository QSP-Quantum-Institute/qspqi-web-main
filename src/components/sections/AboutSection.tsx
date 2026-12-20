import type { SectionProps } from "../../common/types/sections";

interface AboutSectionProps extends SectionProps {
  content: [string, string];
}

export function AboutSection({
  id = "about",
  className = "",
  content,
}: AboutSectionProps) {
  return (
    <section
      id={id}
      aria-label="El instituto"
      className={`border-t border-gold/20 bg-white ${className}`}
    >
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 md:py-24">
        {content.map((paragraph) => (
          <p
            key={paragraph}
            className="text-lg leading-relaxed text-dark/80"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

interface AboutSectionProps {
  content: [string, string];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section className="border-t border-gold/20 bg-dark">
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 md:py-20">
        <h2 className="display-font text-2xl text-paper md:text-3xl">
          El instituto
        </h2>
        {content.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-paper/85 md:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

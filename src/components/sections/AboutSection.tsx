interface AboutSectionProps {
  content: [string, string];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section className="border-t border-gold/20 bg-white">
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 md:py-24">
        <h2 className="visually-hidden">El instituto</h2>
        {content.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-dark/80">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

interface AboutSectionProps {
  content: [string, string];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section className="border-t border-gold/20">
      <div className="mx-auto max-w-[40rem] px-6 pb-16 pt-24 md:px-12 md:pb-20 md:pt-24">
        <h2 className="display-font mb-6 border-l-2 border-red pl-4 text-[1.75rem] leading-none text-ink md:text-[2.25rem]">
          El instituto
        </h2>
        <div className="space-y-6">
          {content.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-ink md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

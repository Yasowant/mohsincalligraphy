export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="font-script text-3xl text-gold sm:text-4xl">{eyebrow}</p>
      <h2
        className={`mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div className="ornament-line mx-auto mt-5 w-40" />
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-paper/70" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

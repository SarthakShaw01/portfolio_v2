import { Reveal } from "@/components/motion/MotionPrimitives";

export function PageHeader({
  eyebrow,
  title,
  description,
  badge,
}: {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <section className="border-b border-[#282D2B] bg-[#08090A] pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal y={14}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#C5F467] uppercase">
              {eyebrow}
            </span>
            {badge ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#282D2B] bg-[#101214] px-2.5 py-0.5 font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                {badge}
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-[#F4F5F3] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#969B99] sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal y={16}>
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C5F467] uppercase">
          {label}
        </p>
        <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F4F5F3] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

/** Shared section opener: numbered label, then the heading. */
export function SectionHeading({ index, eyebrow, title, intro }: Props) {
  return (
    <div className="reveal">
      <p className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">
        <span className="tabular-nums text-accent">{index}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sub" />
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-[22ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-balance">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-[60ch] text-[1.05rem] leading-relaxed text-sub">{intro}</p>}
    </div>
  );
}

/**
 * MVR Shop section head — brass eyebrow, serif display title, optional
 * right-hand action slot, closed by a hairline rule.
 */
export function SectionTitle({
  children,
  eyebrow,
  action,
  className = "",
}: {
  children: React.ReactNode;
  eyebrow?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-line pb-7 ${className}`}
    >
      <div className="flex flex-col gap-2.5">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="font-display text-ink text-[32px] md:text-[44px] leading-none">
          {children}
        </h2>
      </div>
      {action}
    </div>
  );
}

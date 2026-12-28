/**
 * Availability strip
 *
 * One line, directly under the hero: the two dates a recruiter is looking for.
 * Lives here rather than in the closing chapter so it is visible in the first
 * screen of content, without touching the hero composition.
 */
export function AvailabilityStrip() {
  return (
    <section
      aria-label="Availability"
      className="w-full"
      style={{ backgroundColor: 'var(--portfolio-bg-primary)' }}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-24">
        <div
          className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6"
          style={{ borderBottom: '1px solid var(--portfolio-border)' }}
        >
          <span
            className="font-mono uppercase"
            style={{
              fontSize: 'var(--font-size-overline, 0.6875rem)',
              letterSpacing: 'var(--letter-spacing-overline, 0.12em)',
              color: 'var(--portfolio-accent)',
            }}
          >
            Availability
          </span>
          <p
            style={{
              margin: 0,
              fontSize: '0.95rem',
              lineHeight: 1.5,
              color: 'var(--portfolio-fg-secondary)',
            }}
          >
            Graduating June 2027 &middot; Available full-time from July 2027
          </p>
        </div>
      </div>
    </section>
  );
}

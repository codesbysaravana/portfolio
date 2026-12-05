import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';

/**
 * Value strip: how I work, in one screen (was ~3,700px of full-height slogans).
 */
const POINTS = [
  { title: 'Architecture tied to the product', body: 'Pragmatic choices that scale with growth, not ahead of it.' },
  { title: 'The backend is an internal product', body: 'Predictable data contracts that frontend teams can actually use.' },
  { title: 'Subtract complexity', body: 'Every line is a liability. Simpler systems let a product change fast.' },
  { title: 'Own the user experience', body: 'If the database is slow, the user feels it. Jobs and models are built around that.' },
];

export function ChapterValue() {
  return (
    <Chapter id="value" bg="deep" label="How I work">
      <Container width="wide" className="mx-auto relative py-24 md:py-32">
        <ChapterOverline number={3} />
        <h2
          className="mb-12 md:mb-16 max-w-3xl"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 500, color: 'var(--portfolio-fg-primary)' }}
        >
          I build the systems <span style={{ color: 'var(--portfolio-accent)' }}>behind</span> the product.
        </h2>
        <div className="grid gap-px md:grid-cols-2 lg:grid-cols-4" style={{ background: 'var(--portfolio-border)' }}>
          {POINTS.map((p, i) => (
            <div key={p.title} className="p-6 md:p-8" style={{ background: 'var(--portfolio-bg-deep)' }}>
              <span className="block mb-6 font-mono text-[11px] tracking-[0.14em]" style={{ color: 'var(--portfolio-accent)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-3 text-lg font-medium" style={{ color: 'var(--portfolio-fg-primary)', letterSpacing: '-0.01em' }}>{p.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--portfolio-fg-secondary)' }}>{p.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

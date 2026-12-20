'use client';

import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';
import { Headline } from '@/components/content/headline';
import { AnimateOnScroll } from '@/components/motion/animate-on-scroll';
import { RuleLine } from '@/components/content/rule-line';

/**
 * Chapter 6 — The Evolution
 *
 * Three lines. Everything longer than this is on the rest of the page.
 */

const EVOLUTION: { year: string; line: string }[] = [
  {
    year: '2023',
    line: 'Started a B.Tech in AI and Data Science, and learned to code by taking things apart.',
  },
  {
    year: '2025',
    line: 'API Engineer at Dexwox, then first place among 60+ teams at an AI and Cloud hackathon.',
  },
  {
    year: '2026',
    line: 'Nokia internship, AWS Student Builder Group leader, and the three projects above.',
  },
];

export function ChapterEvolution() {
  return (
    <Chapter id="evolution" bg="elevated" label="The Evolution">
      <Container width="wide" className="py-24 md:py-32">
        <ChapterOverline number={6} />
        <Headline as="h2" size="headline" className="mb-10 md:mb-14">
          The Evolution
        </Headline>

        <div style={{ borderBottom: '1px solid var(--portfolio-border)' }}>
          {EVOLUTION.map((entry) => (
            <AnimateOnScroll key={entry.year} preset="fadeUp">
              <div
                className="relative grid gap-3 py-6 md:grid-cols-[120px_1fr] md:items-baseline md:gap-10 md:py-7"
              >
                <RuleLine />
                <span
                  className="font-mono"
                  style={{ fontSize: '0.8125rem', letterSpacing: '0.1em', color: 'var(--portfolio-accent)' }}
                >
                  {entry.year}
                </span>
                <p
                  style={{
                    fontSize: 'clamp(1.05rem, 1.6vw, 1.35rem)',
                    lineHeight: 1.5,
                    color: 'var(--portfolio-fg-secondary)',
                    margin: 0,
                    maxWidth: '70ch',
                  }}
                >
                  {entry.line}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

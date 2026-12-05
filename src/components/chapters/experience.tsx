'use client';

import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { Headline } from '@/components/content/headline';
import { AnimateOnScroll } from '@/components/motion/animate-on-scroll';

/**
 * Experience: a short vertical timeline, newest first.
 * Copy is pending the owner's approval.
 */

interface ExperienceEntry {
  org: string;
  role: string;
  place: string;
  period: string;
  current?: boolean;
  summary: string;
  tags: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    org: 'Nokia',
    role: 'Intern, Corteca',
    place: 'Chennai',
    period: 'Sep 2026 – Present',
    current: true,
    summary:
      'Alongside my B.Tech in AI & Data Science and my own backend projects, I contribute to backend automation supporting Corteca, with a focus on security compliance.',
    tags: ['Python', 'FastAPI', 'Spring Boot', 'n8n'],
  },
  {
    org: 'Dexwox Innovations',
    role: 'API Engineer',
    place: 'Chennai',
    period: 'Feb – Apr 2025',
    summary:
      'Built backend APIs with authentication and database access, and worked on the React front end that used them.',
    tags: ['Node.js', 'Express', 'Prisma', 'JWT', 'React'],
  },
];

export function ChapterExperience() {
  return (
    <Chapter id="experience" bg="primary" label="Experience">
      <Container width="wide" className="py-28 md:py-40">
        <AnimateOnScroll preset="fadeUp">
          <span
            className="inline-block mb-6 uppercase font-mono"
            style={{ fontSize: '0.6875rem', letterSpacing: '0.12em', color: 'var(--portfolio-fg-tertiary)' }}
          >
            Experience
          </span>
        </AnimateOnScroll>
        <Headline as="h2" size="headline" className="mb-14 md:mb-20">
          Where I have worked
        </Headline>

        <ol className="relative max-w-[860px]" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <span
            aria-hidden="true"
            className="absolute left-[5px] top-2 bottom-2 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--portfolio-accent) 0%, var(--portfolio-border-hover) 100%)' }}
          />
          {EXPERIENCE.map((e) => (
            <li key={e.org} className="relative pl-10 md:pl-14 pb-14 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 block w-[11px] h-[11px] rounded-full"
                style={{
                  backgroundColor: e.current ? 'var(--portfolio-accent)' : 'var(--portfolio-bg-primary)',
                  border: '1.5px solid var(--portfolio-accent)',
                  boxShadow: e.current ? '0 0 14px var(--portfolio-glow)' : 'none',
                }}
              />
              <AnimateOnScroll preset="fadeUp">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
                  <h3
                    style={{
                      fontFamily: 'var(--font-newsreader), Georgia, serif',
                      fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                      lineHeight: 1.1,
                      fontWeight: 400,
                      color: 'var(--portfolio-fg-primary)',
                      margin: 0,
                    }}
                  >
                    {e.org}
                  </h3>
                  {e.current && (
                    <span
                      className="font-mono uppercase px-2.5 py-1 rounded-full"
                      style={{ fontSize: '0.625rem', letterSpacing: '0.1em', border: '1px solid var(--portfolio-accent)', color: 'var(--portfolio-accent)' }}
                    >
                      Current
                    </span>
                  )}
                </div>
                <p
                  className="font-mono uppercase mb-4"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: 'var(--portfolio-fg-tertiary)', margin: '0 0 1rem' }}
                >
                  {e.role} · {e.place} · {e.period}
                </p>
                <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, color: 'var(--portfolio-fg-secondary)', maxWidth: '62ch', margin: 0 }}>
                  {e.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono px-3 py-1 rounded-full"
                      style={{ fontSize: '0.6875rem', letterSpacing: '0.04em', border: '1px solid var(--portfolio-border-hover)', color: 'var(--portfolio-fg-secondary)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </AnimateOnScroll>
            </li>
          ))}
        </ol>
      </Container>
    </Chapter>
  );
}

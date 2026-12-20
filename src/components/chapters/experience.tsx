'use client';

import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';
import { Headline } from '@/components/content/headline';
import { AnimateOnScroll } from '@/components/motion/animate-on-scroll';
import { RuleLine } from '@/components/content/rule-line';

/**
 * Chapter 2 — Experience
 *
 * A plain, always-visible list. Newest first, one row per role:
 * period on the left, scope on the right.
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
      'I build an internal testing-automation tool that runs on every Corteca cloud console build: security-compliance checks in FastAPI and Spring Boot, with n8n triggers per build that email the testers. I test 234 automation suites and endpoints around SAML and Keycloak.',
    tags: ['Python', 'FastAPI', 'Spring Boot', 'n8n'],
  },
  {
    org: 'Dexwox Innovations',
    role: 'API Engineer',
    place: 'Chennai',
    period: 'Feb – Apr 2025',
    summary:
      'Built backend APIs in Node.js, Express and Prisma with JWT authentication and the database access underneath, and the React front end that used them.',
    tags: ['Node.js', 'Express', 'Prisma', 'JWT', 'React'],
  },
  {
    org: 'AWS Student Builder Group',
    role: 'Leader (Cloud Captain)',
    place: "St Joseph's Institute of Technology",
    period: 'May 2026 – Present',
    current: true,
    summary:
      'I lead a student community of 100+ members and run sessions on AWS and backend engineering.',
    tags: ['AWS', 'Community', 'Talks'],
  },
  {
    org: 'AI & Cloud Hackathon',
    role: '1st place',
    place: '60+ teams',
    period: '2025',
    summary: 'Won first place among more than 60 teams with a cloud-native AI project.',
    tags: ['AWS', 'AI'],
  },
];

function Row({ entry }: { entry: ExperienceEntry }) {
  return (
    <AnimateOnScroll preset="fadeUp">
      <div
        className="relative grid gap-5 py-10 md:grid-cols-[210px_1fr] md:gap-14 md:py-12"
      >
        <RuleLine />
        <div className="flex items-start gap-3 md:flex-col md:gap-3">
          <span
            className="font-mono uppercase"
            style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', color: 'var(--portfolio-fg-tertiary)' }}
          >
            {entry.period}
          </span>
          {entry.current && (
            <span
              className="font-mono uppercase px-2.5 py-1 rounded-full"
              style={{
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                border: '1px solid var(--portfolio-accent)',
                color: 'var(--portfolio-accent)',
              }}
            >
              Current
            </span>
          )}
        </div>

        <div>
          <h3
            style={{
              fontFamily: 'var(--font-newsreader), Georgia, serif',
              fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
              lineHeight: 1.15,
              fontWeight: 400,
              color: 'var(--portfolio-fg-primary)',
              margin: 0,
            }}
          >
            {entry.org}
          </h3>
          <p
            className="font-mono uppercase"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.07em',
              color: 'var(--portfolio-accent)',
              margin: '0.55rem 0 0.9rem',
            }}
          >
            {entry.role} · {entry.place}
          </p>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '64ch', color: 'var(--portfolio-fg-secondary)', margin: 0 }}>
            {entry.summary}
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {entry.tags.map((t) => (
              <span
                key={t}
                className="font-mono px-3 py-1 rounded-full"
                style={{
                  fontSize: '0.6875rem',
                  letterSpacing: '0.04em',
                  border: '1px solid var(--portfolio-border-hover)',
                  color: 'var(--portfolio-fg-secondary)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimateOnScroll>
  );
}

export function ChapterExperience() {
  return (
    <Chapter id="experience" bg="primary" label="Experience">
      <Container width="wide" className="py-28 md:py-40">
        <ChapterOverline number={2} />
        <Headline as="h2" size="headline" className="mb-12 md:mb-16">
          Where I have worked
        </Headline>

        <div style={{ borderBottom: '1px solid var(--portfolio-border)' }}>
          {EXPERIENCE.map((entry) => (
            <Row key={entry.org} entry={entry} />
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { Headline } from '@/components/content/headline';
import DepthCarousel from '@/components/content/depth-carousel';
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

function Card({ e }: { e: ExperienceEntry }) {
  return (
    <div
      className="flex h-full w-full flex-col justify-between p-7 md:p-9"
      style={{ border: '1px solid var(--portfolio-border-hover)', borderRadius: 'inherit', background: 'var(--portfolio-bg-elevated)' }}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="font-mono uppercase" style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', color: 'var(--portfolio-fg-tertiary)' }}>
            {e.period}
          </span>
          {e.current && (
            <span
              className="font-mono uppercase px-2.5 py-1 rounded-full"
              style={{ fontSize: '0.625rem', letterSpacing: '0.1em', border: '1px solid var(--portfolio-accent)', color: 'var(--portfolio-accent)' }}
            >
              Current
            </span>
          )}
        </div>
        <h3
          style={{
            fontFamily: 'var(--font-newsreader), Georgia, serif',
            fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)',
            lineHeight: 1.1,
            fontWeight: 400,
            color: 'var(--portfolio-fg-primary)',
            margin: 0,
          }}
        >
          {e.org}
        </h3>
        <p className="font-mono uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.07em', color: 'var(--portfolio-accent)', margin: '0.6rem 0 1.1rem' }}>
          {e.role} · {e.place}
        </p>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '52ch', color: 'var(--portfolio-fg-secondary)', margin: 0 }}>{e.summary}</p>
      </div>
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
    </div>
  );
}

export function ChapterExperience() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 768);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const items = EXPERIENCE.map((e) => ({ alt: `${e.org}, ${e.role}`, content: <Card e={e} /> }));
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
        <Headline as="h2" size="headline" className="mb-10 md:mb-14">
          Where I have worked
        </Headline>
        <div style={{ height: 'clamp(460px, 58vh, 540px)' }}>
          <DepthCarousel
            key={narrow ? "n" : "w"}
            items={items}
            cardWidth={narrow ? 300 : 700}
            cardHeight={narrow ? 460 : 400}
            radius={20}
            tint="#7d786b"
            visibleCards={3}
            depth={200}
            spread={narrow ? 12 : 150}
            tilt={14}
            autoplay={false}
          />
        </div>
        <p className="mt-6 text-center font-mono uppercase" style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', color: 'var(--portfolio-fg-tertiary)' }}>
          Drag, use the arrows, or press the left and right keys
        </p>
      </Container>
    </Chapter>
  );
}

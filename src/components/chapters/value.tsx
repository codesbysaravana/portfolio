'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';
import { TrueFocus } from '@/components/motion/true-focus';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 4 — Value
 *
 * One statement, and the numbers that back it. Nothing here that
 * cannot be checked against a project or a job.
 */

const STATEMENT = ['I build backends that', 'run in production.'];
const KEYWORDS = 'MEASURED SHIPPED RUNNING';
const SUPPORTING =
  '814 students practise on the CodePro judge engine I built, across 41,350 judge runs. theharness accepted 300 concurrent agent runs with none rejected. At Nokia, 234 automation suites run against every Corteca build. Each line above is one of those numbers.';

export function ChapterValue() {
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!blockRef.current) return;

    const ctx = gsap.context(() => {
      const lines = blockRef.current!.querySelectorAll('.value-line');
      const focus = blockRef.current!.querySelector('.value-focus');
      const support = blockRef.current!.querySelector('.value-support');

      gsap.set(lines, { opacity: 0, y: 40 });
      gsap.set(focus, { opacity: 0, y: 20 });
      gsap.set(support, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: blockRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(lines, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      tl.to(focus, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');
      tl.to(support, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
    }, blockRef);

    return () => ctx.revert();
  }, []);

  return (
    <Chapter id="value" bg="deep" label="Value Proposition">
      <Container width="narrow" className="py-24 md:py-32 mx-auto relative">
        <ChapterOverline number={4} />

        <div ref={blockRef} className="flex flex-col items-center text-center">
          <div className="mb-10 md:mb-14">
            {STATEMENT.map((line, i) => (
              <div
                key={i}
                className="value-line"
                style={{
                  fontSize: 'clamp(1.75rem, 5vw, 4.5rem)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  fontWeight: 500,
                  color: 'var(--portfolio-fg-primary)',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          <div
            className="value-focus mb-10 md:mb-12"
            style={{
              fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              fontFamily: 'var(--font-geist-mono), monospace',
            }}
          >
            <TrueFocus
              sentence={KEYWORDS}
              blurAmount={3}
              borderColor="#C8A86B"
              glowColor="rgba(200,168,107,0.25)"
              animationDuration={1.5}
              pauseBetweenAnimations={1.5}
            />
          </div>

          <p
            className="value-support max-w-2xl"
            style={{
              fontSize: 'var(--font-size-body-lg, 1.125rem)',
              lineHeight: 'var(--line-height-body, 1.6)',
              color: 'var(--portfolio-fg-secondary)',
              letterSpacing: '-0.01em',
            }}
          >
            {SUPPORTING}
          </p>
        </div>
      </Container>
    </Chapter>
  );
}

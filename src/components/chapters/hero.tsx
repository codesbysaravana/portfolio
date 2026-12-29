'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { Chapter } from '@/components/layout/chapter';
import { ScrollIndicator } from '@/components/motion/scroll-indicator';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * Chapter 1 — Hero: Editorial Z-Index Layered Composition
 *
 * Three-layer depth illusion:
 *   z-1  "Saravana"  — behind the portrait
 *   z-2  Portrait    — middle layer, centered, tall
 *   z-3  "Priyan C"  — in front of the portrait
 *
 * The person appears to stand between the two lines of their own name,
 * creating a magazine-cover / cinematic poster composition.
 */

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Writing', href: '#writing' },
  { label: 'About', href: '#identity' },
  { label: 'Principles', href: '#principles' },
  { label: 'Contact', href: '#contact' },
] as const;

export function ChapterHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const firstNameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const lastNameRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLAnchorElement>(null);
  const githubRef = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // ── Initial hidden state ──
      gsap.set(atmosphereRef.current, { opacity: 0 });
      gsap.set([subtitleRef.current, navRef.current], { opacity: 0, y: 10 });
      gsap.set(firstNameRef.current, { opacity: 0, x: -40 });
      gsap.set(portraitRef.current, { opacity: 0, scale: 1.05 });
      gsap.set(lastNameRef.current, { opacity: 0, x: 40 });
      gsap.set([resumeRef.current, githubRef.current], { opacity: 0, y: 10 });

      // ── ENTRANCE TIMELINE ──
      const tl = gsap.timeline({ delay: 0.2 });

      // 1. Atmosphere glow fades in
      tl.to(atmosphereRef.current, {
        opacity: 1, duration: 2, ease: 'power2.out',
      }, 0);

      // 2. Subtitle + Nav
      tl.to([subtitleRef.current, navRef.current], {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
      }, 0.3);

      // 3. "Saravana" slides in from left
      tl.to(firstNameRef.current, {
        opacity: 1, x: 0, duration: 1.2, ease: 'power4.out',
      }, 0.5);

      // 4. Portrait fades in with scale
      tl.to(portraitRef.current, {
        opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out',
      }, 0.7);

      // 5. "Priyan C" slides in from right
      tl.to(lastNameRef.current, {
        opacity: 1, x: 0, duration: 1.2, ease: 'power4.out',
      }, 0.9);

      // 6. Resume button fades in
      tl.to([resumeRef.current, githubRef.current], {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      }, 1.1);

      // ── SCROLL-LINKED PARALLAX ──
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // "Saravana" at 1.3× scroll speed
      if (firstNameRef.current) {
        scrollTl.to(firstNameRef.current, {
          y: '-35%', opacity: 0, ease: 'none',
        }, 0);
      }

      // Portrait at 1×
      if (portraitRef.current) {
        scrollTl.to(portraitRef.current, {
          y: '-10%', opacity: 0, ease: 'none',
        }, 0);
      }

      // "Priyan C" at 0.7×
      if (lastNameRef.current) {
        scrollTl.to(lastNameRef.current, {
          y: '5%', opacity: 0, ease: 'none',
        }, 0);
      }

      // Subtitle + Nav fade
      scrollTl.to([subtitleRef.current, navRef.current, resumeRef.current, githubRef.current], {
        opacity: 0, ease: 'none',
      }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <Chapter id="hero" bg="deep" theme="original" flush label="Hero">
      <div
        ref={sectionRef}
        style={{
          position: 'relative',
          minHeight: '100dvh',
          overflow: 'hidden',
          background: '#0D0D0F',
        }}
      >
        {/* ━━ Layer 0: Atmosphere ━━ */}
        <div
          ref={atmosphereRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: 'radial-gradient(ellipse at 50% 42%, rgba(201,162,75,0.13) 0%, rgba(201,162,75,0.05) 40%, transparent 72%)',
          }}
        />

        {/* ━━ Subtitle — top left ━━ */}
        <div
          ref={subtitleRef}
          className="hv-eyebrow"
          style={{
            position: 'absolute',
            top: 48,
            left: 48,
            zIndex: 10,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '1.15rem',
            letterSpacing: '0.45em',
            textTransform: 'uppercase',
            color: '#f5f5f5',
            lineHeight: 1,
          }}
        >
          Backend AI Engineer
        </div>

        {/* ━━ Nav — top right ━━ */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="hv-nav absolute top-28 left-6 right-6 z-10 flex flex-wrap gap-x-6 gap-y-3 md:top-24 md:left-auto md:right-12 xl:top-12"
          style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: '0.875rem',
            letterSpacing: '0.08em',
            color: '#aaa',
          }}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#aaa')}
            >
              {label}
            </a>
          ))}
        </nav>
        {/* ━━ Layer 1: "Saravana" — BEHIND portrait (z-1) ━━ */}
        <div
          ref={firstNameRef}
          className="hv-first"
          style={{
            position: 'absolute',
            zIndex: 1,
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingBottom: '45.5vh', // Pushes text above center
          }}
        >
          <h1
            aria-label="Saravana Priyan C"
            className="hv-name"
            style={{
              fontFamily: 'var(--font-newsreader), Georgia, serif',
              fontSize: 'min(24vw, 450px, calc((100vw - 24px) / 3.85))',
              fontWeight: 400,
              lineHeight: 0.8,
              letterSpacing: 'normal',
              color: '#FFFFFF',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Saravana
          </h1>
        </div>

        {/* ━━ Layer 2: Portrait — MIDDLE (z-2) ━━ */}
        <div
          ref={portraitRef}
          className="hv-portrait"
          style={{
            position: 'absolute',
            zIndex: 2,
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            className="hv-portrait-frame"
            style={{
              position: 'relative',
              height: '100vh',
              width: '40vw',
              minWidth: '400px',
              maxWidth: '800px',
            }}
          >
            <Image
              src="/saravanahero.png"
              alt="Saravana Priyan"
              fill
              priority
              className="hv-portrait-desk object-cover object-top"
              sizes="(max-width: 1023px) 1px, 40vw"
              quality={90}
              style={{
                filter: 'brightness(0.82)',
              }}
            />
            {/* below 1024 the portrait fills the screen, so it gets its own cut of
                the same photo: the same crop, resampled once for a phone screen
                instead of being stretched up by the browser */}
            <Image
              src="/saravanahero-phone.webp"
              alt="Saravana Priyan"
              fill
              priority
              className="hv-portrait-phone object-cover object-top"
              sizes="(max-width: 1023px) 180vw, 1px"
              quality={90}
              style={{
                filter: 'brightness(0.82)',
              }}
            />
          </div>
        </div>

        {/* ━━ Layer 3: "Priyan C" — IN FRONT of portrait (z-3) ━━ */}
        <div
          ref={lastNameRef}
          className="hv-last"
          style={{
            position: 'absolute',
            zIndex: 3,
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: '50vh', // Pushes text below center
            pointerEvents: 'none',
          }}
        >
          <span
            aria-hidden="true"
            className="hv-name"
            style={{
              fontFamily: 'var(--font-newsreader), Georgia, serif',
              fontSize: 'min(24vw, 450px, calc((100vw - 24px) / 3.85))',
              fontWeight: 400,
              lineHeight: 0.8,
              letterSpacing: 'normal',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              display: 'block',
            }}
          >
            Priyan C
          </span>
        </div>

        {/* ━━ Bottom Bar: Scroll Indicator + Resume ━━ */}
        <div
          className="hv-bottom"
          style={{
            position: 'absolute',
            bottom: 32,
            left: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '2rem',
          }}
        >
          <ScrollIndicator />
          <a
            ref={resumeRef}
            href="/resume.pdf"
            download
            className="hv-cta hv-cta-resume"
            style={{
              position: 'absolute',
              right: 48,
              bottom: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1.25rem',
              fontFamily: 'var(--font-geist-mono), monospace',
              fontSize: '0.6875rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#aaa',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'color 0.2s, border-color 0.2s',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#aaa';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
          <a
            ref={githubRef}
            href="https://github.com/codesbysaravana"
            target="_blank"
            rel="noopener noreferrer"
            className="hv-cta hv-cta-github"
            style={{
              position: 'absolute',
              left: 48,
              bottom: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1.25rem',
              fontFamily: 'var(--font-geist-mono), monospace',
              fontSize: '0.6875rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#aaa',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '6px',
              textDecoration: 'none',
              transition: 'color 0.2s, border-color 0.2s',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#aaa';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </Chapter>
  );
}

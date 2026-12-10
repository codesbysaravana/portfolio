/**
 * Project Content — Single Source of Truth
 *
 * All project data lives here. To add or edit projects,
 * modify this file. The Projects showcase component
 * consumes this data directly — no hardcoded content.
 *
 * Architecture: Each project is a typed object with all
 * content fields. The component renders them in order.
 */

export interface ProjectContent {
  /** URL-safe identifier */
  slug: string;
  /** Display name — rendered as massive editorial typography */
  title: string;
  /** Category label (e.g., "Web Application", "Design System") */
  category: string;
  /** Year of creation/release */
  year: string;
  /** One-line tagline — shown prominently below the image */
  tagline: string;
  /** Full description — sourced from markdown content */
  description: string;
  /** Technologies used — rendered as pills */
  techStack: string[];
  /** Widescreen (16:9) product screenshot path */
  image: string;
  /** Live demo URL */
  link?: string;
  /** Short note shown near the project link */
  linkNote?: string;
  /** Optional case study URL */
  caseStudyLink?: string;
  /** Looping preview video path (mp4). Falls back to image if not provided. */
  video?: string;
  /** Embed URL (YouTube /embed/…) shown in the Explore pop-up instead of the static preview. */
  videoEmbed?: string;
  /** Public watch URL for the video, rendered as a "Watch demo" button. */
  videoLink?: string;
  /** GitHub repository URL */
  github?: string;
  /** Dedicated Grafana dashboard link */
  grafanaLink?: string;
  /** Architecture documentation or diagram URL */
  architectureLink?: string;
  /** If true, lightbox displays the static image screenshot instead of embedding the live URL in an iframe */
  disableIframe?: boolean;
}

export const PROJECTS: ProjectContent[] = [
  {
    slug: 'microps',
    title: 'MicrOps',
    category: 'DevOps & Cloud Platform',
    year: '2026',
    tagline: 'Automated container deployment platform on AWS ECS Fargate.',
    description:
      'A deployment platform that automates container builds and deployments to AWS ECS Fargate from a Git repository. Connect a repository and the system runs asynchronous Docker builds using BullMQ workers, streams real-time deployment logs over Server-Sent Events, provisions ECS services, and assists with build failure diagnostics.',
    techStack: [
      'TypeScript',
      'React',
      'Node.js',
      'PostgreSQL',
      'Redis & BullMQ',
      'AWS ECS Fargate',
      'Docker',
      'GitHub Actions',
    ],
    image: '/projects/microps.png',
    link: '/go/microps',
    linkNote: 'Opens microps.in. If the main host is asleep, opens the always-on landing page and product tour (sign-in needs the main host).',
    disableIframe: true,
    github: 'https://github.com/codesbysaravana/microps',
  },
  {
    slug: 'codepro',
    title: 'CodePro',
    category: 'Code Execution Engine',
    year: '2026',
    tagline: "Production code-execution engine powering placement practice at St Joseph's, Chennai.",
    description:
      "I built CodePro's code-execution engine, deployed at St Joseph's, Chennai. It runs in production from my repo's main branch. As of 19 October 2026, the live dashboard shows 41,350 all-time judge runs, 16,220 all-time submissions and 814 registered students.",
    techStack: ['Judge0', 'BullMQ', 'Redis', 'Node.js'],
    image: '/projects/codepro.png',
    disableIframe: true,
    link: 'https://codepro-green.vercel.app/',
    grafanaLink: 'https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8',
    github: 'https://github.com/codesbysaravana/codepro',
  },
  {
    slug: 'nephele',
    title: 'Nephele',
    category: 'Voice AI Companion',
    year: '2026',
    tagline: 'A voice companion for placement prep that you can interrupt mid-answer.',
    description:
      'A real-time voice companion for campus placement prep, used weekly by 30+ students on the Cloud PeP programme and co-led with Joshua. Speech-to-text (AssemblyAI), GPT-4o-mini and text-to-speech (Deepgram Aura) all stream over one WebSocket, so the reply starts talking before the full answer exists. I fixed a TTS cancellation race where cancel checks never ran while the audio stream awaited the network (asyncio).',
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'AssemblyAI (STT)',
      'GPT-4o-mini',
      'Deepgram Aura (TTS)',
      'React 19',
      'Vite',
      'AWS Lightsail',
      'Vercel',
    ],
    image: '/projects/nephele-app.png',
    link: 'https://nephele-production.vercel.app/',
    disableIframe: true,
    github: 'https://github.com/codesbysaravana/nephele_production',
    videoEmbed: 'https://www.youtube.com/embed/rm_tdCiRECc',
    videoLink: 'https://www.youtube.com/watch?v=rm_tdCiRECc',
  },
];

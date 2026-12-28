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
  /** Headline numbers shown on the card, before anything is opened */
  metrics: { value: string; label: string }[];
  /** Optional note printed under the metrics row - used to date the figures */
  metricsNote?: string;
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
  /** Host shown in the card's browser chrome — the real place the card opens */
  host: string;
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
    slug: 'harness',
    title: 'theharness',
    category: 'Coding Agent Harness',
    year: '2026',
    tagline: 'A coding-agent harness in Java: one model loop, real tools, and a container per run.',
    description:
      '300 concurrent agent runs at once, each a real agent loop, nothing rejected. I built the loop underneath coding agents: a prompt goes in, the model asks for a tool, the tool runs in a sandboxed container, and the result goes back until the model answers. Every step is written down as it happens, so a run can be read back call by call. It now runs on Kubernetes, with Postgres, Redis and S3 behind it. On EKS with three harness replicas, all 300 were accepted and completed, none rejected and none failed, at p50 24.7 seconds, p95 45.4 seconds and p99 59.8 seconds; each run was a real gpt-4o-mini loop with a sandboxed tool call, and sandbox pod readiness, 21.3 seconds at p50 against a 1.6 second warm floor, was the binding constraint rather than the model provider.',
    metrics: [
      { value: '300', label: 'concurrent agent runs' },
      { value: '0', label: 'runs rejected' },
      { value: '24.7s', label: 'p50 run time' },
    ],
    techStack: [
      'Java 21',
      'Netty',
      'OpenAI Responses API',
      'Docker',
      'Kubernetes',
      'PostgreSQL',
      'Redis',
      'S3',
    ],
    image: '/projects/theharness.png',
    host: 'theharness-rust.vercel.app',
    link: 'https://theharness-rust.vercel.app/',
    disableIframe: true,
    github: 'https://github.com/codesbysaravana/theharness',
  },
  {
    slug: 'microps',
    title: 'MicrOps',
    category: 'DevOps & Cloud Platform',
    year: '2026',
    tagline: 'Automated container deployment platform on AWS ECS Fargate.',
    description:
      'A deployment platform that automates container builds and deployments to AWS ECS Fargate from a Git repository. Connect a repository and the system runs asynchronous Docker builds using BullMQ workers, streams real-time deployment logs over Server-Sent Events, provisions ECS services, and assists with build failure diagnostics.',
    metrics: [
      { value: '275k', label: 'requests in the load test' },
      { value: '0', label: '5xx under load' },
      { value: '1,500', label: 'concurrent connections' },
    ],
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
    host: 'microps-development.vercel.app',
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
    metrics: [
      { value: '41,350', label: 'judge runs' },
      { value: '16,220', label: 'submissions' },
      { value: '814', label: 'students' },
    ],
    metricsNote: 'counts as of 19 Oct 2026',
    techStack: ['Judge0', 'BullMQ', 'Redis', 'Node.js'],
    image: '/projects/codepro.png',
    host: 'codepro-green.vercel.app',
    disableIframe: true,
    link: 'https://codepro-green.vercel.app/',
    grafanaLink: 'https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8',
    github: 'https://github.com/codesbysaravana/codepro',
  },
];

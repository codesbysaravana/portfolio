'use client';

import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';
import { Headline } from '@/components/content/headline';
import { AnimateOnScroll } from '@/components/motion/animate-on-scroll';
import dynamic from 'next/dynamic';

// Folder reads the DOM (canvas) for colour parsing, so SSR and the first client
// render disagree on the inline styles and the mismatch never reconciles.
// Render it client-only.
const Folder = dynamic(() => import('@/components/content/folder'), {
  ssr: false,
  loading: () => <div style={{ height: 260, width: 220 }} aria-hidden="true" />,
});

interface ExperimentItem {
  label: string;
  title: string;
  result: string;
  link?: string;
}

const EXPERIMENTS: ExperimentItem[] = [
  {
    label: 'BullMQ on EC2',
    title: 'SIGKILL a worker mid-job',
    result:
      'Killed a worker with 5 jobs in flight. Default retries repeated the side effect; one atomic effect-and-dedupe step fixed it.',
    link: 'https://builder.aws.com/content/3KoTxIUs6CcvEhy98Mt9rYiSnCa/before-trusting-at-least-once-delivery-sigkilling-bullmq-workers-on-amazon-ec2',
  },
  {
    label: 'Java sockets',
    title: 'Nagle on vs off',
    result:
      'Averages read 2.0 ms vs 0.69 ms, but one 26 ms first run drove the gap. Without it, about 0.9 vs 0.7 ms. Find out why before trusting the number.',
  },
  {
    label: 'LLM context growth',
    title: 'What a longer chat costs',
    result:
      'Prompt tokens went 70, 109, 212 as stored messages went 4, 6, 8; a fresh chat cost 24. Each turn resends the history, so cost grows quadratically.',
  },
];

function ExperimentFolder({ item, index }: { item: ExperimentItem; index: number }) {
  return (
    <AnimateOnScroll preset="fadeUp" delay={index * 0.15}>
      <div className="flex flex-col items-center gap-6">
        <Folder
          label={item.label}
          color="#C8A86B"
          theme="dark"
          size={0.85}
          draggable={false}
          items={[
            { title: item.title },
            { title: 'Measured', description: item.result },
            ...(item.link
              ? [{
                  content: (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full w-full items-center justify-center p-3 text-center font-mono text-[10px] uppercase tracking-widest underline underline-offset-4"
                      style={{ color: '#15130F' }}
                    >
                      Read the write-up
                    </a>
                  ),
                }]
              : []),
          ]}
        />
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[var(--portfolio-accent)]" />
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--portfolio-accent)] font-medium">
            {item.label}
          </span>
        </div>
      </div>
    </AnimateOnScroll>
  );
}

/**
 * Experiments: each test lives in a folder you open; the papers inside hold the result.
 */
export function ChapterExperiments() {
  return (
    <Chapter id="experiments" bg="primary" label="Experiments">
      <Container width="wide" className="flex min-h-[85vh] flex-col py-24 md:py-32">
        <ChapterOverline number={9} />
        <div className="mb-12 md:mb-16 max-w-2xl">
          <Headline as="h2" size="headline" className="mb-6">
            Experiments
          </Headline>
          <p className="text-lg md:text-xl text-[var(--portfolio-fg-secondary)] leading-relaxed">
            Small tests I ran and measured before trusting a claim.
          </p>
        </div>
        <div className="flex flex-1 items-center">
          <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-12 justify-items-center items-start">
            {EXPERIMENTS.map((item, i) => (
              <ExperimentFolder key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </Chapter>
  );
}

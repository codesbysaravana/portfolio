'use client';

import { Chapter } from '@/components/layout/chapter';
import { Container } from '@/components/layout/container';
import { ChapterOverline } from '@/components/content/chapter-overline';
import { Headline } from '@/components/content/headline';
import { AnimateOnScroll } from '@/components/motion/animate-on-scroll';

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
      'Killed a BullMQ worker with 5 jobs in flight. Default retries repeated the side effect. Making the effect and the dedupe check one atomic step fixed it.',
    link: 'https://builder.aws.com/content/3KoTxIUs6CcvEhy98Mt9rYiSnCa/before-trusting-at-least-once-delivery-sigkilling-bullmq-workers-on-amazon-ec2',
  },
  {
    label: 'Java sockets',
    title: 'Nagle on vs off',
    result:
      'Averages read 2.0 ms vs 0.69 ms, but one 26 ms first run drove the gap. Without it, about 0.9 vs 0.7 ms. The lesson was to find out why before trusting the number.',
  },
  {
    label: 'LLM context growth',
    title: 'What a longer chat costs',
    result:
      'Prompt tokens went 70, 109, 212 as stored messages went 4, 6, 8, while a fresh chat cost 24. Each turn resends the history, so total cost grows quadratically.',
  },
];

function ExperimentCard({ item, index }: { item: ExperimentItem; index: number }) {
  return (
    <AnimateOnScroll preset="fadeUp" delay={index * 0.15}>
      <div className="group relative flex flex-col justify-between h-full overflow-hidden rounded-[2rem] bg-[var(--portfolio-bg-surface)] border border-[var(--portfolio-border)] p-8 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-2xl hover:border-[var(--portfolio-border-hover)]">
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--portfolio-accent)]" />
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--portfolio-accent)] font-medium">
              {item.label}
            </span>
          </div>

          <h3 className="text-xl font-semibold text-[var(--portfolio-fg-primary)] tracking-tight leading-snug mb-6">
            {item.title}
          </h3>

          <div className="my-auto py-4 px-5 rounded-xl bg-[oklch(1_0_0_/_3%)] border border-[var(--portfolio-border)]">
            <span className="block font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[var(--portfolio-fg-tertiary)] mb-2">
              Measured
            </span>
            <p className="text-sm text-[var(--portfolio-fg-secondary)] leading-relaxed">
              {item.result}
            </p>
          </div>

          {item.link && (
            <div className="pt-6 mt-6 border-t border-[var(--portfolio-border)]">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono uppercase text-xs tracking-wider text-[var(--portfolio-fg-primary)] transition-colors hover:text-[var(--portfolio-accent)]"
              >
                Read the write-up
              </a>
            </div>
          )}
        </div>
      </div>
    </AnimateOnScroll>
  );
}

/**
 * Experiments strip: short measured results, same card style as Writing.
 */
export function ChapterExperiments() {
  return (
    <Chapter id="experiments" theme="ivory" bg="primary" label="Experiments">
      <Container width="wide" className="py-24 md:py-32">
        <ChapterOverline number={9} />
        <div className="mb-12 md:mb-16 max-w-2xl">
          <Headline as="h2" size="headline" className="mb-6">
            Experiments
          </Headline>
          <p className="text-lg md:text-xl text-[var(--portfolio-fg-secondary)] leading-relaxed">
            Small tests I ran and measured before trusting a claim.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EXPERIMENTS.map((item, i) => (
            <ExperimentCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

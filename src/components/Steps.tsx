'use client';

import { BRAND } from '@/lib/data';
import { useDemo } from './DemoProvider';

/** Horizontal setup progress. @param current 1-based number of the step in progress */
export function Steps({ current }: { current: number }) {
  const { state } = useDemo();
  const store = state.shopify ? 'Shopify connected' : state.sample ? 'Sample products (preview)' : 'Needs a Shopify store';
  const steps = [
    ['Instagram connected', BRAND.name],
    ['Add your products', store],
    ['Pick a post or reel', 'Choose the post to reply on'],
    ['Choose products', 'Check the message, then turn on'],
  ];
  return (
    <ol className="steps">
      {steps.map(([title, detail], index) => {
        const status = index + 1 < current ? 'done' : index + 1 === current ? 'now' : '';
        return (
          <li key={title} className={status} aria-current={status === 'now' ? 'step' : undefined}>
            <b>{status === 'done' ? '✓' : index + 1}</b>
            <span><strong>{title}</strong><small>{detail}</small></span>
          </li>
        );
      })}
    </ol>
  );
}

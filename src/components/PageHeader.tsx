'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  title: string;
  subtitle: string;
  hint: string;
  children: ReactNode;
}

/**
 * Title on the left, the screen's main buttons at the top right, visible without scrolling.
 * Focus moves to the title on each new screen for keyboard and screen reader users.
 */
export function PageHeader({ title, subtitle, hint, children }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <div className="head">
      <div>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="actions">
        <div className="row">{children}</div>
        <span className="hint" aria-live="polite">{hint}</span>
      </div>
    </div>
  );
}

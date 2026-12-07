'use client';

import type { ReactNode } from 'react';
import { useDemo } from './DemoProvider';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

/** Spur's app frame around every screen of the feature. */
export function AppShell({ children }: { children: ReactNode }) {
  const { dispatch, go } = useDemo();
  const restart = () => {
    go('/');
    dispatch({ type: 'reset' });
  };
  return (
    <div className="app">
      <Sidebar />
      <div>
        <Topbar />
        <main>
          <section className="page">{children}</section>
          <footer className="foot">
            <span>Concept redesign for a design assignment · not an official Spur page · sample data, nothing is sent.</span>
            <button type="button" onClick={restart}>Restart demo</button>
          </footer>
        </main>
      </div>
    </div>
  );
}

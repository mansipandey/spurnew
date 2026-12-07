'use client';

import { useRouter } from 'next/navigation';
import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { initialState, reducer, type Action } from '@/lib/state';
import type { DemoState } from '@/lib/types';

const DemoContext = createContext<{ state: DemoState; dispatch: Dispatch<Action> } | null>(null);

/**
 * Holds the demo state in memory so it survives page-to-page navigation.
 * A full reload starts the demo again.
 */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <DemoContext.Provider value={{ state, dispatch }}>{children}</DemoContext.Provider>;
}

/**
 * @returns demo state, dispatch, and `go` for navigating between screens
 * @throws if used outside DemoProvider
 */
export function useDemo() {
  const context = useContext(DemoContext);
  const router = useRouter();
  if (!context) throw new Error('useDemo must be used inside DemoProvider');
  const go = (path: string) => {
    context.dispatch({ type: 'leave' });
    router.push(path);
  };
  return { ...context, go, ready: context.state.shopify || context.state.sample };
}

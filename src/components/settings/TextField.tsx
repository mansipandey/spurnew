'use client';

import type { ReplyConfig } from '@/lib/types';
import { useDemo } from '../DemoProvider';

type Key = 'title' | 'subtitle' | 'button' | 'code' | 'publicLimit' | 'reminderHours';

interface Props {
  field: Key;
  label: string;
  type?: 'text' | 'number';
  maxLength?: number;
}

/** Labelled input bound to one text setting. */
export function TextField({ field, label, type = 'text', maxLength = 80 }: Props) {
  const { state, dispatch } = useDemo();
  const patch = (value: string): Partial<ReplyConfig> => ({ [field]: value });
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={state.config[field]} min={type === 'number' ? 1 : undefined}
        maxLength={type === 'text' ? maxLength : undefined}
        onChange={(e) => dispatch({ type: 'configure', patch: patch(e.target.value) })} />
    </label>
  );
}

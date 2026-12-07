'use client';

import { useDemo } from '../DemoProvider';
import { Option } from './Option';
import { TextField } from './TextField';

/** What the DM says and when products appear. */
export function MessageSection() {
  const { state, dispatch } = useDemo();
  const { delivery } = state.config;
  return (
    <>
      <h2>DM message</h2>
      <Option type="radio" name="delivery" checked={delivery === 'tap'} title="After a tap (recommended)"
        detail="They tap once to see products. You can send a reminder later."
        onChange={() => dispatch({ type: 'configure', patch: { delivery: 'tap' } })} />
      <Option type="radio" name="delivery" checked={delivery === 'now'} title="Straight away"
        detail="Products show at once. You get no follow-up."
        onChange={() => dispatch({ type: 'configure', patch: { delivery: 'now' } })} />
      {delivery === 'tap' && (
        <>
          <TextField field="title" label="Title" />
          <TextField field="subtitle" label="Subtitle" />
          <TextField field="button" label="Button label" maxLength={20} />
          <TextField field="reminderHours" type="number" label="Send reminder after (hours)" />
          <TextField field="code" label="Discount code in reminder (optional)" maxLength={30} />
        </>
      )}
    </>
  );
}

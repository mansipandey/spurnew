'use client';

import { useDemo } from '../DemoProvider';
import { KeywordList } from './KeywordList';
import { Option } from './Option';

/** Which comments trigger a reply. */
export function WhenSection() {
  const { state, dispatch } = useDemo();
  const { mode, once, skipTags } = state.config;
  return (
    <>
      <h2>When to reply</h2>
      <Option type="radio" name="mode" checked={mode === 'ask'} title="Only comments that ask"
        detail="Reply when a comment contains one of your keywords."
        onChange={() => dispatch({ type: 'configure', patch: { mode: 'ask' } })} />
      <Option type="radio" name="mode" checked={mode === 'all'} title="Every comment"
        detail="Everyone who comments gets the product DM."
        onChange={() => dispatch({ type: 'configure', patch: { mode: 'all' } })} />
      {mode === 'ask' && <KeywordList list="words" label="Trigger keywords" help="Matched anywhere in the comment. Capitals do not matter." />}
      <KeywordList list="never" label="Never reply to" help="These comments are left alone, even if they match." />
      <Option type="checkbox" checked={once} title="Once per person, per post" detail="Repeat comments get only one DM."
        onChange={(value) => dispatch({ type: 'configure', patch: { once: value } })} />
      <Option type="checkbox" checked={skipTags} title="Skip friend tags" detail="Ignore comments that only mention a friend."
        onChange={(value) => dispatch({ type: 'configure', patch: { skipTags: value } })} />
    </>
  );
}

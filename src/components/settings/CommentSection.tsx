'use client';

import { Button } from '../Button';
import { useDemo } from '../DemoProvider';
import { TextField } from './TextField';

const MAX_REPLY_LENGTH = 1000;

/** Public replies posted under the comment. */
export function CommentSection() {
  const { state, dispatch } = useDemo();
  const { replies } = state.config;
  const edit = (index: number, value: string) =>
    dispatch({ type: 'configure', patch: { replies: replies.map((r, i) => (i === index ? value : r)) } });
  return (
    <>
      <h2>Public comment reply</h2>
      <p className="hint spaced">Posted under their comment just before the DM. Variations rotate at random.</p>
      {replies.map((reply, index) => (
        <label key={index} className="field">
          <span>Reply {index + 1}</span>
          <input type="text" value={reply} maxLength={MAX_REPLY_LENGTH} onChange={(e) => edit(index, e.target.value)} />
        </label>
      ))}
      <div className="spaced"><Button onClick={() => dispatch({ type: 'addReply' })}>Add a variation</Button></div>
      <TextField field="publicLimit" type="number" label="Stop public replies after (comments per post)" />
      <p className="note">Meta limits how fast you can reply publicly. This cap helps keep product DMs going if a post goes viral.</p>
    </>
  );
}

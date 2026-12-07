'use client';

import { POSTS } from '@/lib/data';
import { Button } from './Button';
import { useDemo } from './DemoProvider';

/** Rows for every linked post, with edit, pause and unlink. */
export function LinkedList() {
  const { state, dispatch, go } = useDemo();
  const edit = (index: number) => {
    dispatch({ type: 'editLinked', index });
    go('/review');
  };
  return (
    <>
      {state.linked.map((item, index) => {
        const live = state.enabled && !item.paused;
        const post = POSTS[item.post];
        return (
          <div key={item.post} className="list">
            <img className="art" src={post.image} alt="" />
            <span>
              <strong>{post.name}</strong> <span className={live ? 'pill' : 'pill off'}>{live ? 'Live' : 'Paused'}</span><br />
              <span className="hint">{item.products.length} product(s) · 0 replies · 0 clicks · 0 orders</span>
            </span>
            <span className="row">
              <Button onClick={() => edit(index)}>Edit</Button>
              <Button onClick={() => dispatch({ type: 'togglePause', index })}>{item.paused ? 'Resume' : 'Pause'}</Button>
              <Button onClick={() => dispatch({ type: 'unlink', index })}>Unlink</Button>
            </span>
          </div>
        );
      })}
    </>
  );
}

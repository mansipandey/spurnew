'use client';

import { POSTS } from '@/lib/data';
import { useDemo } from './DemoProvider';

/** Single-select grid of posts and reels. @param ids indexes into POSTS to show */
export function PostGrid({ ids = POSTS.map((_, i) => i) }: { ids?: number[] }) {
  const { state, dispatch } = useDemo();
  return (
    <div className="grid">
      {ids.map((id) => {
        const post = POSTS[id];
        const selected = state.post === id;
        return (
          <button key={post.name} type="button" className={selected ? 'post selected' : 'post'}
            aria-pressed={selected} onClick={() => dispatch({ type: 'selectPost', post: id })}>
            <img className="art" src={post.image} alt="" />
            <span className="body-text">
              <strong>{post.name}</strong>
              <span>{post.caption}</span>
              <span className="hint">{post.date} · 0 comments</span>
              {state.linked.some((item) => item.post === id) && <span className="pill">Linked</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';
import { PostGrid } from '@/components/PostGrid';
import { Tabs } from '@/components/Tabs';
import { POSTS } from '@/lib/data';

const SOURCES = [['ig', 'Instagram'], ['ads', 'Ads'], ['comments', 'Recent comments']] as const;

export default function AddPage() {
  const { state, dispatch, go, ready } = useDemo();
  const { post, source, hideLinked, linked } = state;
  const ids = POSTS.map((_, i) => i).filter((i) => !hideLinked || !linked.some((item) => item.post === i));
  const link = () => {
    dispatch({ type: 'startReview' });
    go(ready ? '/review' : '/products');
  };
  return (
    <>
      <PageHeader title="Add posts & reels" subtitle="Pick where comments should be answered automatically."
        hint={post === null ? 'Select a post first' : `${POSTS[post].name} selected`}>
        <Button primary disabled={post === null} onClick={link}>Link products</Button>
      </PageHeader>
      <Tabs active="/add" />
      <div className="body">
        <div className="chips">
          {SOURCES.map(([id, label]) => (
            <button key={id} type="button" className={source === id ? 'chip on' : 'chip'} aria-pressed={source === id}
              onClick={() => dispatch({ type: 'setSource', source: id })}>{label}</button>
          ))}
          {source === 'ig' && (
            <label className="push">
              <input type="checkbox" checked={hideLinked}
                onChange={(e) => dispatch({ type: 'setHideLinked', value: e.target.checked })} /> Hide linked posts
            </label>
          )}
        </div>
        {source === 'ig' && (ids.length
          ? <PostGrid ids={ids} />
          : <EmptyState title="All posts are linked" text="Turn off the filter to see them." />)}
        {source === 'ads' && <EmptyState title="No ad accounts found" text="Ads from your connected Facebook or Instagram account appear here." />}
        {source === 'comments' && <EmptyState title="No comments yet" text="New comments appear here so you can link the right product." />}
      </div>
    </>
  );
}

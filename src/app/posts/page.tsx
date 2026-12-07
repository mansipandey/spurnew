'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { EmptyState } from '@/components/EmptyState';
import { LinkedList } from '@/components/LinkedList';
import { PageHeader } from '@/components/PageHeader';
import { Tabs } from '@/components/Tabs';

export default function PostsPage() {
  const { state, dispatch, go } = useDemo();
  const add = () => {
    dispatch({ type: 'clearSelection' });
    go('/add');
  };
  return (
    <>
      <PageHeader title="Comment Auto-Reply" subtitle="Posts and reels where comments are answered automatically."
        hint={state.linked.length ? `${state.linked.length} linked` : 'Nothing is sending yet'}>
        <Button primary onClick={add}>Add post or reel</Button>
      </PageHeader>
      <Tabs active="/posts" />
      <div className="body">
        {state.justLive && (
          <p className="note ok"><strong>Your post is live.</strong> Test it: comment from another Instagram account and check its DMs.</p>
        )}
        {state.linked.length ? <LinkedList /> : (
          <EmptyState title="Nothing automated yet" text="Add a post or reel to start replying to comments." />
        )}
      </div>
    </>
  );
}

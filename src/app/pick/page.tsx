'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { PageHeader } from '@/components/PageHeader';
import { PostGrid } from '@/components/PostGrid';
import { Steps } from '@/components/Steps';
import { POSTS } from '@/lib/data';

export default function PickPage() {
  const { state, dispatch, go, ready } = useDemo();
  const next = () => {
    dispatch({ type: 'startReview' });
    go(ready ? '/review' : '/products');
  };
  return (
    <>
      <PageHeader title="Choose a post or reel" subtitle="Start with the one that gets the most questions."
        hint={state.post === null ? 'Select one post to continue' : `${POSTS[state.post].name} selected`}>
        <Button onClick={() => go(state.linked.length ? '/posts' : '/')}>Back</Button>
        <Button primary disabled={state.post === null} onClick={next}>Continue</Button>
      </PageHeader>
      <Steps current={3} />
      <div className="body"><PostGrid /></div>
    </>
  );
}

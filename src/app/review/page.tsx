'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';
import { PhonePreview } from '@/components/PhonePreview';
import { ProductPicker } from '@/components/ProductPicker';
import { Steps } from '@/components/Steps';
import { MAX_PRODUCTS, POSTS } from '@/lib/data';

export default function ReviewPage() {
  const { state, dispatch, go } = useDemo();
  const { post, products, shopify } = state;

  // Reached by a reload or direct link: there is nothing to review yet.
  if (post === null) {
    return (
      <EmptyState title="No post selected" text="Pick a post or reel first.">
        <Button primary onClick={() => go('/pick')}>Choose a post</Button>
      </EmptyState>
    );
  }
  const turnOn = () => {
    if (!shopify) return go('/products');
    go('/posts');
    dispatch({ type: 'goLive' });
  };
  const editMessage = () => {
    dispatch({ type: 'setSection', section: 'message' });
    go('/settings');
  };
  return (
    <>
      <PageHeader title="Choose products and turn on" subtitle={`For your ${POSTS[post].name} post. Pick up to ${MAX_PRODUCTS}.`}
        hint={products.length ? `${products.length} selected` : 'Select at least one product'}>
        <Button onClick={() => go('/pick')}>Back</Button>
        <Button primary disabled={!products.length} onClick={turnOn}>
          {shopify ? 'Turn on' : 'Connect Shopify to go live'}
        </Button>
      </PageHeader>
      <Steps current={4} />
      <div className="body split">
        <div>
          <h2>Products in the DM</h2>
          <ProductPicker />
          <p className="hint">Default replies are ready. <button type="button" className="chip" onClick={editMessage}>Edit message</button></p>
        </div>
        <PhonePreview />
      </div>
    </>
  );
}

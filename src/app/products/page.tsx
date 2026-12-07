'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';
import { Steps } from '@/components/Steps';

export default function ProductsPage() {
  const { state, dispatch, go } = useDemo();
  const connect = () => {
    dispatch({ type: 'connectShopify' });
    go(state.products.length ? '/review' : '/pick');
  };
  const preview = () => {
    dispatch({ type: 'useSample' });
    go('/pick');
  };
  return (
    <>
      <PageHeader title="Add your products" subtitle="The DM shows items from your Shopify catalogue." hint="Simulated in this demo">
        <Button onClick={() => go('/')}>Back</Button>
        <Button primary onClick={connect}>Connect Shopify</Button>
      </PageHeader>
      <Steps current={2} />
      <div className="body">
        <EmptyState title="No Shopify store yet?" text="See the whole setup with sample products. Going live still needs a store.">
          <Button onClick={preview}>Preview with sample products</Button>
        </EmptyState>
      </div>
    </>
  );
}

'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { PageHeader } from '@/components/PageHeader';
import { PhonePreview } from '@/components/PhonePreview';
import { BRAND } from '@/lib/data';

export default function StartPage() {
  const { go, ready } = useDemo();
  const current = ready ? 3 : 2;
  const steps = [
    ['Instagram connected', BRAND.name],
    ['Add your products', 'Product DMs use your Shopify catalogue.'],
    ['Pick a post or reel', 'Stories and ads work too.'],
    ['Choose products and turn on', 'Spur only replies on posts you link. Nothing sends before that.'],
  ];
  return (
    <>
      <PageHeader title="Reply to comments automatically" hint={`${steps.length - current + 1} steps left`}
        subtitle="When someone comments on your post or reel, Spur replies to the comment and sends them a DM for you.">
        <Button primary onClick={() => go(ready ? '/pick' : '/products')}>
          {ready ? 'Choose a post' : 'Set up auto-reply'}
        </Button>
      </PageHeader>
      <div className="body split intro">
        <ol className="timeline">
          {steps.map(([title, detail], index) => {
            const status = index + 1 < current ? 'done' : index + 1 === current ? 'now' : '';
            return (
              <li key={title} className={status} aria-current={status === 'now' ? 'step' : undefined}>
                <b>{status === 'done' ? '✓' : index + 1}</b>
                <div><h2>{title}</h2><p>{detail}</p></div>
              </li>
            );
          })}
        </ol>
        <PhonePreview />
      </div>
    </>
  );
}

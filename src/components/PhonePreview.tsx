'use client';

import { BRAND, POSTS } from '@/lib/data';
import { useDemo } from './DemoProvider';

/** Live preview of the DM, built from the current settings and chosen products. */
export function PhonePreview() {
  const { state } = useDemo();
  const { config, products, post } = state;
  const shown = products.length ? products : [post ?? 0];
  return (
    <div>
      <p className="cap">What your customer sees</p>
      <div className="phone">
        <div className="status"><span>9:41</span><span>●●● ▮</span></div>
        <div className="phone-head"><i>M</i>{BRAND.handle}</div>
        <div className="meta">Replied to your comment</div>
        <div className="bubble them">How much is this? 😍</div>
        <div className="meta">Public reply: {config.replies[0]}</div>
        {config.delivery === 'tap' && (
          <>
            <div className="bubble them"><strong>{config.title}</strong><br />{config.subtitle}</div>
            <div className="bubble us">{config.button}</div>
          </>
        )}
        <div className="cards">
          {shown.map((id) => (
            <div key={id} className="product-card">
              <img className="art" src={POSTS[id].image} alt="" />
              <div><strong>{POSTS[id].name} Candle</strong><br />{POSTS[id].price}</div>
              <em>Shop now</em>
            </div>
          ))}
        </div>
        <div className="message-input">Message…</div>
      </div>
    </div>
  );
}

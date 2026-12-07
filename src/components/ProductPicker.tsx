'use client';

import { POSTS } from '@/lib/data';
import { useDemo } from './DemoProvider';

/** Checklist of sample products to include in the DM. */
export function ProductPicker() {
  const { state, dispatch } = useDemo();
  return (
    <>
      {POSTS.map((product, id) => (
        <label key={product.name} className="product">
          <img className="art" src={product.image} alt="" />
          <span><strong>{product.name} Candle</strong><br /><span className="hint">{product.price} · sample price</span></span>
          <input type="checkbox" checked={state.products.includes(id)}
            onChange={() => dispatch({ type: 'toggleProduct', product: id })} />
        </label>
      ))}
    </>
  );
}

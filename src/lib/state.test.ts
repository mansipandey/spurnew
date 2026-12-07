import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialState, reducer, type Action } from './state.ts';

const run = (...actions: Action[]) => actions.reduce(reducer, initialState);

test('should not go live without a Shopify store', () => {
  const state = run({ type: 'useSample' }, { type: 'selectPost', post: 1 }, { type: 'startReview' }, { type: 'goLive' });
  assert.deepEqual(state.linked, []);
  assert.deepEqual(state.products, [1]);
});

test('should link a post once Shopify is connected, without duplicating it', () => {
  const state = run(
    { type: 'connectShopify' }, { type: 'selectPost', post: 2 }, { type: 'startReview' },
    { type: 'goLive' }, { type: 'toggleProduct', product: 0 }, { type: 'goLive' },
  );
  assert.deepEqual(state.linked, [{ post: 2, products: [2, 0], paused: false }]);
  assert.equal(state.justLive, true);
});

test('should lowercase new keywords and ignore blanks and repeats', () => {
  const added = run({ type: 'addWord', list: 'words', word: '  COST ' });
  assert.equal(added.config.words.at(-1), 'cost');
  assert.equal(added.dirty, true);
  assert.equal(run({ type: 'addWord', list: 'words', word: 'Price' }).dirty, false);
  assert.equal(run({ type: 'addWord', list: 'words', word: '   ' }).dirty, false);
});

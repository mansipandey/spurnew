import type { DemoState, ReplyConfig, Section, Source, WordList } from './types.ts';

export const initialState: DemoState = {
  shopify: false,
  sample: false,
  post: null,
  products: [],
  linked: [],
  source: 'ig',
  hideLinked: false,
  section: 'when',
  dirty: false,
  saved: false,
  enabled: true,
  justLive: false,
  config: {
    mode: 'ask',
    words: ['price', 'how much', 'link', 'order', 'buy', 'interested', 'pp'],
    never: ['bad', 'disappointed', 'horrible'],
    once: true,
    skipTags: true,
    replies: ['Sent you the details in DM ✨', 'Check your inbox 🕯️', 'Just messaged you!'],
    publicLimit: '200',
    delivery: 'tap',
    title: 'Thanks for the interest!',
    subtitle: 'Tap below to see the products you asked about.',
    button: 'View Products',
    reminderHours: '10',
    code: '',
  },
};

export type Action =
  | { type: 'reset' | 'leave' | 'clearSelection' | 'connectShopify' | 'useSample' }
  | { type: 'startReview' | 'goLive' | 'save' | 'addReply' }
  | { type: 'selectPost'; post: number }
  | { type: 'setSource'; source: Source }
  | { type: 'setSection'; section: Section }
  | { type: 'setHideLinked' | 'setEnabled'; value: boolean }
  | { type: 'toggleProduct'; product: number }
  | { type: 'editLinked' | 'togglePause' | 'unlink'; index: number }
  | { type: 'configure'; patch: Partial<ReplyConfig> }
  | { type: 'addWord'; list: WordList; word: string }
  | { type: 'removeWord'; list: WordList; index: number };

const configure = (state: DemoState, patch: Partial<ReplyConfig>): DemoState => ({
  ...state,
  config: { ...state.config, ...patch },
  dirty: true,
  saved: false,
});

const addWord = (state: DemoState, list: WordList, raw: string): DemoState => {
  const word = raw.trim().toLowerCase();
  const words = state.config[list];
  return word && !words.includes(word) ? configure(state, { [list]: [...words, word] }) : state;
};

const startReview = (state: DemoState): DemoState => {
  if (state.post === null) return state;
  const existing = state.linked.find((item) => item.post === state.post);
  return { ...state, products: existing ? [...existing.products] : [state.post] };
};

const goLive = (state: DemoState): DemoState => {
  const { post, products, shopify } = state;
  if (!shopify || post === null || products.length === 0) return state;
  const others = state.linked.filter((item) => item.post !== post);
  const linked = [...others, { post, products: [...products], paused: false }];
  return { ...state, linked, justLive: state.enabled };
};

/**
 * Applies one user action to the demo state.
 * @param state current state
 * @param action what the person did
 * @returns the next state (the input is never mutated)
 */
export function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'reset': return initialState;
    case 'leave': return { ...state, justLive: false };
    case 'clearSelection': return { ...state, post: null, products: [], source: 'ig' };
    case 'connectShopify': return { ...state, shopify: true, sample: false };
    case 'useSample': return { ...state, sample: true };
    case 'startReview': return startReview(state);
    case 'goLive': return goLive(state);
    case 'save': return { ...state, dirty: false, saved: true };
    case 'addReply': return configure(state, { replies: [...state.config.replies, ''] });
    case 'selectPost': return { ...state, post: action.post };
    case 'setSource': return { ...state, source: action.source, post: null };
    case 'setSection': return { ...state, section: action.section };
    case 'setHideLinked': return { ...state, hideLinked: action.value, post: null };
    case 'setEnabled': return { ...state, enabled: action.value };
    case 'toggleProduct': {
      const { products } = state;
      const next = products.includes(action.product)
        ? products.filter((id) => id !== action.product)
        : [...products, action.product];
      return { ...state, products: next };
    }
    case 'editLinked': {
      const item = state.linked[action.index];
      return item ? { ...state, post: item.post, products: [...item.products] } : state;
    }
    case 'togglePause': {
      const linked = state.linked.map((item, i) =>
        i === action.index ? { ...item, paused: !item.paused } : item);
      return { ...state, linked };
    }
    case 'unlink':
      return { ...state, justLive: false, linked: state.linked.filter((_, i) => i !== action.index) };
    case 'configure': return configure(state, action.patch);
    case 'addWord': return addWord(state, action.list, action.word);
    case 'removeWord': {
      const words = state.config[action.list].filter((_, i) => i !== action.index);
      return configure(state, { [action.list]: words });
    }
  }
}

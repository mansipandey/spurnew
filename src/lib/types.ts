export type Source = 'ig' | 'ads' | 'comments';
export type Section = 'when' | 'comment' | 'message' | 'health';
export type WordList = 'words' | 'never';

export interface ReplyConfig {
  mode: 'ask' | 'all';
  words: string[];
  never: string[];
  once: boolean;
  skipTags: boolean;
  replies: string[];
  publicLimit: string;
  delivery: 'tap' | 'now';
  title: string;
  subtitle: string;
  button: string;
  reminderHours: string;
  code: string;
}

export interface LinkedPost {
  post: number;
  products: number[];
  paused: boolean;
}

export interface DemoState {
  shopify: boolean;
  sample: boolean;
  post: number | null;
  products: number[];
  linked: LinkedPost[];
  source: Source;
  hideLinked: boolean;
  section: Section;
  dirty: boolean;
  saved: boolean;
  enabled: boolean;
  justLive: boolean;
  config: ReplyConfig;
}

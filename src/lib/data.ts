import latte from '@/assets/p0.jpg';
import pink from '@/assets/p1.jpg';
import bloom from '@/assets/p2.jpg';
import oud from '@/assets/p3.jpg';

export const BRAND = { name: 'Manñmoh Candles', handle: 'mannmoh_candles' };
export const ACCOUNT = { owner: 'Mansi Pandey', initial: 'M', plan: 'AI Start' };
export const MAX_PRODUCTS = 10;

/** Sample content only: captions, dates and prices are not real data. */
export const POSTS = [
  { name: 'Iced Latte', caption: 'Coffee cravings, but make them cozy!', date: 'Nov 24', price: '₹449', image: latte.src },
  { name: 'Pink Glow', caption: 'A little pink magic, wrapped in bows', date: 'Nov 23', price: '₹399', image: pink.src },
  { name: 'Bloom of Joy', caption: 'Rose scented candles, floral magic', date: 'Nov 22', price: '₹499', image: bloom.src },
  { name: 'Blue Oud', caption: 'A splash of calm in every glow', date: 'Nov 21', price: '₹549', image: oud.src },
];

'use client';

import { Image as ImageIcon, MessageCircleReply, Settings } from 'lucide-react';
import Link from 'next/link';
import { useDemo } from './DemoProvider';

const TABS = [
  { href: '/posts', label: 'Active posts & reels', Icon: MessageCircleReply },
  { href: '/add', label: 'Add posts & reels', Icon: ImageIcon },
  { href: '/settings', label: 'Reply settings', Icon: Settings },
];

/** Navigation between the three screens used after setup. */
export function Tabs({ active }: { active: '/posts' | '/add' | '/settings' }) {
  const { dispatch } = useDemo();
  const onSelect = (href: string) => {
    dispatch({ type: 'leave' });
    if (href === '/add') dispatch({ type: 'clearSelection' });
  };
  return (
    <nav className="tabs">
      {TABS.map(({ href, label, Icon }) => (
        <Link key={href} href={href} onClick={() => onSelect(href)}
          className={active === href ? 'on' : ''} aria-current={active === href ? 'page' : undefined}>
          <Icon size={17} aria-hidden />{label}
        </Link>
      ))}
    </nav>
  );
}

import {
  ArrowRightLeft, Bot, ChartColumn, House, Inbox, Megaphone, MessageSquareQuote,
  MessageCircleReply, Settings, ShoppingBag, SquareUser, Workflow,
} from 'lucide-react';
import Link from 'next/link';

const GROUPS = [
  { title: null, items: [['Home', House], ['Inbox', Inbox], ['Analytics', ChartColumn]] },
  { title: 'ENGAGE', items: [['Broadcasts', Megaphone], ['Message Templates', MessageSquareQuote]] },
  { title: 'AUTOMATE', items: [['AI Agents', Bot], ['Workflows', Workflow], ['Comment Auto-Reply', MessageCircleReply]] },
  { title: 'AUDIENCE', items: [['Contacts', SquareUser]] },
] as const;

const FOOTER = [['Switch to legacy', ArrowRightLeft], ['Settings', Settings]] as const;
const ACTIVE = 'Comment Auto-Reply';

/** Static copy of Spur's sidebar; only this feature's entry is clickable. */
export function Sidebar() {
  return (
    <aside>
      <div className="logo"><i><ShoppingBag size={20} aria-hidden /></i>Spur</div>
      {GROUPS.map((group) => (
        <div key={group.title ?? 'main'}>
          {group.title && <div className="group">{group.title}</div>}
          {group.items.map(([label, Icon]) =>
            label === ACTIVE ? (
              <Link key={label} href="/" className="nav on"><Icon size={17} aria-hidden />{label}</Link>
            ) : (
              <div key={label} className="nav"><Icon size={17} aria-hidden />{label}</div>
            ))}
        </div>
      ))}
      <div className="bottom">
        {FOOTER.map(([label, Icon]) => (
          <div key={label} className="nav"><Icon size={17} aria-hidden />{label}</div>
        ))}
      </div>
    </aside>
  );
}

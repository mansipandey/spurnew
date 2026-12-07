import { CircleQuestionMark, PanelLeft, Search, Sparkles } from 'lucide-react';
import { ACCOUNT } from '@/lib/data';

/** Static copy of Spur's top bar. */
export function Topbar() {
  return (
    <header className="top">
      <PanelLeft size={17} aria-hidden />
      <div className="search"><Search size={17} aria-hidden />Search pages, actions and settings<kbd>Ctrl K</kbd></div>
      <div className="right">
        <CircleQuestionMark className="extra" size={17} aria-hidden />
        <Sparkles className="extra" size={17} aria-hidden />
        <span className="me">
          <i>{ACCOUNT.initial}</i>
          <span><strong>{ACCOUNT.owner}</strong><small>{ACCOUNT.plan}</small></span>
        </span>
      </div>
    </header>
  );
}

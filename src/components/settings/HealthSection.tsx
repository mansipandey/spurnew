import { BRAND } from '@/lib/data';

/** Connection status of the Instagram channel. */
export function HealthSection() {
  return (
    <>
      <h2>Channel health</h2>
      <div className="list">
        <span><strong>{BRAND.name}</strong><br /><span className="hint">@{BRAND.handle} · Instagram</span></span>
        <span className="row"><span className="pill">Receiving messages</span></span>
      </div>
    </>
  );
}

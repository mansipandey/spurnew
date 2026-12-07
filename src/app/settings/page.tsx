'use client';

import { Button } from '@/components/Button';
import { useDemo } from '@/components/DemoProvider';
import { PageHeader } from '@/components/PageHeader';
import { PhonePreview } from '@/components/PhonePreview';
import { CommentSection } from '@/components/settings/CommentSection';
import { HealthSection } from '@/components/settings/HealthSection';
import { MessageSection } from '@/components/settings/MessageSection';
import { Option } from '@/components/settings/Option';
import { WhenSection } from '@/components/settings/WhenSection';
import { Tabs } from '@/components/Tabs';

const SECTIONS = {
  when: ['When to reply', WhenSection],
  comment: ['Comment reply', CommentSection],
  message: ['DM message', MessageSection],
  health: ['Channel health', HealthSection],
} as const;

export default function SettingsPage() {
  const { state, dispatch } = useDemo();
  const { section, dirty, saved, enabled } = state;
  const Active = SECTIONS[section][1];
  return (
    <>
      <PageHeader title="Reply settings" subtitle="One set of rules for every linked post and reel."
        hint={dirty ? 'Unsaved changes' : saved ? 'Saved ✓' : 'No changes yet'}>
        <Button primary disabled={!dirty} onClick={() => dispatch({ type: 'save' })}>Save changes</Button>
      </PageHeader>
      <Tabs active="/settings" />
      <div className="body">
        <Option type="checkbox" checked={enabled} title={`Comment Auto-Reply is ${enabled ? 'on' : 'off'}`}
          detail={enabled ? 'Linked posts reply and send DMs.' : 'All linked posts are paused.'}
          onChange={(value) => dispatch({ type: 'setEnabled', value })} />
        <div className="settings">
          <div className="side">
            {Object.entries(SECTIONS).map(([id, [label]]) => (
              <button key={id} type="button" className={section === id ? 'on' : ''}
                onClick={() => dispatch({ type: 'setSection', section: id as keyof typeof SECTIONS })}>{label}</button>
            ))}
          </div>
          <div className={section === 'health' ? '' : 'split'}>
            <div><Active /></div>
            {section !== 'health' && <PhonePreview />}
          </div>
        </div>
      </div>
    </>
  );
}

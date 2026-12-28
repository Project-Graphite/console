import { ConfirmDialog, PageHeader, TagChip } from '@project-graphite/ui';
import { useState } from 'react';
import { LazyTerminal } from '../components/LazyTerminal';
import { Switch } from '../components/Switch';

export function HostShell({ owner }: { owner: boolean }) {
  const [root, setRoot] = useState(false);
  const [asking, setAsking] = useState(false);
  return (
    <div className="space-y-4">
      <PageHeader
        actions={owner && <Switch checked={root} label="Root shell" onChange={(on) => (on ? setAsking(true) : setRoot(false))} />}
        title="VPS shell"
      >
        <span className="flex flex-wrap items-center gap-2">
          <TagChip color={root ? 'red' : 'blue'} label={root ? 'root' : 'operator'} />
          <TagChip color="gray" label={root ? 'Guard on, every command logged' : 'Read-only Docker access, every command logged'} />
        </span>
      </PageHeader>
      <LazyTerminal key={root ? 'root' : 'operator'} path={root ? '/ws/host?mode=root' : '/ws/host'} />
      {asking && (
        <ConfirmDialog
          confirmLabel="Open the root shell"
          onClose={() => setAsking(false)}
          onConfirm={async () => {
            setRoot(true);
            setAsking(false);
          }}
          title="Open a root shell on the VPS?"
          tone="danger"
        >
          Commands run as root in production and are logged with your login. The guard blocks commands that would take down the VPS or console and asks before destructive actions. It is not a sandbox.
        </ConfirmDialog>
      )}
    </div>
  );
}

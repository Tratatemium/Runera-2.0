import { useEffect, useRef } from 'react';
import { UserMenu, RuneraRoot, sampleUser } from '@runera/web';

const Bar = ({ children, minHeight }: { children: React.ReactNode; minHeight?: number }) => (
  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start', minHeight }}>
    <div style={{ display: 'inline-flex', padding: '12px 16px', borderRadius: 16, background: 'var(--color-accent-1)' }}>{children}</div>
  </div>
);

export const Closed = () => (
  <Bar>
    <UserMenu />
  </Bar>
);

export const Open = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector('button')?.click();
  }, []);
  return (
    <Bar minHeight={190}>
      <div ref={ref}>
        <UserMenu />
      </div>
    </Bar>
  );
};

const usernameOnly = { ...sampleUser, profile: { ...sampleUser.profile, firstName: '', lastName: '' } };

export const UsernameOnly = () => (
  <RuneraRoot user={usernameOnly}>
    <Bar>
      <UserMenu />
    </Bar>
  </RuneraRoot>
);

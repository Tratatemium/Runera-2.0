import { Logo } from '@runera/web';

export const Primary = () => <Logo variant="primary" />;

export const Big = () => <Logo variant="primary" size="big" />;

export const OnAccent = () => (
  <div style={{ display: 'inline-flex', gap: 'var(--gap-2xl)', alignItems: 'center', padding: 'var(--gap-lg) var(--gap-xl)', borderRadius: 'var(--border-radius-xl)', background: 'var(--color-accent-1)' }}>
    <Logo variant="secondary" />
    <Logo variant="secondary" size="big" />
  </div>
);

export const MarkOnly = () => (
  <div style={{ display: 'flex', gap: 'var(--gap-xl)', alignItems: 'center' }}>
    <Logo variant="primary" showBrandName={false} />
    <Logo variant="primary" size="big" showBrandName={false} />
  </div>
);

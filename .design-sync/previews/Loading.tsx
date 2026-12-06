import { Loading } from '@runera/web';

export const Default = () => <Loading />;

export const InPage = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: 420, height: 300, borderRadius: 'var(--border-radius-2xl)', background: 'var(--gradient-1)', border: 'var(--border-width-thin) solid var(--border-color-primary)' }}>
    <Loading />
  </div>
);

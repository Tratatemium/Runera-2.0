import { Header, RuneraRoot } from '@runera/web';

export const SignedIn = () => (
  <RuneraRoot pathname="/user/runs">
    <div style={{ minHeight: 160 }}>
      <Header />
    </div>
  </RuneraRoot>
);

export const Dashboard = () => (
  <RuneraRoot pathname="/user/dashboard">
    <div style={{ minHeight: 160 }}>
      <Header />
    </div>
  </RuneraRoot>
);

export const SignedOut = () => (
  <RuneraRoot user={null}>
    <Header />
  </RuneraRoot>
);

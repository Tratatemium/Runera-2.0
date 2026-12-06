import { ButtonLink, icons } from '@runera/web';

const Plus = icons.general.plus;
const Calendar = icons.general.calendar;
const Edit = icons.general.edit;
const Back = icons.general.arrowBack;
const Dashboard = icons.general.dashboard;
const List = icons.general.list;

export const Variants = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <ButtonLink linkDirection="/signup" linkText="Sign Up" variant="primary" />
    <ButtonLink linkDirection="/login" linkText="Log In" variant="secondary" />
    <ButtonLink linkDirection="/user/training-program" linkText="Start Planning →" variant="tertiary" />
  </div>
);

export const WithIcon = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <ButtonLink linkDirection="/user/runs/new" linkText="Log a Run" variant="primary"><Plus /></ButtonLink>
    <ButtonLink linkDirection="/user/training-program" linkText="Plan Training" variant="tertiary"><Calendar /></ButtonLink>
  </div>
);

export const HeaderNav = () => (
  <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', padding: 'var(--gap-lg)', borderRadius: 'var(--border-radius-xl)', background: 'var(--color-accent-1)' }}>
    <ButtonLink linkDirection="/user/dashboard" linkText="Dashboard" variant="transparent" size="small" active><Dashboard /></ButtonLink>
    <ButtonLink linkDirection="/user/runs" linkText="My Runs" variant="transparent" size="small"><List /></ButtonLink>
    <ButtonLink linkDirection="/user/training-program" linkText="Program" variant="transparent" size="small"><Calendar /></ButtonLink>
  </div>
);

export const Quiet = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <ButtonLink linkDirection="." linkText="Go Back" variant="transparentAccent" goBack><Back /></ButtonLink>
    <ButtonLink linkDirection="/user/edit-running-profile" linkText="Edit" variant="transparentAccent" size="small"><Edit /></ButtonLink>
  </div>
);

export const Disabled = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <ButtonLink linkDirection="/user/runs/new" linkText="Log a Run" variant="primary" disabled><Plus /></ButtonLink>
    <ButtonLink linkDirection="/user/edit-profile" linkText="Edit Profile" variant="secondary" disabled />
  </div>
);

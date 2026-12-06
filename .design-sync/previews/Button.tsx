import { Button, icons } from '@runera/web';

const Plus = icons.general.plus;
const Edit = icons.general.edit;

export const Variants = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <Button variant="primary" buttonText="Save run" />
    <Button variant="secondary" buttonText="Cancel" />
    <Button variant="tertiary" buttonText="View all runs" />
  </div>
);

export const OnDark = () => (
  <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', padding: 16, borderRadius: 16, background: 'var(--color-accent-1)' }}>
    <Button variant="transparent" buttonText="Runs" />
    <Button variant="transparent" buttonText="Calendar" active />
  </div>
);

export const Quiet = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <Button variant="transparentAccent" buttonText="Plan a run" />
    <Button variant="transparentAccent" buttonText="Log a run" />
  </div>
);

export const WithIcon = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <Button variant="primary" buttonText="Log a run"><Plus /></Button>
    <Button variant="secondary" buttonText="Edit" size="small"><Edit /></Button>
  </div>
);

export const Toggle = () => (
  <div style={{ display: 'flex', gap: 8 }}>
    <Button variant="toggle" buttonText="Week" active />
    <Button variant="toggle" buttonText="Year" />
    <Button variant="toggle" buttonText="All time" />
  </div>
);

export const States = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
    <Button variant="primary" buttonText="Saving" isSubmitting />
    <Button variant="primary" buttonText="Small" size="small" />
  </div>
);

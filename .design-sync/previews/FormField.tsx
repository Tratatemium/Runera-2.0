import { useState } from 'react';
import { FormField } from '@runera/web';

export const Text = () => {
  const [v, setV] = useState('Morning base run');
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField id="title" name="title" label="Title" value={v} onChange={(e) => setV(e.target.value)} placeholder="Give your run a name" />
    </div>
  );
};

export const Password = () => {
  const [v, setV] = useState('correct-horse');
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField id="password" name="password" type="password" label="Password" value={v} onChange={(e) => setV(e.target.value)} />
    </div>
  );
};

export const WithError = () => {
  const [v, setV] = useState('alex@');
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField id="email" name="email" type="email" label="Email" value={v} onChange={(e) => setV(e.target.value)} inputError="Enter a valid email address" />
    </div>
  );
};

export const RowLayout = () => {
  const [km, setKm] = useState('8.2');
  const [date, setDate] = useState('2026-12-05T07:00');
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 480 }}>
      <FormField id="distanceKm" name="distanceKm" type="number" step={0.01} label="Distance (km)" layout="row" value={km} onChange={(e) => setKm(e.target.value)} />
      <FormField id="startTime" name="startTime" type="datetime-local" label="Start time" layout="row" value={date} onChange={(e) => setDate(e.target.value)} />
    </div>
  );
};

export const Range = () => {
  const [v, setV] = useState('70');
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField id="perceivedEffort" name="perceivedEffort" type="range" min={0} max={100} step={10} label={`Perceived effort: ${v}`} value={v} onChange={(e) => setV(e.target.value)} />
    </div>
  );
};

export const TextArea = () => {
  const [v, setV] = useState('Easy loop along the river. Legs felt fresh after the rest day.');
  return (
    <div style={{ maxWidth: 420 }}>
      <FormField id="notes" name="notes" type="textarea" label="Notes" value={v} onChange={(e) => setV(e.target.value)} />
    </div>
  );
};

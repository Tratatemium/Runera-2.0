import { useState } from 'react';
import { FormRadio } from '@runera/web';

type Option = { id: string; name: string; value: string; label: string; type: 'radio' };
const opt = (name: string, id: string, value: string, label: string): Option => ({ id, name, value, label, type: 'radio' });

const runTypeFields = [
  opt('runType', 'runTypeBase', 'base', 'Base'),
  opt('runType', 'runTypeRecovery', 'recovery', 'Recovery'),
  opt('runType', 'runTypeTempo', 'tempo', 'Tempo'),
  opt('runType', 'runTypeLongRun', 'longRun', 'Long Run'),
  opt('runType', 'runTypeInterval', 'interval', 'Interval'),
  opt('runType', 'runTypeRace', 'race', 'Race'),
];

const weatherFields = [
  opt('weather', 'weatherSunny', 'sunny', 'Sunny'),
  opt('weather', 'weatherPartlyCloudy', 'partlyCloudy', 'Partly cloudy'),
  opt('weather', 'weatherCloudy', 'cloudy', 'Cloudy'),
  opt('weather', 'weatherRain', 'rain', 'Rain'),
  opt('weather', 'weatherSnow', 'snow', 'Snow'),
  opt('weather', 'weatherWindy', 'windy', 'Windy'),
  opt('weather', 'weatherHot', 'hot', 'Hot'),
  opt('weather', 'weatherCold', 'cold', 'Cold'),
];

const genderFields = [
  opt('gender', 'genderFemale', 'female', 'Female'),
  opt('gender', 'genderMale', 'male', 'Male'),
  opt('gender', 'genderNonBinary', 'non_binary', 'Non-binary'),
  opt('gender', 'genderPreferNotToSay', 'prefer_not_to_say', 'Prefer not to say'),
];

const experienceFields = [
  opt('runningExperience', 'runningExperienceBeginner', 'beginner', 'Beginner'),
  opt('runningExperience', 'runningExperienceSome', 'some', 'Some'),
  opt('runningExperience', 'runningExperienceExperienced', 'experienced', 'Experienced'),
  opt('runningExperience', 'runningExperienceCompetitive', 'competitive', 'Competitive'),
];

function useRadio(name: string, initial: string, error?: string) {
  const [value, setValue] = useState(initial);
  const formState = { [name]: { value, error } };
  const inputHandlers = {
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(e.target.value),
    onBlur: () => {},
    onFocus: () => {},
  };
  return { formState, inputHandlers };
}

export const RunType = () => {
  const { formState, inputHandlers } = useRadio('runType', 'tempo');
  return (
    <div style={{ maxWidth: 560 }}>
      <FormRadio label="Run Type *" name="runType" variant="withIcon" fieldsArray={runTypeFields} formState={formState} inputHandlers={inputHandlers} />
    </div>
  );
};

export const Weather = () => {
  const { formState, inputHandlers } = useRadio('weather', 'partlyCloudy');
  return (
    <div style={{ maxWidth: 560 }}>
      <FormRadio label="Weather" name="weather" variant="withIcon" fieldsArray={weatherFields} formState={formState} inputHandlers={inputHandlers} />
    </div>
  );
};

export const WithError = () => {
  const { formState, inputHandlers } = useRadio('runType', '', 'Pick a run type');
  return (
    <div style={{ maxWidth: 560 }}>
      <FormRadio label="Run Type *" name="runType" variant="withIcon" fieldsArray={runTypeFields} formState={formState} inputHandlers={inputHandlers} />
    </div>
  );
};

export const ProfileGender = () => {
  const { formState, inputHandlers } = useRadio('gender', 'prefer_not_to_say');
  return (
    <FormRadio label="Gender" name="gender" variant="profile" fieldsArray={genderFields} formState={formState} inputHandlers={inputHandlers} />
  );
};

export const ProfileExperience = () => {
  const { formState, inputHandlers } = useRadio('runningExperience', 'some');
  return (
    <FormRadio label="Running experience" name="runningExperience" variant="profile" fieldsArray={experienceFields} formState={formState} inputHandlers={inputHandlers} />
  );
};

import { useState, type ReactNode } from 'react';
import { AuthCard, FormField } from '@runera/web';

// The login/signup pages centre the card at content width over a photo.
// `compact` trims the base font size so the four-field signup fits the cell.
const Centered = ({ children, compact }: { children: ReactNode; compact?: boolean }) => (
  <div style={{ display: 'flex', justifyContent: 'center', fontSize: compact ? 12.5 : undefined }}>{children}</div>
);

const prevent = (e: React.FormEvent<HTMLFormElement>) => e.preventDefault();

const loginFooter = (
  <>
    <p>Don&apos;t have an account?</p>
    <a href="#signup">Sign Up</a>
  </>
);

const signupFooter = (
  <>
    <p>Already have an account?</p>
    <a href="#login">Log in</a>
  </>
);

const LoginFields = ({ initialLogin, initialPassword }: { initialLogin: string; initialPassword: string }) => {
  const [login, setLogin] = useState(initialLogin);
  const [password, setPassword] = useState(initialPassword);
  return (
    <>
      <FormField id="login" name="login" label="Login" placeholder="Your username or email" value={login} onChange={(e) => setLogin(e.target.value)} />
      <FormField id="password" name="password" type="password" label="Password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
    </>
  );
};

export const Login = () => (
  <Centered>
    <AuthCard title="Welcome Back" subtitle="Log in to continue tracking your runs" buttonText="Log In" onSubmit={prevent} footerContent={loginFooter}>
      <LoginFields initialLogin="alexruns" initialPassword="long-run-sunday" />
    </AuthCard>
  </Centered>
);

export const Signup = () => {
  const [username, setUsername] = useState('alexruns');
  const [email, setEmail] = useState('alex.runner@example.com');
  const [password, setPassword] = useState('long-run-sunday');
  const [confirm, setConfirm] = useState('long-run-sunday');
  return (
    <Centered compact>
      <AuthCard title="Create account" subtitle="Start tracking your running journey" buttonText="Sign Up" onSubmit={prevent} footerContent={signupFooter}>
        <FormField id="username" name="username" label="Username" placeholder="Your username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <FormField id="email" name="email" type="email" label="Email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <FormField id="password" name="password" type="password" label="Password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <FormField id="confirmPassword" name="confirmPassword" type="password" label="Confirm password" placeholder="Re-enter password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </AuthCard>
    </Centered>
  );
};

export const WithError = () => (
  <Centered>
    <AuthCard title="Welcome Back" subtitle="Log in to continue tracking your runs" buttonText="Log In" onSubmit={prevent} footerContent={loginFooter} formError="Incorrect username or password">
      <LoginFields initialLogin="alexruns" initialPassword="tempo-tuesday" />
    </AuthCard>
  </Centered>
);

export const Submitting = () => (
  <Centered>
    <AuthCard title="Welcome Back" subtitle="Log in to continue tracking your runs" buttonText="Log In" onSubmit={prevent} footerContent={loginFooter} isSubmitting>
      <LoginFields initialLogin="alex.runner@example.com" initialPassword="long-run-sunday" />
    </AuthCard>
  </Centered>
);

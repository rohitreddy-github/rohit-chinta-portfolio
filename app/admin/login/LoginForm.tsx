'use client';

import { useActionState } from 'react';
import { login, type LoginState } from '../actions';

const MESSAGES = {
  invalid: '[ ERR ] access denied',
  rate: '[ ERR ] too many attempts, wait 15 minutes',
  config: '[ ERR ] ADMIN_PASSWORD_HASH / SESSION_SECRET not configured',
};

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {} as LoginState);
  return (
    <form action={action} className="space-y-4">
      <input type="text" name="username" value="owner" autoComplete="username" readOnly hidden />
      <div>
        <label htmlFor="pw" className="label">
          Password
        </label>
        <input
          id="pw"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="field"
          autoFocus
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? 'Authenticating…' : 'Log in ▸'}
      </button>
      <p role="status" className="text-orange-ink min-h-6 font-mono text-sm">
        {state.error ? MESSAGES[state.error] : null}
      </p>
    </form>
  );
}

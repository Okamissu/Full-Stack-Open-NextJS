'use client';

import { registerUser } from '../actions/users';
import { useActionState } from 'react';

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { errors: {} });

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input type="text" name="username" />
          </label>

          {state.errors.username && (
            <p className="text-red-700">{state.errors.username}</p>
          )}
        </div>
        <div>
          <label>
            Name
            <input type="text" name="name" />
          </label>

          {state.errors.name && <p className="text-red-700">{state.errors.name}</p>}
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" />
          </label>
          {state.errors.password && (
            <p className="text-red-700">{state.errors.password}</p>
          )}
        </div>
        <div>
          <label>
            Confirm password
            <input type="password" name="confirmPassword" />
          </label>
          {state.errors.confirmPassword && (
            <p className="text-red-700">{state.errors.confirmPassword}</p>
          )}
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

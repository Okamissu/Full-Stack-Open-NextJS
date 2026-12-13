import { registerUser } from '../actions/users';

export default function RegisterPage() {
  return (
    <div>
      <form action={registerUser}></form>
      <div>
        <label>
          Username
          <input type="text" name="username" required />
        </label>
      </div>
      <div>
        <label>
          Name
          <input type="text" name="name" required />
        </label>
      </div>
      <div>
        <label>
          Password
          <input type="password" name="password" required />
        </label>
      </div>
      <button type="submit">Register</button>
    </div>
  );
}

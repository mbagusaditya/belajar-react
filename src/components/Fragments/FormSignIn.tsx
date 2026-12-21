import { useState, type SubmitEventHandler } from 'react';
import LabeledInput from '../Elements/LabeledInput';
import Button from '../Elements/Button';
import CheckBox from '../Elements/CheckBox';

interface FormSignInProps {
  onSubmit: (email: string, password: string) => void | Promise<void>;
}

export default function FormSignIn({ onSubmit }: FormSignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    void onSubmit(email, password);
  };

  return (
    <>
      {/* form start */}
      <div className="mt-12">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <LabeledInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <LabeledInput
              label="Password"
              type="password"
              placeholder="************"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center">
            <CheckBox
              type="checkbox"
              name="status"
              id="status"
              label="Keep me signed in"
            />
          </div>

          <Button type="submit">Login</Button>
        </form>
      </div>
      {/* form end */}
    </>
  );
}

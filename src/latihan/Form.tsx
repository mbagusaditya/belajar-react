import { useEffect, useState, type SubmitEventHandler } from 'react';
import axios from 'axios';

interface Goal {
  present_amount?: number;
  target_amount?: number;
}

const Form = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goals, setGoals] = useState<Goal | null>(null);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'https://jwt-auth-eight-neon.vercel.app/login',
        { email, password }
      );

      console.log(response.data);
      const token =
        response.data.accessToken ??
        response.data.token ??
        response.data.refreshToken;

      if (token) {
        localStorage.setItem('token', token);
        await fetchGoals();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGoals = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await axios.get(
        'https://jwt-auth-eight-neon.vercel.app/goals',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);
      setGoals(response.data.data?.[0] ?? null);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        Email :
        <input
          type="text"
          id="email"
          name="email"
          className="border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        Password :
        <input
          type="text"
          id="password"
          name="password"
          className="border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <input type="submit" value="send" className="bg-gray-200 p-2" />
      </form>
      <hr className="py-4" />
      Present amount : {goals?.present_amount ?? '-'}
      <br />
      Target Amount : {goals?.target_amount ?? '-'}
    </div>
  );
};

export default Form;

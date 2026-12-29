import './App.css';
// import PageDashboard from './latihan/pages/PageDashboard';
import Parent from './latihan/Parent';
import BalancePage from './pages/balance';
import DashboardPage from './pages/dashboard';
import ErrorPage from './pages/error';
import SignInPage from './pages/signIn';
import SignUpPage from './pages/signUp';
import {
  createBrowserRouter,
  Link,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import type { ReactNode } from 'react';

import { useAuth } from './context/authContext';
import { CounterContextProvider } from './context/counterContext';
import Form from './latihan/Form';

interface GuardProps {
  children: ReactNode;
}

const RequireAuth = ({ children }: GuardProps) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const NotRequireAuth = ({ children }: GuardProps) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

function App() {
  const myRouter = createBrowserRouter([
    {
      path: '/',
      errorElement: <ErrorPage />,
      element: (
        <div className="flex justify-center items-center min-h-screen">
          <Link to="/login" className="p-2 m-5 bg-primary text-white">
            Login
          </Link>
          |
          <Link to="/register" className="p-2 m-5 bg-primary text-white">
            Register
          </Link>
          |
          <Link to="/dashboard" className="p-2 m-5 bg-primary text-white">
            Dashboard
          </Link>
          |
          <Link to="/latihan" className="p-2 m-5 bg-primary text-white">
            Latihan
          </Link>
          |
          <Link to="/form" className="p-2 m-5 bg-primary text-white">
            Form
          </Link>
        </div>
      ),
    },
    {
      path: '/login',
      element: (
        <NotRequireAuth>
          <SignInPage />
        </NotRequireAuth>
      ),
    },
    {
      path: '/register',
      element: (
        <NotRequireAuth>
          <SignUpPage />
        </NotRequireAuth>
      ),
    },
    {
      path: '/dashboard',
      element: (
        <RequireAuth>
          <DashboardPage />
        </RequireAuth>
      ),
    },
    {
      path: '/balance',
      element: (
        <RequireAuth>
          <BalancePage />
        </RequireAuth>
      ),
    },
    {
      path: '/latihan',
      // element: <PageDashboard />,
      element: (
        <CounterContextProvider>
          <Parent />
        </CounterContextProvider>
      ),
    },
    {
      path: '/form',
      element: <Form />,
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;

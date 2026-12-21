import './App.css';
// import PageDashboard from './latihan/pages/PageDashboard';
import Parent from './latihan/Parent';
import BalancePage from './pages/balance';
import DashboardPage from './pages/dashboard';
import ErrorPage from './pages/error';
import SignInPage from './pages/signIn';
import SignUpPage from './pages/signUp';
import { createBrowserRouter, Link, RouterProvider } from 'react-router-dom';

import { CounterContextProvider } from './context/counterContext';
import Form from './latihan/Form';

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
      element: <SignInPage />,
    },
    {
      path: '/register',
      element: <SignUpPage />,
    },
    {
      path: '/dashboard',
      element: <DashboardPage />,
    },
    {
      path: '/balance',
      element: <BalancePage />,
    },
    {
      path: '/register',
      element: <SignUpPage />,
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
      path: '/latihan',
      // element: <PageDashboard />,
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

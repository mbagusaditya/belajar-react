import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { AlertColor } from '@mui/material/Alert';
import AppSnackbar from '../components/Elements/AppSnackbar';
import GoogleButton from '../components/Elements/GoogleButton';
import FormSignIn from '../components/Fragments/FormSignIn';
import AuthLayout from '../components/Layouts/AuthLayout';
import { useAuth } from '../context/authContext';
import { loginService, type ApiError } from '../services/authService';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

export default function SignIn() {
  const { login } = useAuth();
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const data = await loginService(email, password);
      const token = data.accessToken ?? data.refreshToken ?? data.token;

      if (token) {
        setSnackbar({
          open: true,
          message: 'Login berhasil',
          severity: 'success',
        });
        login(token);
      }
    } catch (err) {
      const apiErr = err as ApiError;
      const message = apiErr.msg ?? 'Login gagal. Silakan coba lagi.';
      console.error(message);
      setSnackbar({
        open: true,
        message,
        severity: 'error',
      });
    }
  };

  return (
    <AuthLayout>
      <FormSignIn onSubmit={handleLogin} />

      {/* teks start */}
      <div className="flex flex-col justify-center items-center text-xs text-gray-03 my-9 px-7">
        <div className="border border-gray-05 w-full"></div>
        <div className="bg-special-mainBg absolute"> or sign up with</div>
      </div>
      {/* teks end */}

      <GoogleButton />

      {/* link start */}
      <div className="flex justify-center">
        <Link to="/register" className="text-primary text-sm font-bold">
          Create an account
        </Link>
      </div>
      {/* link end */}

      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </AuthLayout>
  );
}

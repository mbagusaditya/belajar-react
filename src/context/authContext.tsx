/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';

export interface JwtUser {
  userId?: number | string;
  name?: string;
  email?: string;
  iat?: number;
  exp?: number;
}

interface AuthContextType {
  user: JwtUser | null;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<JwtUser | null>(() => {
    const token = localStorage.getItem('token');

    if (token) {
      try {
        return jwtDecode<JwtUser>(token);
      } catch (err) {
        console.error('Invalid token', err);
        localStorage.removeItem('token');
        return null;
      }
    }

    return null;
  });

  const login = (token: string) => {
    try {
      const decoded = jwtDecode<JwtUser>(token);
      setUser(decoded);
      localStorage.setItem('token', token);
    } catch (err) {
      console.error('Invalid token', err);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('Panggil lewat provider');
  }

  return context;
}

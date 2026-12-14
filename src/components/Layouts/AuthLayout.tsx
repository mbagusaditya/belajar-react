import type { ReactNode } from 'react';
import Logo from '../Elements/Logo';
import { useTheme } from '../../context/themeContext';

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  return (
    <main className={`grid place-content-center min-h-screen ${theme.name}`}>
      <div className="w-[clamp(320px,20vw,60%)] flex flex-col">
        <Logo variant="primary" />

        {children}
      </div>
    </main>
  );
}

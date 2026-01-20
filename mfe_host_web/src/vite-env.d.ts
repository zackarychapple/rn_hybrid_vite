/// <reference types="vite/client" />

declare module 'mfeHeader/Header' {
  import { ComponentType } from 'react';

  interface HeaderProps {
    title?: string;
    user?: {
      name: string;
      email: string;
    } | null;
    onLogin?: () => void;
    onLogout?: () => void;
  }

  const Header: ComponentType<HeaderProps>;
  export default Header;
}

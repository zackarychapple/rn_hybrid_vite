declare module 'mfeHeader/HeaderNative' {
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

  const HeaderNative: ComponentType<HeaderProps>;
  export default HeaderNative;
}

import type { HeaderProps } from './types';
import { useHeader } from './useHeader';
import Logo from './components/web/Logo';
import Navigation from './components/web/Navigation';
import UserMenu from './components/web/UserMenu';
import './Header.css';

export default function Header(props: HeaderProps) {
  const {
    title,
    user,
    onLogin,
    onLogout,
    menuOpen,
    toggleMenu
  } = useHeader(props);

  return (
    <header className="mf-header">
      <Logo />
      <h1 className="mf-header__title">{title}</h1>
      <Navigation />
      <UserMenu
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
        isOpen={menuOpen}
        onToggle={toggleMenu}
      />
    </header>
  );
}

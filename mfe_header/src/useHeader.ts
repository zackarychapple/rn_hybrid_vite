import { useState } from 'react';
import type { HeaderProps } from './types';

/**
 * Custom hook containing shared header logic for both web and native implementations
 */
export function useHeader(props: HeaderProps) {
  const {
    title = 'My App',
    user,
    onLogin,
    onLogout
  } = props;

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const openMenu = () => setMenuOpen(true);

  return {
    // Processed props
    title,
    user,
    onLogin,
    onLogout,

    // State
    menuOpen,

    // Handlers
    toggleMenu,
    closeMenu,
    openMenu,
  };
}

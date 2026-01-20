export interface HeaderProps {
  title?: string;
  user?: {
    name: string;
    email: string;
  } | null;
  onLogin?: () => void;
  onLogout?: () => void;
}

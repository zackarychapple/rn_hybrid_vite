import './UserMenu.css';

interface UserMenuProps {
  user?: { name: string; email: string } | null;
  onLogin?: () => void;
  onLogout?: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function UserMenu({ user, onLogin, onLogout, isOpen, onToggle }: UserMenuProps) {
  if (!user) {
    return (
      <button className="user-menu__login-btn" onClick={onLogin}>
        Login
      </button>
    );
  }

  return (
    <div className="user-menu">
      <button className="user-menu__toggle" onClick={onToggle}>
        {user.name}
      </button>
      {isOpen && (
        <div className="user-menu__dropdown">
          <div className="user-menu__info">
            <p className="user-menu__name">{user.name}</p>
            <p className="user-menu__email">{user.email}</p>
          </div>
          <button className="user-menu__logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

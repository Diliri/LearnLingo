import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { useTheme, type ThemeName } from '../../context/useTheme';

export type AuthMode = 'login' | 'register';
const themes: { name: ThemeName; label: string }[] = [
  { name: 'yellow', label: 'Yellow' },
  { name: 'peach-red', label: 'Peach red' },
  { name: 'blue', label: 'Blue' },
];

export function Navigation({ openAuth }: { openAuth: (mode: AuthMode) => void }) {
  const { user, isAuthReady, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [error, setError] = useState('');
  return <>
    <nav className="main-nav" aria-label="Main navigation">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/teachers">Teachers</NavLink>
      {user && <NavLink to="/favorites">Favorites</NavLink>}
    </nav>
    <div className="nav-actions">
      <div className="theme-options" aria-label="Color theme" role="group">
        {themes.map(({ name, label }) => <button
          type="button" className="theme-swatch" data-swatch={name} key={name}
          title={label} aria-label={label + ' theme'} aria-pressed={name === theme}
          onClick={() => setTheme(name)}
        />)}
      </div>
      {isAuthReady && (user
        ? <><span className="user-name" title={user.displayName ?? user.email ?? ''}>{user.displayName || user.email}</span>
          <button type="button" className="button button-outline" onClick={() => {
            setError('');
            void logout().catch(() => setError('Could not log out. Please retry.'));
          }}><svg className="icon-log-out" width="20" height="20" aria-hidden="true">
            <use href="src/assets/symbol-defs.svg#icon-log-out" />
          </svg>Log out</button></>
        : <><button className="button button-plain" type="button" onClick={() => openAuth('login')}>
          <svg className="icon-log-in" width="20" height="20" aria-hidden="true">
            <use href="src/assets/symbol-defs.svg#icon-log-in" />
          </svg>Log in</button>
          <button className="button button-primary" type="button" onClick={() => openAuth('register')}>Registration</button></>
      )}
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  </>;
}

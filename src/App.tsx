import { useState } from 'react';
import { AuthModal } from './components/Modal/AuthModal';

type AuthMode = 'login' | 'register';

export const App = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  const openAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const closeAuth = () => {
    setIsAuthOpen(false);
  };

  return (
    <div>
      <header style={{ display: 'flex', gap: '8px', padding: '16px' }}>
        <button type="button" onClick={() => openAuth('login')}>
          Log In
        </button>
        <button type="button" onClick={() => openAuth('register')}>
          Registration
        </button>
      </header>

      <AuthModal
        key={`${isAuthOpen}-${authMode}`}
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={closeAuth}
      />
    </div>
  );
};

export default App;
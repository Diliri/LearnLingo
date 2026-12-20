import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../../context/useAuth';
import { createAuthSchema, type AuthFormValues } from '../../schemas/authSchema';
import { Modal } from './Modal';

type AuthMode = 'login' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
}

export const AuthModal = ({
  isOpen,
  initialMode = 'login',
  onClose,
}: AuthModalProps) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [serverError, setServerError] = useState<string | null>(null);
  const { login, register: registerUser } = useAuth();

  const isRegister = mode === 'register';
  const schema = useMemo(() => createAuthSchema(isRegister), [isRegister]);

const {
  register,
  handleSubmit,
  reset,
  formState: { errors, isSubmitting },
} = useForm({
  resolver: yupResolver(schema),
  defaultValues: {
    name: '',
    email: '',
    password: '',
  },
});

  const handleClose = () => {
    reset();
    setServerError(null);
    onClose();
  };

const onSubmit = async (values: AuthFormValues) => {
    setServerError(null);

    const { email = '', password = '', name = '' } = values;

    try {
      if (isRegister) {
        await registerUser(email, password, name);
      } else {
        await login(email, password);
      }

      reset();
      onClose();
    } catch {
      setServerError(
        isRegister
          ? 'Не вдалося зареєструватися. Перевірте дані або спробуйте інший email.'
          : 'Невірний email або пароль.'
      );
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isRegister ? 'Registration' : 'Log In'}
    >
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setServerError(null);
          }}
        >
          Log In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setServerError(null);
          }}
        >
          Registration
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {isRegister && (
          <div style={{ marginBottom: '12px' }}>
            <input
              type="text"
              placeholder="Name"
              {...register('name')}
            />
            {errors.name && <p style={{ color: 'crimson' }}>{errors.name.message}</p>}
          </div>
        )}

        <div style={{ marginBottom: '12px' }}>
          <input
            type="email"
            placeholder="Email"
            {...register('email')}
          />
          {errors.email && <p style={{ color: 'crimson' }}>{errors.email.message}</p>}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <input
            type="password"
            placeholder="Password"
            {...register('password')}
          />
          {errors.password && (
            <p style={{ color: 'crimson' }}>{errors.password.message}</p>
          )}
        </div>

        {serverError && <p style={{ color: 'crimson' }}>{serverError}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Зачекайте...'
            : isRegister
              ? 'Sign Up'
              : 'Log In'}
        </button>
      </form>
    </Modal>
  );
};
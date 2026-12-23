import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../../context/useAuth';
import { auth } from '../../api/firebase';
import { createAuthSchema, type AuthFormValues } from '../../schemas/authSchema';
import { Modal } from './Modal';

type AuthMode = 'login' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, initialMode = 'login', onClose }: AuthModalProps) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login, register: registerUser } = useAuth();
  const isRegister = initialMode === 'register';
  const schema = useMemo(() => createAuthSchema(isRegister), [isRegister]);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const handleClose = () => {
    if (isSubmitting) return;
    reset();
    setServerError(null);
    onClose();
  };

  const onSubmit = async (values: AuthFormValues) => {
    setServerError(null);
    if (!auth) {
      setServerError('Firebase is not configured. Check the environment variables.');
      return;
    }
    try {
      const { email = '', password = '', name = '' } = values;
      if (isRegister) await registerUser(email, password, name);
      else await login(email, password);
      reset();
      onClose();
    } catch {
      setServerError(isRegister
        ? 'Could not register. Check your details or try another email.'
        : 'Could not log in. Check your email and password.');
    }
  };

  return <Modal isOpen={isOpen} onClose={handleClose} title={isRegister ? 'Registration' : 'Log In'}>
  <p className="auth-subtitle">
    {isRegister
      ? 'Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information'
      : 'Welcome back! Please enter your credentials to access your account and continue your search for a teacher.'}
  </p>
    <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
      {isRegister && <label>Name
        <input type="text" placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} {...register('name')} />
        {errors.name && <span className="field-error" role="alert">{errors.name.message}</span>}
      </label>}
      <label>Email
        <input type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} {...register('email')} />
        {errors.email && <span className="field-error" role="alert">{errors.email.message}</span>}
      </label>
      <label>Password
        <span className="password-wrap">
          <input type={showPassword ? 'text' : 'password'} placeholder="Password" autoComplete={isRegister ? 'new-password' : 'current-password'} aria-invalid={!!errors.password} {...register('password')} />
          <button type="button" className="text-button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
        </span>
        {errors.password && <span className="field-error" role="alert">{errors.password.message}</span>}
      </label>
      {serverError && <p className="field-error" role="alert">{serverError}</p>}
      <button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Please wait…' : isRegister ? 'Sign Up' : 'Log In'}</button>
    </form>
  </Modal>;
};

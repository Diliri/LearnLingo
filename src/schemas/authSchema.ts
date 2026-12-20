import * as yup from 'yup';

export const createAuthSchema = (isRegister: boolean) =>
  yup.object({
    name: isRegister
      ? yup.string().trim().required('Вкажіть імʼя')
      : yup.string().trim().defined(),
    email: yup
      .string()
      .trim()
      .email('Введіть коректний email')
      .required('Email є обовʼязковим'),
    password: yup
      .string()
      .min(6, 'Пароль має містити щонайменше 6 символів')
      .required('Пароль є обовʼязковим'),
  });

export type AuthFormValues = yup.InferType<ReturnType<typeof createAuthSchema>>;
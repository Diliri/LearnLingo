import * as yup from 'yup';

export const bookingReasons = [
  'Career and business',
  'Lesson for kids',
  'Living abroad',
  'Exams and coursework',
  'Culture, travel or hobby',
] as const;

export const bookingSchema = yup.object({
  reason: yup.string().oneOf([...bookingReasons], 'Choose a reason.').required('Choose a reason.'),
  name: yup.string().trim().min(2, 'Enter at least 2 characters.').required('Enter your name.'),
  email: yup.string().trim().email('Enter a valid email.').required('Enter your email.'),
  phone: yup.string().trim()
    .matches(/^\+?[\d\s().-]+$/, 'Enter a valid phone number.')
    .test('digits', 'Enter 7–15 digits.', (value) => {
      const length = value?.replace(/\D/g, '').length ?? 0;
      return length >= 7 && length <= 15;
    }).required('Enter your phone number.'),
});

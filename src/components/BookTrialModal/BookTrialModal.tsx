import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal } from '../Modal/Modal';
import { useAuth } from '../../context/useAuth';
import type { Teacher } from '../../types/teacher';
import { bookingReasons, bookingSchema } from '../../schemas/bookingSchema';

export function BookTrialModal({ teacher, onClose }: { teacher: Teacher; onClose: () => void }) {
  const { user } = useAuth();
  const [validated, setValidated] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: { name: user?.displayName ?? '', email: user?.email ?? '', phone: '' },
  });
  return <Modal isOpen onClose={onClose} title="Book a trial lesson">
    <p className="page-intro">Teacher: <strong>{teacher.name} {teacher.surname}</strong></p>
    {validated ? <div className="form-stack" role="status">
      <p>Your details passed validation. This project does not have a booking submission service connected, so no request was sent.</p>
      <button className="button button-primary" type="button" onClick={onClose}>Done</button>
    </div> : <form className="form-stack" noValidate onSubmit={handleSubmit(() => setValidated(true))}>
      <fieldset className="radio-list">
        <legend>Why would you like to learn a language?</legend>
        {bookingReasons.map((reason) => <label key={reason}>
          <input type="radio" value={reason} {...register('reason')} />
          {reason}
        </label>)}
        {errors.reason && <span className="field-error" role="alert">{errors.reason.message}</span>}
      </fieldset>
      <label>Full name<input autoComplete="name" {...register('name')} />{errors.name && <span className="field-error" role="alert">{errors.name.message}</span>}</label>
      <label>Email<input type="email" autoComplete="email" {...register('email')} />{errors.email && <span className="field-error" role="alert">{errors.email.message}</span>}</label>
      <label>Phone number<input type="tel" autoComplete="tel" {...register('phone')} />{errors.phone && <span className="field-error" role="alert">{errors.phone.message}</span>}</label>
      <p className="small-note">Preview only — no personal details will be sent or stored.</p>
      <button type="submit" className="button button-primary">Validate request</button>
    </form>}
  </Modal>;
}

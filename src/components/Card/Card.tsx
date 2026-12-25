import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { Teacher } from '../../types/teacher';
import { useAuth } from '../../context/useAuth';
import { useFavorites } from '../../context/useFavorites';
import type { LayoutContext } from '../Layout/Layout';
import { BookTrialModal } from '../BookTrialModal/BookTrialModal';

export function Card({ teacher }: { teacher: Teacher }) {
  const { user, isAuthReady } = useAuth();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { openAuth } = useOutletContext<LayoutContext>();
  const [expanded, setExpanded] = useState(false);
  const [booking, setBooking] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const favorite = favoriteIds.includes(teacher.id);
  const name = [teacher.name, teacher.surname].filter(Boolean).join(' ');

  return <article className="teacher-card">
    <div className="teacher-avatar">
      {teacher.avatar_url && !imageFailed
        ? <img src={teacher.avatar_url} alt={name} loading="lazy" onError={() => setImageFailed(true)} />
        : <span aria-hidden="true">{teacher.name.charAt(0)}{teacher.surname.charAt(0)}</span>}
    </div>
    <div className="teacher-content">
      <div className="teacher-heading">
        <div><h2>{name}</h2><p>{teacher.languages.join(' · ') || 'Language tutor'}</p></div>
        <button type="button" className="favorite-button" disabled={!isAuthReady} aria-pressed={favorite}
          aria-label={favorite ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
          onClick={() => user ? toggleFavorite(teacher.id) : openAuth('login')}>{favorite ? '♥' : '♡'}</button>
      </div>
      <div className="teacher-metrics">
        <span className="teacher-rating">
          <svg className="star-icon" width="16" height="16" aria-hidden="true">
            <use href="src/assets/symbol-defs.svg#icon-star" />
          </svg>
          Rating: <strong>{teacher.rating}</strong>
        </span>
        <span>{teacher.lessons_done} lessons</span>
        <span className="teacher-rate"><strong>${teacher.price_per_hour}</strong> / hour</span>
      </div>
      {teacher.lesson_info && <p><strong>Lesson info:</strong> {teacher.lesson_info}</p>}
      {teacher.conditions && <p><strong>Conditions:</strong> {teacher.conditions}</p>}
      <button type="button" className="text-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : 'Read more'}</button>
      {expanded && <div className="teacher-details">
        {teacher.experience && <p>{teacher.experience}</p>}
        <h3>Reviews</h3>
        {teacher.reviews.length ? <ul className="review-list">
          {teacher.reviews.map((review, index) => <li key={`${review.reviewer_name}-${index}`}>
            <strong>{review.reviewer_name}</strong> <span>★ {review.reviewer_rating}</span>
            <p>{review.comment}</p>
          </li>)}
        </ul> : <p>No reviews yet.</p>}
      </div>}
      <div className="teacher-footer">
        <ul className="level-list">{teacher.levels.map((level) => <li key={level}>{level}</li>)}</ul>
        {expanded && <button type="button" className="button button-primary" onClick={() => setBooking(true)}>Book trial lesson</button>}
      </div>
    </div>
    {booking && <BookTrialModal teacher={teacher} onClose={() => setBooking(false)} />}
  </article>;
}

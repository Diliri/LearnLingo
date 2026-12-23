import { get, ref } from 'firebase/database';
import { db } from './firebase';
import type { Teacher, Review } from '../types/teacher';

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' ? value as Record<string, unknown> : {};
const str = (value: unknown) => typeof value === 'string' ? value : '';
const num = (value: unknown) => {
  if (typeof value !== 'number' && typeof value !== 'string') return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};
const values = (value: unknown) => Object.values(record(value));
const strings = (value: unknown) => values(value).filter((item): item is string => typeof item === 'string');
const review = (value: unknown): Review => {
  const r = record(value);
  return {
    reviewer_name: str(r.reviewer_name),
    reviewer_rating: num(r.reviewer_rating),
    comment: str(r.comment),
  };
};

export async function fetchTeachers(): Promise<Teacher[]> {
  if (!db) throw new Error('Teacher database is not configured. Check your Firebase environment variables.');
  const snapshot = await get(ref(db, 'teachers'));
  const teachers: Teacher[] = [];
  snapshot.forEach((child) => {
    const data = record(child.val());
    if (!child.key || !str(data.name)) return;
    teachers.push({
      id: child.key,
      name: str(data.name),
      surname: str(data.surname),
      languages: strings(data.languages),
      levels: strings(data.levels),
      rating: num(data.rating),
      price_per_hour: num(data.price_per_hour),
      lessons_done: num(data.lessons_done),
      avatar_url: str(data.avatar_url),
      lesson_info: str(data.lesson_info),
      conditions: str(data.conditions),
      experience: str(data.experience),
      reviews: values(data.reviews).map(review),
    });
  });
  return teachers;
}

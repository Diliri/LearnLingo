import type { Teacher } from '../../types/teacher';
import { Card } from '../Card/Card';

export function CardList({ teachers }: { teachers: Teacher[] }) {
  return <ul className="teacher-list">
    {teachers.map((teacher) => <li key={teacher.id}><Card teacher={teacher} /></li>)}
  </ul>;
}

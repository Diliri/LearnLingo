import { useEffect, useState } from 'react';
import { useTeachers } from '../../context/useTeachers';
import { CardList } from '../../components/CardList/CardList';
import { Loader } from '../../components/Loader/Loader';
import { TeacherFilters } from '../../components/TeacherFilters/TeacherFilters';
import { emptyFilters, type Filters } from '../../types/filters';

const PAGE_SIZE = 4;

export default function Teachers() {
  const { teachers, status, error, loadTeachers } = useTeachers();
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [visible, setVisible] = useState(PAGE_SIZE);
  useEffect(() => { if (status === 'idle') loadTeachers(); }, [status, loadTeachers]);

  const filtered = teachers.filter((teacher) =>
    (!filters.language || teacher.languages.includes(filters.language)) &&
    (!filters.level || teacher.levels.includes(filters.level)) &&
    (!filters.price || teacher.price_per_hour <= Number(filters.price)));

  return <section className="catalog-page">
    <h1>Find a teacher</h1>
    <p className="page-intro">Explore profiles and narrow your search to what matters to you.</p>
    {status === 'loading' || status === 'idle' ? <Loader /> : status === 'error' ? <div className="state-panel" role="alert">
      <p>{error}</p><button type="button" className="button button-outline" onClick={loadTeachers}>Try again</button>
    </div> : <>
      <TeacherFilters teachers={teachers} filters={filters} onChange={(next) => { setFilters(next); setVisible(PAGE_SIZE); }} />
      <p className="results-count">{filtered.length} {filtered.length === 1 ? 'teacher' : 'teachers'}</p>
      {filtered.length ? <CardList teachers={filtered.slice(0, visible)} /> : <div className="state-panel">{teachers.length ? 'No matching teachers. Try changing your filters.' : 'No teachers have been added yet.'}</div>}
      {filtered.length > visible && <button className="button button-primary load-more" type="button" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Load more</button>}
    </>}
  </section>;
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTeachers } from '../../context/useTeachers';
import { useFavorites } from '../../context/useFavorites';
import { CardList } from '../../components/CardList/CardList';
import { Loader } from '../../components/Loader/Loader';

const PAGE_SIZE = 4;

export default function Favorites() {
  const { teachers, status, error, loadTeachers } = useTeachers();
  const { favoriteIds } = useFavorites();
  const [visible, setVisible] = useState(PAGE_SIZE);
  const saved = teachers.filter((teacher) => favoriteIds.includes(teacher.id));
  useEffect(() => { if (favoriteIds.length && status === 'idle') loadTeachers(); }, [favoriteIds.length, status, loadTeachers]);
  return <section className="catalog-page">
    <h1>Your favorites</h1>
    <p className="page-intro">Keep the teachers you want to revisit in one place.</p>
    {!favoriteIds.length ? <div className="state-panel"><p>You haven't saved any teachers yet.</p><Link className="button button-primary" to="/teachers">Browse teachers</Link></div>
      : status === 'loading' || status === 'idle' ? <Loader />
      : status === 'error' ? <div className="state-panel" role="alert"><p>{error}</p><button className="button button-outline" type="button" onClick={loadTeachers}>Try again</button></div>
      : saved.length ? <>
        <CardList teachers={saved.slice(0, visible)} />
        {saved.length > visible && <button type="button" className="button button-primary load-more" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Load more</button>}
      </> : <div className="state-panel">Your saved teachers are no longer available.</div>}
  </section>;
}

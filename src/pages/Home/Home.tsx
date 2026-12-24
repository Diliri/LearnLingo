import { Link } from 'react-router-dom';
import heroSticker from '../../assets/hero-sticker.png';

const STATS = [
  { value: '32,000 +', label: 'Experienced tutors' },
  { value: '300,000 +', label: '5-star tutor reviews' },
  { value: '120 +', label: 'Subjects taught' },
  { value: '200 +', label: 'Tutor nationalities' },
] as const;

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Unlock your potential with the best{' '}
            <span className="hero-highlight">language</span> tutors
          </h1>
          <p className="hero-description">
            Embark on an Exciting Language Journey with Expert Language Tutors:
            Elevate your language proficiency to new heights by connecting with
            highly qualified and experienced tutors.
          </p>
          <Link className="button button-primary hero-button" to="/teachers">
            Get started
          </Link>
        </div>

        <div className="hero-media">
          <img
            src={heroSticker}
            alt="Tutor with laptop"
            className="hero-sticker"
          />
          <div className="hero-laptop" aria-hidden="true">
            <span className="hero-laptop-emblem" />
          </div>
        </div>
      </div>

      <dl className="stats-bar" aria-label="Platform statistics">
        {STATS.map(({ value, label }) => (
          <div className="stats-item" key={label}>
            <dt className="stats-label">{label}</dt>
            <dd className="stats-value">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
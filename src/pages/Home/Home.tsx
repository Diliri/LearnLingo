import { Link } from 'react-router-dom';

export default function Home() {
  return <section className="home">
    <div className="hero">
      <div className="hero-content">
        <h1>Unlock your potential with the best <span>language</span> tutors<br /></h1>
        <p className="hero-description">Embark on an Exciting Language Journey with Expert Language Tutors: Elevate your language proficiency to new heights by connecting with highly qualified and experienced tutors.</p>
        <Link className="button button-primary hero-button" to="/teachers">Get started <span aria-hidden="true">→</span></Link>
      </div>
      <div className="hero-aside">
        <h2>Your next conversation starts here.</h2>
        <ol className="hero-steps">
          <li><span aria-hidden="true">✓</span><div><strong>Find your language</strong><p>Choose the language and level you want to practice.</p></div></li>
          <li><span aria-hidden="true">✓</span><div><strong>Meet your match</strong><p>Compare profiles, reviews and lesson prices.</p></div></li>
          <li><span aria-hidden="true">✓</span><div><strong>Plan a first lesson</strong><p>Open a trial lesson form directly from a teacher's profile.</p></div></li>
        </ol>
      </div>
    </div>
  </section>;
}

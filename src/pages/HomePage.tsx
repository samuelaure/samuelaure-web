import { Link } from 'react-router-dom';
import { CONTENT } from '../constants/content';
import { useBooking } from '../hooks/useBooking';
import { blogIndexPath } from '../blog/posts';

const CtaPair = ({ onBooking }: { onBooking: () => void }) => (
  <div className="cta-pair">
    <a
      className="cta-button"
      href={CONTENT.linkedinUrl}
      target="_blank"
      rel="noopener"
    >
      {CONTENT.ctaPrimary.label}
    </a>
    <span className="cta-note">{CONTENT.ctaPrimary.note}</span>
    <button className="cta-secondary" onClick={onBooking}>
      {CONTENT.ctaSecondary.label}
    </button>
    <span className="cta-note">{CONTENT.ctaSecondary.note}</span>
  </div>
);

const HomePage = () => {
  const { openBooking } = useBooking();

  return (
    <div className="home-content">
      {/* 1. Hero */}
      <section className="hero reveal">
        <span className="eyebrow">{CONTENT.hero.eyebrow}</span>
        <h1 className="hero-headline">{CONTENT.hero.headline}</h1>
        <p className="hero-lead">{CONTENT.hero.lead}</p>
        <CtaPair onBooking={openBooking} />
      </section>

      {/* 2. Información */}
      <section className="info-section reveal">
        <div className="info-block info-problem">
          <h2 className="problem-title">
            {CONTENT.info.problem.title}{' '}
            <span className="accent-text">
              {CONTENT.info.problem.highlight}
            </span>
          </h2>
          <p className="problem-text">{CONTENT.info.problem.description}</p>
        </div>

        <div className="info-block research-block">
          <h2 className="research-title">{CONTENT.info.research.title}</h2>
          <p className="problem-text">{CONTENT.info.research.intro}</p>
          <ul className="method-list">
            {CONTENT.info.research.questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
          <div className="research-outputs">
            {CONTENT.info.research.outputs.map((o, i) => (
              <div key={i} className="research-output">
                <h3 className="block-title">{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <Link className="research-link" to={blogIndexPath('es')}>
            {CONTENT.info.research.link} →
          </Link>
        </div>

        <div className="info-grid">
          <div className="info-block">
            <h3 className="block-title">{CONTENT.info.method.title}</h3>
            <ul className="method-list">
              {CONTENT.info.method.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="info-block">
            <h3 className="block-title">{CONTENT.info.services.title}</h3>
            <ul className="chip-list">
              {CONTENT.info.services.items.map((item, i) => (
                <li key={i} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="info-block proof-block">
          <h3 className="block-title">{CONTENT.info.proof.title}</h3>
          <div className="proof-grid">
            {CONTENT.info.proof.cases.map((c, i) => (
              <p key={i} className="proof-case">
                {c}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Call to action */}
      <section className="cta-section reveal">
        <div className="cta-card">
          <h2 className="cta-title">{CONTENT.cta.title}</h2>
          <p className="cta-description">{CONTENT.cta.description}</p>
          <CtaPair onBooking={openBooking} />
          <p className="cta-closing">{CONTENT.cta.closing}</p>
        </div>
      </section>

      {/* 4. Perfil técnico (audiencia secundaria) */}
      <aside className="engineer-strip">
        <div>
          <h2 className="engineer-title">{CONTENT.engineer.title}</h2>
          <p className="engineer-text">{CONTENT.engineer.text}</p>
        </div>
        <div className="engineer-links">
          <Link className="engineer-link" to={CONTENT.engineer.url}>
            {CONTENT.engineer.link} →
          </Link>
          <Link className="engineer-link" to={CONTENT.engineer.nauUrl}>
            {CONTENT.engineer.nauLink} →
          </Link>
        </div>
      </aside>

      <style>{`
        .home-content {
          max-width: var(--max-width-content);
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Hero */
        .hero {
          text-align: center;
          padding: 3rem 0 4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 112px);
        }

        .eyebrow {
          font-family: 'Oswald', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 2rem;
          color: var(--text-secondary);
        }

        .hero-headline {
          font-size: clamp(2.25rem, 5.5vw, 3.75rem);
          font-weight: 700;
          line-height: 1.15;
          max-width: 22ch;
          margin-bottom: 1.75rem;
        }

        .hero-lead {
          font-size: clamp(1.1rem, 2.4vw, 1.4rem);
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 55ch;
          margin-bottom: 2.5rem;
        }

        .cta-pair {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }

        .cta-note {
          font-size: 0.9rem;
          color: var(--text-secondary);
          opacity: 0.75;
          max-width: 40ch;
        }

        .cta-note + .cta-secondary {
          margin-top: 1.25rem;
        }

        .cta-secondary {
          font-family: 'Oswald', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.8rem 1.6rem;
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--text-primary);
          border-radius: 4px;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .cta-secondary:hover,
        .cta-secondary:focus-visible {
          background: var(--text-primary);
          color: var(--bg-color);
        }

        .research-block {
          padding-top: 3rem;
          border-top: 1px solid rgba(128, 128, 128, 0.15);
        }

        .research-title {
          font-size: clamp(1.6rem, 3.6vw, 2.25rem);
        }

        .research-outputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-top: 1rem;
        }

        .research-output {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .research-output p {
          line-height: 1.65;
          color: var(--text-secondary);
        }

        .research-link,
        .engineer-link {
          align-self: flex-start;
          font-family: 'Oswald', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-primary);
          text-underline-offset: 0.3em;
        }

        .engineer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .engineer-strip {
          margin: 0 0 5rem;
          padding: 2rem 0;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }

        .engineer-title {
          font-size: 1rem;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .engineer-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .engineer-link {
          align-self: center;
          white-space: nowrap;
        }

        .cta-button {
          display: inline-block;
          text-decoration: none;
          padding: 1.15rem 3.5rem;
          font-family: 'Oswald', sans-serif;
          font-size: 1.05rem;
          background: var(--text-primary);
          color: var(--bg-color);
          border: none;
          cursor: pointer;
          transition: var(--transition-fast);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          border-radius: 4px;
        }

        .cta-button:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 15px 30px rgba(0,0,0,0.15);
        }

        /* Información */
        .info-section {
          padding: var(--section-padding) 0;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
          display: flex;
          flex-direction: column;
          gap: 5rem;
        }

        .info-block {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .problem-title {
          font-size: clamp(1.8rem, 4vw, 2.75rem);
          line-height: 1.3;
          max-width: 26ch;
        }

        .accent-text {
          color: var(--text-primary);
          opacity: 0.55;
        }

        .problem-text {
          font-size: clamp(1rem, 2.2vw, 1.2rem);
          line-height: 1.75;
          color: var(--text-secondary);
          max-width: var(--max-width-text);
        }

        .block-title {
          font-size: 1rem;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }

        .method-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }

        .method-list li {
          font-size: 1.05rem;
          line-height: 1.6;
          color: var(--text-secondary);
          padding-left: 1.5rem;
          position: relative;
        }

        .method-list li::before {
          content: '—';
          position: absolute;
          left: 0;
          opacity: 0.5;
        }

        .chip-list {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .chip {
          font-size: 0.9rem;
          padding: 0.6rem 1.1rem;
          border: 1px solid var(--text-primary);
          border-radius: 999px;
          color: var(--text-primary);
        }

        .proof-block {
          padding: 3rem 0;
          border-top: 1px solid rgba(128, 128, 128, 0.15);
          border-bottom: 1px solid rgba(128, 128, 128, 0.15);
        }

        .proof-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .proof-case {
          font-size: 1rem;
          line-height: 1.65;
          color: var(--text-secondary);
          max-width: none;
        }

        /* CTA */
        .cta-section {
          padding: var(--section-padding) 0;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
        }

        .cta-card {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .cta-title {
          font-size: clamp(2rem, 5vw, 3rem);
        }

        .cta-description {
          font-size: clamp(1.05rem, 2.4vw, 1.35rem);
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .cta-closing {
          margin-top: 1rem;
          font-size: 0.95rem;
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .home-content { padding: 0 1.5rem; }
          .hero { min-height: calc(100vh - 88px); padding-top: 2rem; }
          .info-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .proof-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .research-outputs { grid-template-columns: 1fr; gap: 1.5rem; }
          .engineer-strip { flex-direction: column; align-items: flex-start; gap: 1rem; }
          .engineer-link { align-self: flex-start; }
          .cta-button { padding: 1.1rem 2rem; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;

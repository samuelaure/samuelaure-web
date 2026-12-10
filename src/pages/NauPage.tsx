import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAU } from '../constants/nau';
import { nauHead } from '../blog/seo';
import { useSeo } from '../hooks/useSeo';
import '../styles/cv.css';

const NauPage = () => {
  useSeo(nauHead());

  return (
    <main className="cv" lang="es">
      <header className="cv-header">
        <p className="cv-eyebrow">{NAU.eyebrow}</p>
        <h1 className="cv-title">{NAU.name}</h1>
        <p className="cv-headline">{NAU.headline}</p>
        <p className="cv-text">{NAU.lead}</p>
        <ul className="cv-contact">
          <li>
            <a href={`mailto:${NAU.contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              {NAU.contact.email}
            </a>
          </li>
          <li>
            <Link to="/cv/">CV de Samuel Aure</Link>
          </li>
        </ul>
      </header>

      <section className="cv-section" aria-labelledby="nau-servicios">
        <h2 id="nau-servicios" className="cv-section__title">
          {NAU.services.title}
        </h2>
        <dl className="cv-skills">
          {NAU.services.items.map((s) => (
            <div key={s.title} className="cv-skill">
              <dt>{s.title}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section" aria-labelledby="nau-caso">
        <h2 id="nau-caso" className="cv-section__title">
          {NAU.caseStudy.title}
        </h2>
        <ol className="cv-jobs">
          <li className="cv-job">
            <p className="cv-job__meta">{NAU.caseStudy.period}</p>
            <ul className="cv-job__points">
              {NAU.caseStudy.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <p className="cv-job__stack">{NAU.caseStudy.stack}</p>
          </li>
        </ol>
      </section>

      <section className="cv-section" aria-labelledby="nau-proceso">
        <h2 id="nau-proceso" className="cv-section__title">
          {NAU.process.title}
        </h2>
        <ol className="cv-job__points">
          {NAU.process.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="cv-section" aria-labelledby="nau-contacto">
        <h2 id="nau-contacto" className="cv-section__title">
          {NAU.contact.title}
        </h2>
        <p className="cv-text">{NAU.contact.text}</p>
        <p className="cv-text">
          <a className="cv-button" href={`mailto:${NAU.contact.email}`}>
            <Mail size={16} aria-hidden="true" />
            {NAU.contact.email}
          </a>
        </p>
      </section>
    </main>
  );
};

export default NauPage;

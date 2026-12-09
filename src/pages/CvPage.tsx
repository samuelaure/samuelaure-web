import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { CV } from '../constants/cv';
import { cvHead } from '../blog/seo';
import { useSeo } from '../hooks/useSeo';
import '../styles/cv.css';

const CvPage = () => {
  useSeo(cvHead());

  return (
    <main className="cv" lang="es">
      <header className="cv-header">
        <p className="cv-eyebrow">{CV.stackLine}</p>
        <h1 className="cv-title">{CV.name}</h1>
        <p className="cv-headline">{CV.headline}</p>
        <ul className="cv-contact">
          <li>
            <a href={`mailto:${CV.contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              {CV.contact.email}
            </a>
          </li>
          <li>
            <a href={CV.contact.github} target="_blank" rel="noopener">
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
          </li>
          <li>
            <a href={CV.contact.linkedin} target="_blank" rel="noopener">
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </a>
          </li>
        </ul>
      </header>

      <section className="cv-section" aria-labelledby="cv-resumen">
        <h2 id="cv-resumen" className="cv-section__title">
          Resumen
        </h2>
        {CV.summary.map((p, i) => (
          <p key={i} className="cv-text">
            {p}
          </p>
        ))}
        <p className="cv-availability">{CV.availability}</p>
      </section>

      <section className="cv-section" aria-labelledby="cv-descargas">
        <h2 id="cv-descargas" className="cv-section__title">
          {CV.downloads.title}
        </h2>
        <div className="cv-downloads">
          {CV.downloads.profiles.map((profile) => (
            <div key={profile.name} className="cv-download">
              <h3 className="cv-download__name">{profile.name}</h3>
              <p className="cv-download__detail">{profile.detail}</p>
              <div className="cv-download__buttons">
                {profile.files.map((file) => (
                  <a
                    key={file.href}
                    className="cv-button"
                    href={file.href}
                    download
                    aria-label={`CV ${profile.name} en ${file.label} (PDF)`}
                  >
                    <Download size={16} aria-hidden="true" />
                    {file.lang}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="cv-experiencia">
        <h2 id="cv-experiencia" className="cv-section__title">
          Experiencia
        </h2>
        <ol className="cv-jobs">
          {CV.experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="cv-job">
              <h3 className="cv-job__role">
                {job.role} · <span>{job.company}</span>
              </h3>
              <p className="cv-job__meta">
                {job.period} · {job.place}
              </p>
              <ul className="cv-job__points">
                {job.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <p className="cv-job__stack">{job.stack}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cv-section" aria-labelledby="cv-stack">
        <h2 id="cv-stack" className="cv-section__title">
          Stack
        </h2>
        <dl className="cv-skills">
          {CV.skills.map((skill) => (
            <div key={skill.group} className="cv-skill">
              <dt>{skill.group}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section" aria-labelledby="cv-idiomas">
        <h2 id="cv-idiomas" className="cv-section__title">
          Idiomas
        </h2>
        <ul className="cv-languages">
          {CV.languages.map((l) => (
            <li key={l.name}>
              <strong>{l.name}</strong> · {l.level}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default CvPage;

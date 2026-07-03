import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../constants/content';
import { useBooking } from '../hooks/useBooking';

const HomePage = () => {
  const { openBooking } = useBooking();
  const [activeSlide, setActiveSlide] = useState(0);
  const slideCount = CONTENT.ejemplosServicio.items.length;
  const pauseRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!pauseRef.current) {
        setActiveSlide((prev) => (prev + 1) % slideCount);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [slideCount]);

  return (
    <div className="home-content">
      {/* 1. Hero Section */}
      <section className="hero reveal">
        <span className="badge">{CONTENT.hero.badge}</span>
        <h1 className="hero-title">{CONTENT.hero.title}</h1>
        <button className="cta-button" onClick={openBooking}>
          {CONTENT.hero.cta}
        </button>
      </section>

      {/* 2. Mi cliente */}
      <section className="mi-cliente-section reveal">
        <h2 className="section-title">{CONTENT.miCliente.title}</h2>
        <p className="section-highlight">{CONTENT.miCliente.highlight}</p>
        {CONTENT.miCliente.paragraphs.map((p, i) => (
          <p key={i} className="section-text">{p}</p>
        ))}
      </section>

      {/* 3. Mi método */}
      <section className="mi-metodo-section reveal">
        <h2 className="section-title">{CONTENT.miMetodo.title}</h2>
        {CONTENT.miMetodo.paragraphs.map((p, i) => (
          <p key={i} className="section-text">{p}</p>
        ))}
      </section>

      {/* 4. Ejemplos de servicio (carrusel automático) */}
      <section className="ejemplos-section reveal">
        <h2 className="section-title">{CONTENT.ejemplosServicio.title}</h2>
        <p className="section-intro">{CONTENT.ejemplosServicio.intro}</p>
        <div
          className="carousel"
          onMouseEnter={() => { pauseRef.current = true; }}
          onMouseLeave={() => { pauseRef.current = false; }}
        >
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {CONTENT.ejemplosServicio.items.map((item) => (
              <div key={item.id} className="carousel-slide">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <div className="carousel-dots">
            {CONTENT.ejemplosServicio.items.map((item, i) => (
              <button
                key={item.id}
                className={`carousel-dot ${i === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(i)}
                aria-label={`Ir al ejemplo ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trabajos recientes */}
      <section className="trabajos-section reveal">
        <h2 className="section-title">{CONTENT.trabajosRecientes.title}</h2>
        <p className="section-intro">{CONTENT.trabajosRecientes.intro}</p>
        <div className="cases-list">
          {CONTENT.trabajosRecientes.cases.map((c) => (
            <article key={c.id} className="case-card">
              <h3>{c.title}</h3>
              {c.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {/* 6. ¿Cómo es trabajar contigo? */}
      <section className="como-es-section reveal">
        <h2 className="section-title">{CONTENT.comoEsTrabajar.title}</h2>
        {CONTENT.comoEsTrabajar.paragraphs.map((p, i) => (
          <p key={i} className="section-text">{p}</p>
        ))}
      </section>

      {/* 7. El siguiente paso */}
      <section className="siguiente-paso-section reveal">
        <div className="siguiente-paso-card">
          <h2 className="final-goal-title">{CONTENT.siguientePaso.title}</h2>
          <p className="final-goal-text">{CONTENT.siguientePaso.description}</p>
          <button className="cta-button outline" onClick={openBooking}>
            {CONTENT.siguientePaso.cta} &rarr;
          </button>
        </div>
      </section>

      <p className="closing-line reveal">{CONTENT.closing}</p>

      <style>{`
        .home-content {
          max-width: var(--max-width-content);
          margin: 0 auto;
          padding: 0 2rem;
        }

        .hero {
          text-align: center;
          padding: var(--section-padding) 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
        }

        .badge {
          font-family: 'Oswald', sans-serif;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          font-size: 0.85rem;
          margin-bottom: 2.5rem;
          color: var(--text-primary);
          opacity: 0.8;
          border-bottom: 2px solid var(--text-primary);
          padding-bottom: 0.5rem;
        }

        .hero-title {
          font-size: clamp(2rem, 6vw, 3.75rem);
          margin-bottom: 3rem;
          line-height: 1.2;
          max-width: 950px;
          font-weight: 700;
        }

        .cta-button {
          padding: 1.25rem 4rem;
          font-family: 'Oswald', sans-serif;
          font-size: 1.2rem;
          background: var(--text-primary);
          color: var(--bg-color);
          border: none;
          cursor: pointer;
          transition: var(--transition-fast);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }

        .cta-button:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 15px 30px rgba(0,0,0,0.15);
        }

        .cta-button.outline {
          background: transparent;
          border: 1.5px solid var(--text-primary);
          color: var(--text-primary);
          box-shadow: none;
        }

        .cta-button.outline:hover {
          background: var(--text-primary);
          color: var(--bg-color);
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          margin-bottom: 2rem;
          font-weight: 600;
        }

        .section-highlight {
          font-size: clamp(1.2rem, 3vw, 1.6rem);
          font-family: 'Oswald', sans-serif;
          line-height: 1.5;
          margin-bottom: 2rem;
          max-width: var(--max-width-text);
        }

        .section-intro {
          font-size: clamp(1.1rem, 2.5vw, 1.3rem);
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: var(--max-width-text);
        }

        .section-text {
          font-size: clamp(1rem, 2.2vw, 1.2rem);
          line-height: 1.7;
          color: var(--text-secondary);
          max-width: var(--max-width-text);
          margin-bottom: 1.5rem;
        }

        .mi-cliente-section,
        .mi-metodo-section,
        .ejemplos-section,
        .trabajos-section,
        .como-es-section {
          padding: var(--section-padding) 0;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
        }

        /* Carousel */
        .carousel {
          overflow: hidden;
          border: 1px solid var(--text-primary);
          border-radius: 4px;
        }

        .carousel-track {
          display: flex;
          transition: transform 0.6s ease;
        }

        .carousel-slide {
          flex: 0 0 100%;
          padding: clamp(2.5rem, 6vw, 4rem);
          min-height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.25rem;
        }

        .carousel-slide h3 {
          font-size: clamp(1.4rem, 3.5vw, 2rem);
          line-height: 1.2;
        }

        .carousel-slide p {
          font-size: clamp(1rem, 2.2vw, 1.15rem);
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .carousel-dots {
          display: flex;
          justify-content: center;
          gap: 0.6rem;
          padding: 1.5rem 0;
        }

        .carousel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: 1px solid var(--text-primary);
          background: transparent;
          cursor: pointer;
          padding: 0;
          transition: var(--transition-fast);
        }

        .carousel-dot.active {
          background: var(--text-primary);
          transform: scale(1.3);
        }

        /* Cases */
        .cases-list {
          display: flex;
          flex-direction: column;
          gap: 4rem;
        }

        .case-card h3 {
          font-size: clamp(1.4rem, 3.5vw, 2rem);
          margin-bottom: 1.5rem;
          line-height: 1.25;
        }

        .case-card p {
          font-size: clamp(1rem, 2.2vw, 1.15rem);
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          max-width: var(--max-width-text);
        }

        .siguiente-paso-section {
          padding: var(--section-padding) 0;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
        }

        .siguiente-paso-card {
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }

        .final-goal-title {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
        }

        .final-goal-text {
          font-size: clamp(1.1rem, 3vw, 1.5rem);
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: var(--max-width-text);
        }

        .closing-line {
          text-align: center;
          font-family: 'Oswald', sans-serif;
          font-size: clamp(1rem, 2.5vw, 1.3rem);
          letter-spacing: 0.03em;
          padding: 3rem 0 5rem;
          opacity: 0.75;
        }

        @media (max-width: 768px) {
          .home-content { padding: 0 1.5rem; }
          .hero { min-height: 70vh; }
          .hero-title { line-height: 1.25; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;

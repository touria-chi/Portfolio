import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()

  return (
    <>
      <style>{`
        .about { background: var(--surface); }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .about-visual {
          position: relative;
        }
        .about-card {
          background: var(--surface2);
          border: 1px solid var(--border);
          padding: 48px;
          position: relative;
        }
        .about-card::before {
          content: '';
          position: absolute;
          top: -2px; left: -2px;
          width: 60px; height: 60px;
          border-top: 2px solid var(--accent);
          border-left: 2px solid var(--accent);
        }
        .about-card::after {
          content: '';
          position: absolute;
          bottom: -2px; right: -2px;
          width: 60px; height: 60px;
          border-bottom: 2px solid var(--accent2);
          border-right: 2px solid var(--accent2);
        }
        .about-initials {
          font-family: var(--font-display);
          font-size: 120px;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 1px rgba(0,245,196,0.2);
          margin-bottom: 24px;
        }
        .about-location {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          letter-spacing: 0.2em;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .about-location::before {
          content: '📍';
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          margin-top: 40px;
        }
        .stat {
          background: var(--surface2);
          padding: 24px;
          text-align: center;
        }
        .stat-num {
          font-family: var(--font-display);
          font-size: 40px;
          color: var(--accent);
          line-height: 1;
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 4px;
        }
        .about-text h2 {
          margin-bottom: 24px;
        }
        .about-text p {
          color: var(--text-muted);
          margin-bottom: 20px;
          font-size: 16px;
        }
        .about-highlight {
          color: var(--accent);
          font-weight: 500;
        }
        .about-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 32px;
        }
        .about-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 6px 14px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .reveal-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .reveal-section.revealed {
          opacity: 1;
          transform: none;
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr; gap: 40px; }
        }
      `}</style>

      <section className="about" id="about">
        <div className="container reveal-section" ref={ref}>
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-card">
                <div className="about-initials">TC</div>
                <div className="about-location">Safi, Maroc</div>
              </div>
              <div className="stats-row">
                <div className="stat">
                  <div className="stat-num">5+</div>
                  <div className="stat-label">Projets</div>
                </div>
                <div className="stat">
                  <div className="stat-num">3</div>
                  <div className="stat-label">Certifs</div>
                </div>
                <div className="stat">
                  <div className="stat-num">3</div>
                  <div className="stat-label">Clubs</div>
                </div>
              </div>
            </div>

            <div className="about-text">
              <p className="section-label">À propos</p>
              <h2 className="section-title">QUI<br />SUIS-JE ?</h2>
              <p>
                Étudiante ingénieure en <span className="about-highlight">Génie Informatique & IA</span> à l'ENSA Safi, je construis des applications web robustes qui allient performance technique et expérience utilisateur soignée.
              </p>
              <p>
                Mon parcours mêle <span className="about-highlight">développement Fullstack</span>, intelligence artificielle (OpenCV, TensorFlow) et bonnes pratiques DevOps. Autonome, rigoureuse et passionnée de design UI/UX.
              </p>
              <p>
                Fondatrice du Club Multi Talents, trésorière du Club Byte Brigade — je m'épanouis autant dans la technique que dans l'humain.
              </p>
              <div className="about-tags">
                {['Scrum / Agile', 'UML & Merise', 'Architecture MVC', 'REST API', 'Git Flow'].map(t => (
                  <span className="about-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
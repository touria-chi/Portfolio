import { useScrollReveal } from '../hooks/useScrollReveal'
import { certifications } from '../data/portfolio'

const associations = [
  { role: 'Fondatrice & Vice-Présidente', org: 'Club Multi Talents • Safi', desc: 'Animation d\'ateliers de développement personnel et de créativité étudiante.' },
  { role: 'Trésorière', org: 'Club Byte Brigade • ENSA Safi', desc: 'Gestion financière et suivi budgétaire des projets techniques du club.' },
  { role: 'Membre Active', org: 'Club Speak Up • ENSA Safi', desc: 'Débats et prise de parole en public pour renforcer la communication.' },
]

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <>
      <style>{`
        .exp-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          margin-top: 64px;
        }
        .exp-block h3 {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.3em;
          color: var(--accent);
          text-transform: uppercase;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border);
        }
        .exp-item {
          padding: 24px 0;
          border-bottom: 1px solid var(--border);
          position: relative;
        }
        .exp-item::before {
          content: '';
          position: absolute;
          left: -24px; top: 50%;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--accent);
          transform: translateY(-50%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .exp-item:hover::before { opacity: 1; }
        .exp-role {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 4px;
          color: var(--text);
        }
        .exp-org {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent2);
          margin-bottom: 8px;
          letter-spacing: 0.08em;
        }
        .exp-desc {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .cert-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid var(--border);
        }
        .cert-icon {
          width: 36px; height: 36px;
          background: rgba(0,245,196,0.1);
          border: 1px solid rgba(0,245,196,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
        }
        .cert-name {
          font-size: 14px;
          color: var(--text);
          margin-bottom: 4px;
        }
        .cert-org {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .stage-card {
          grid-column: 1 / -1;
          background: var(--surface2);
          border: 1px solid var(--border);
          padding: 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .stage-card::before {
          content: 'OCP';
          position: absolute;
          right: 48px;
          font-family: var(--font-display);
          font-size: 80px;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.05);
        }
        .stage-year {
          font-family: var(--font-display);
          font-size: 64px;
          color: var(--accent);
          line-height: 1;
        }
        .stage-info h4 {
          font-family: var(--font-display);
          font-size: 28px;
          margin-bottom: 8px;
        }
        .stage-info p {
          font-size: 14px;
          color: var(--text-muted);
          max-width: 400px;
        }
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr; gap: 40px; }
          .stage-card { flex-direction: column; align-items: flex-start; gap: 16px; }
        }
      `}</style>

      <section id="experience">
        <div className="container reveal-section" ref={ref}>
          <p className="section-label">Parcours</p>
          <h2 className="section-title">EXPÉRIENCE<br />& PLUS</h2>

          <div className="exp-grid">
            {/* Stage */}
            <div className="stage-card">
              <div className="stage-year">2024</div>
              <div className="stage-info">
                <h4>Stage d'Observation</h4>
                <p>Groupe OCP • Safi — Gestion des incidents IT, suivi des tickets et découverte des bonnes pratiques en entreprise.</p>
              </div>
            </div>

            {/* Associations */}
            <div className="exp-block">
              <h3>Vie Associative</h3>
              {associations.map(a => (
                <div className="exp-item" key={a.role}>
                  <div className="exp-role">{a.role}</div>
                  <div className="exp-org">{a.org}</div>
                  <div className="exp-desc">{a.desc}</div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="exp-block">
              <h3>Certifications</h3>
              {certifications.map(c => (
                <div className="cert-item" key={c.name}>
                  <div className="cert-icon">🏅</div>
                  <div>
                    <div className="cert-name">{c.name}</div>
                    <div className="cert-org">{c.org}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
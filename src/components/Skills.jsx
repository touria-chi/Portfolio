import { useScrollReveal } from '../hooks/useScrollReveal'
import { skills } from '../data/portfolio'

const icons = {
  Backend: '⚙️',
  Frontend: '🎨',
  'Bases de données': '🗄️',
  'Outils & IA': '🤖',
}

const colors = {
  Backend: 'var(--accent)',
  Frontend: 'var(--accent2)',
  'Bases de données': 'var(--accent3)',
  'Outils & IA': '#f59e0b',
}

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <>
      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
          background: var(--border);
          margin-top: 64px;
        }
        .skill-category {
          background: var(--bg);
          padding: 48px;
          position: relative;
          overflow: hidden;
          transition: background 0.3s;
        }
        .skill-category:hover {
          background: var(--surface);
        }
        .skill-category::before {
          content: attr(data-icon);
          position: absolute;
          right: 24px; top: 24px;
          font-size: 32px;
          opacity: 0.15;
        }
        .skill-cat-name {
          font-family: var(--font-display);
          font-size: 32px;
          margin-bottom: 24px;
          transition: color 0.3s;
        }
        .skill-category:hover .skill-cat-name {
          color: var(--accent);
        }
        .skill-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .skill-pill {
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 8px 16px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          letter-spacing: 0.08em;
          position: relative;
          transition: all 0.3s;
          cursor: default;
        }
        .skill-pill:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: rgba(0,245,196,0.05);
        }
        .skill-accent-line {
          width: 40px; height: 3px;
          margin-bottom: 24px;
        }
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section id="skills">
        <div className="container reveal-section" ref={ref}>
          <p className="section-label">Compétences</p>
          <h2 className="section-title">MON<br />ARSENAL</h2>

          <div className="skills-grid">
            {Object.entries(skills).map(([cat, items]) => (
              <div className="skill-category" key={cat} data-icon={icons[cat]}>
                <div className="skill-accent-line" style={{ background: colors[cat] }} />
                <div className="skill-cat-name">{cat}</div>
                <div className="skill-pills">
                  {items.map(s => (
                    <span className="skill-pill" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
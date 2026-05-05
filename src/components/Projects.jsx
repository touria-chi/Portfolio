import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/portfolio'

export default function Projects() {
  const ref = useScrollReveal()
  const [hovered, setHovered] = useState(null)

  return (
    <>
      <style>{`
        .projects { background: var(--surface); }
        .projects-list {
          margin-top: 64px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          background: var(--border);
        }
        .project-item {
          background: var(--surface);
          padding: 40px 48px;
          display: grid;
          grid-template-columns: 80px 1fr auto;
          gap: 32px;
          align-items: center;
          transition: background 0.3s;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .project-item::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: var(--accent-color, var(--accent));
          transform: scaleY(0);
          transition: transform 0.3s;
        }
        .project-item:hover { background: var(--bg); }
        .project-item:hover::before { transform: scaleY(1); }
        .proj-num {
          font-family: var(--font-display);
          font-size: 56px;
          color: var(--border);
          line-height: 1;
          transition: color 0.3s;
        }
        .project-item:hover .proj-num {
          color: var(--accent-color, var(--accent));
        }
        .proj-emoji {
          font-size: 32px;
          position: absolute;
          right: 200px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .project-item:hover .proj-emoji { opacity: 1; }
        .proj-title {
          font-family: var(--font-display);
          font-size: 36px;
          line-height: 1;
          margin-bottom: 6px;
        }
        .proj-subtitle {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }
        .proj-desc {
          font-size: 14px;
          color: var(--text-muted);
          max-width: 520px;
          line-height: 1.6;
        }
        .proj-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 12px;
        }
        .proj-tag {
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 4px 10px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .proj-arrow {
          font-size: 24px;
          color: var(--text-muted);
          transition: all 0.3s;
          flex-shrink: 0;
        }
        .project-item:hover .proj-arrow {
          color: var(--accent);
          transform: translate(4px, -4px);
        }
        @media (max-width: 768px) {
          .project-item {
            grid-template-columns: 60px 1fr;
            padding: 24px;
          }
          .proj-arrow { display: none; }
          .proj-emoji { display: none; }
        }
      `}</style>

      <section className="projects" id="projects">
        <div className="container reveal-section" ref={ref}>
          <p className="section-label">Projets</p>
          <h2 className="section-title">CE QUE<br />J'AI CRÉÉ</h2>

          <div className="projects-list">
            {projects.map(p => (
              <div
                className="project-item"
                key={p.id}
                style={{ '--accent-color': p.color }}
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="proj-num">{p.id}</div>
                <div>
                  <div className="proj-emoji">{p.emoji}</div>
                  <div className="proj-title">{p.title}</div>
                  <div className="proj-subtitle">{p.subtitle}</div>
                  <div className="proj-desc">{p.description}</div>
                  <div className="proj-tags">
                    {p.tags.map(t => <span className="proj-tag" key={t}>{t}</span>)}
                  </div>
                </div>
                <div className="proj-arrow">↗</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
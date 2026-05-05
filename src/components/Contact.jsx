import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <>
      <style>{`
        .contact {
          background: var(--surface);
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .contact::before {
          content: 'CONTACT';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-display);
          font-size: clamp(80px, 18vw, 240px);
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.03);
          pointer-events: none;
          white-space: nowrap;
        }
        .contact-inner {
          position: relative;
          z-index: 1;
        }
        .contact-email {
          display: block;
          font-family: var(--font-display);
          font-size: clamp(24px, 4vw, 56px);
          color: var(--text);
          text-decoration: none;
          margin: 40px 0;
          letter-spacing: 0.02em;
          transition: color 0.3s;
        }
        .contact-email:hover { color: var(--accent); }
        .contact-links {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .contact-link {
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          text-decoration: none;
          padding: 14px 32px;
          border: 1px solid var(--border);
          transition: all 0.3s;
        }
        .contact-link:hover {
          border-color: var(--accent);
          color: var(--accent);
        }
        .contact-avail {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 40px;
          padding: 10px 20px;
          border: 1px solid rgba(0,245,196,0.2);
          background: rgba(0,245,196,0.04);
        }
        .avail-dot {
          width: 8px; height: 8px;
          background: var(--accent);
          border-radius: 50%;
          animation: blink 1.5s ease-in-out infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <section className="contact" id="contact">
        <div className="container contact-inner reveal-section" ref={ref}>
          <p className="section-label">Contact</p>
          <h2 className="section-title">TRAVAILLONS<br />ENSEMBLE</h2>

          <div className="contact-avail" style={{ margin: '40px auto', width: 'fit-content' }}>
            <span className="avail-dot" />
            Disponible pour un stage dès maintenant
          </div>

          <a href="mailto:tchiguer539@gmail.com" className="contact-email">
            tchiguer539@gmail.com
          </a>

          <div className="contact-links">
            <a href="tel:0655869387" className="contact-link">📞 0655 869 387</a>
            <a href="https://github.com/touria-chi" target="_blank" rel="noreferrer" className="contact-link">GitHub ↗</a>
            <a href="mailto:tchiguer539@gmail.com" className="contact-link">Envoyer un email</a>
          </div>
        </div>
      </section>
    </>
  )
}
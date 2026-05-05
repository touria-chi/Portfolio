export default function Footer() {
  return (
    <>
      <style>{`
        .footer {
          padding: 32px 0;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 24px;
          color: var(--text-muted);
        }
        .footer-logo span { color: var(--accent); }
        .footer-copy {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .footer-scroll {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.3s;
        }
        .footer-scroll:hover { color: var(--accent); }
        @media (max-width: 600px) {
          .footer { flex-direction: column; gap: 16px; text-align: center; }
        }
      `}</style>

      <footer>
        <div className="container footer">
          <div className="footer-logo">TC<span>.</span></div>
          <div className="footer-copy">© 2025 Touria Chiguer — All rights reserved</div>
          <button className="footer-scroll" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            ↑ RETOUR EN HAUT
          </button>
        </div>
      </footer>
    </>
  )
}
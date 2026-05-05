import { useEffect, useRef, useState } from 'react'

function useTypeWriter(texts, speed = 50) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => { setPause(false); setDeleting(true) }, 2000)
      return () => clearTimeout(t)
    }
    const current = texts[index]
    if (!deleting) {
      if (charIdx < current.length) {
        const t = setTimeout(() => {
          setText(current.slice(0, charIdx + 1))
          setCharIdx(c => c + 1)
        }, speed)
        return () => clearTimeout(t)
      } else { setPause(true) }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setText(current.slice(0, charIdx - 1))
          setCharIdx(c => c - 1)
        }, speed / 2)
        return () => clearTimeout(t)
      } else {
        setDeleting(false)
        setIndex(i => (i + 1) % texts.length)
      }
    }
  }, [charIdx, deleting, pause, index])

  return text
}

export default function Hero() {
  const canvasRef = useRef(null)
  const typedText = useTypeWriter(['> Développeuse Fullstack', '> Spring Boot & React.js', '> Ingénieure en IA', '> Créatrice de solutions web'])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
    }))

    let raf
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,245,196,${p.opacity})`
        ctx.fill()
        p.x += p.speedX
        p.y += p.speedY
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
      })
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <>
      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .hero-canvas {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-glow {
          position: absolute;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(0,245,196,0.08) 0%, transparent 70%);
          top: -100px; right: -100px;
          z-index: 0;
          animation: pulse 6s ease-in-out infinite;
        }
        .hero-glow2 {
          position: absolute;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(123,97,255,0.07) 0%, transparent 70%);
          bottom: 0; left: 200px;
          z-index: 0;
          animation: pulse 8s ease-in-out infinite reverse;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          padding-top: 120px;
        }
        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.2em;
          color: var(--accent);
          text-transform: uppercase;
          margin-bottom: 32px;
          padding: 8px 16px;
          border: 1px solid rgba(0,245,196,0.3);
          background: rgba(0,245,196,0.05);
        }
        .hero-tag::before {
          content: '';
          width: 6px; height: 6px;
          background: var(--accent);
          border-radius: 50%;
          animation: blink 1.5s ease-in-out infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1s step-end infinite;
          margin-left: 2px;
        }

        .hero-name {
          font-family: var(--font-display);
          font-size: clamp(72px, 12vw, 180px);
          line-height: 0.85;
          letter-spacing: 0.02em;
          margin-bottom: 16px;
          animation: slideUp 0.9s ease forwards;
          opacity: 0;
          transform: translateY(40px);
        }
        .hero-name .line2 {
          color: transparent;
          -webkit-text-stroke: 1px rgba(232,232,240,0.3);
        }
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-type {
          font-family: var(--font-mono);
          font-size: clamp(14px, 2vw, 20px);
          color: var(--accent2);
          margin-bottom: 32px;
          min-height: 30px;
          animation: slideUp 0.9s 0.3s ease forwards;
          opacity: 0;
          transform: translateY(40px);
        }
        .hero-desc {
          max-width: 520px;
          font-size: 16px;
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: 48px;
          animation: slideUp 0.9s 0.5s ease forwards;
          opacity: 0;
          transform: translateY(40px);
        }
        .hero-btns {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          animation: slideUp 0.9s 0.7s ease forwards;
          opacity: 0;
          transform: translateY(40px);
        }
        .btn-primary {
          padding: 16px 40px;
          background: var(--accent);
          color: var(--bg);
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.1em;
          text-decoration: none;
          font-weight: 700;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--accent2);
          transform: translateX(-100%);
          transition: transform 0.3s;
        }
        .btn-primary:hover::before { transform: translateX(0); }
        .btn-primary span { position: relative; z-index: 1; }
        .btn-secondary {
          padding: 16px 40px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.1em;
          text-decoration: none;
          transition: all 0.3s;
        }
        .btn-secondary:hover {
          border-color: var(--text-muted);
          color: var(--text);
        }
        .hero-scroll {
          position: absolute;
          bottom: 40px; left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          animation: fadeIn 1s 1.2s ease forwards;
          opacity: 0;
        }
        @keyframes fadeIn { to { opacity: 1; } }
        .scroll-line {
          width: 1px; height: 60px;
          background: linear-gradient(to bottom, var(--accent), transparent);
          animation: scrollAnim 2s ease-in-out infinite;
        }
        @keyframes scrollAnim {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        .hero-badge {
          position: absolute;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: fadeIn 1s 1s ease forwards;
          opacity: 0;
        }
        .badge-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }
        .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--accent);
          flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .hero-badge { display: none; }
        }
      `}</style>

      <section className="hero" id="home">
        <canvas className="hero-canvas" ref={canvasRef} />
        <div className="hero-glow" />
        <div className="hero-glow2" />

        <div className="hero-content">
          <div className="hero-tag">Disponible pour un stage</div>

          <h1 className="hero-name">
            TOURIA<br />
            <span className="line2">CHIGUER</span>
          </h1>

          <div className="hero-type">
            <span>{typedText}<span className="cursor-blink">|</span></span>
          </div>

          <p className="hero-desc">
            Étudiante ingénieure à l'ENSA Safi, je conçois des applications web
            performantes et intelligentes. Passionnée par l'architecture logicielle,
            l'IA et le design d'expérience utilisateur.
          </p>

          <div className="hero-btns">
            <a href="#projects" className="btn-primary">
              <span>Voir mes projets</span>
            </a>
            <a href="https://github.com/touria-chi" target="_blank" rel="noreferrer" className="btn-secondary">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="hero-badge">
          {['Java Spring Boot', 'React.js', 'Vue.js', 'OpenCV / TensorFlow', 'Docker'].map(s => (
            <div className="badge-item" key={s}>
              <span className="badge-dot" />
              {s}
            </div>
          ))}
        </div>

        <div className="hero-scroll">
          <div className="scroll-line" />
          SCROLL
        </div>
      </section>
    </>
  )
}
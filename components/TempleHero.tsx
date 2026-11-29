'use client';

import { useEffect, useRef } from 'react';

export default function TempleHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, visible: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    type P = {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; type: number;
      rotation: number; rotSpeed: number;
    };

    const particles: P[] = [];
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
        size: Math.random() * 18 + 10,
        opacity: Math.random() * 0.25 + 0.08,
        type: i % 4,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
      });
    }

    const drawOm = (x: number, y: number, size: number, o: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.font = `${size}px "Noto Sans Devanagari", Arial`;
      ctx.fillStyle = `rgba(255,153,51,${o})`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ॐ', 0, 0);
      ctx.restore();
    };

    const drawDiya = (x: number, y: number, size: number, o: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.6, size * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,69,19,${o})`;
      ctx.fill();
      const g = ctx.createRadialGradient(0, -size * 0.3, 0, 0, -size * 0.3, size * 0.5);
      g.addColorStop(0, `rgba(255,255,120,${o})`);
      g.addColorStop(0.5, `rgba(255,165,0,${o})`);
      g.addColorStop(1, 'rgba(255,69,0,0)');
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.3, size * 0.4, size * 0.7, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    };

    const drawLotus = (x: number, y: number, size: number, o: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i / 8) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.5, size * 0.3, size * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,182,193,${o})`;
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,215,0,${o})`;
      ctx.fill();
      ctx.restore();
    };

    const drawBell = (x: number, y: number, size: number, o: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(-size * 0.4, -size * 0.3);
      ctx.lineTo(-size * 0.5, size * 0.4);
      ctx.quadraticCurveTo(0, size * 0.6, size * 0.5, size * 0.4);
      ctx.lineTo(size * 0.4, -size * 0.3);
      ctx.closePath();
      ctx.fillStyle = `rgba(218,165,32,${o})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, size * 0.5, size * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,69,19,${o})`;
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const m = mouseRef.current;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        if (m.visible) {
          const dx = m.x - p.x;
          const dy = m.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 40000) {
            p.vx += dx * 0.00004;
            p.vy += dy * 0.00004;
          }
        }

        // gentle velocity clamp so particles don't run away
        p.vx *= 0.999;
        p.vy *= 0.999;

        if (p.type === 0) drawOm(p.x, p.y, p.size, p.opacity, p.rotation);
        else if (p.type === 1) drawDiya(p.x, p.y, p.size, p.opacity);
        else if (p.type === 2) drawLotus(p.x, p.y, p.size, p.opacity, p.rotation);
        else drawBell(p.x, p.y, p.size, p.opacity);
      }

      raf = requestAnimationFrame(animate);
    };

    if (!reduce) raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Cursor + pointer tracking (no state, no re-render)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, visible: true };
      const t = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      if (cursorDotRef.current) cursorDotRef.current.style.transform = t;
      if (cursorRingRef.current) cursorRingRef.current.style.transform = t;
    };
    const onLeave = () => { mouseRef.current.visible = false; };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Boot animation
  useEffect(() => {
    const boot = document.getElementById('temple-boot');
    if (!boot) return;
    const box = boot.querySelector('.boot-box');
    if (!box) return;

    const lines = [
      '$ प्रणाम... मंदिर प्रणाली प्रारंभ हो रही है',
      '$ ॐ भूर्भुवः स्वः...',
      '$ देवता आवाहन पूर्ण',
      '$ घंटी-शंख-ध्वनि संचालित',
      '$ दर्शन पथ खुल रहा है...',
    ];
    let i = 0;
    const timers: number[] = [];
    const next = () => {
      if (i >= lines.length) {
        timers.push(window.setTimeout(() => boot.classList.add('hidden'), 500));
        return;
      }
      const div = document.createElement('div');
      div.className = 'line';
      div.textContent = lines[i];
      box.insertBefore(div, box.querySelector('.cursor-blink'));
      requestAnimationFrame(() => { div.style.opacity = '1'; });
      i++;
      timers.push(window.setTimeout(next, i === lines.length ? 600 : 400));
    };
    next();

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <canvas id="temple-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-dot" ref={cursorDotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={cursorRingRef} aria-hidden="true" />

      <div id="temple-boot">
        <div className="boot-box mono">
          <span className="cursor-blink"></span>
        </div>
      </div>

      <header className="temple-header">
        <nav>
          <div className="logo mono">
            <strong>मंदिर दर्शन</strong>
            <span className="nav-welcome">स्वागतम्</span>
          </div>
          <ul className="nav-links" id="temple-nav-links">
            <li><a href="#temples">मंदिर</a></li>
            <li><a href="#mantras">मंत्र</a></li>
            <li><a href="#aarti">आरती</a></li>
            <li><a href="#meditation">ध्यान</a></li>
            <li><a href="#about">परिचय</a></li>
            <li><a href="#contact">संपर्क</a></li>
          </ul>
          <div className="nav-actions">
            <button className="theme-toggle" id="temple-theme-toggle" aria-label="थीम बदलें" title="थीम बदलें">
              <svg className="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
              <svg className="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </button>
            <button className="nav-toggle" id="temple-nav-toggle" aria-label="मेनू">&#9776;</button>
          </div>
        </nav>
      </header>

      <section className="temple-identity">
        <div className="wrap identity-grid">
          <div>
            <div className="terminal glass">
              <div className="bar"><span className="dot"></span><span className="dot"></span><span className="dot"></span></div>
              <div className="row">$ <span className="k">whoami</span></div>
              <div className="row">&gt; <span className="v" id="term-name">श्री मंदिर दर्शन</span></div>
              <div className="row">$ <span className="k">location</span></div>
              <div className="row">&gt; <span className="v" id="term-location">सर्वत्र व्याप्त, ऑनलाइन उपलब्ध</span></div>
              <div className="row">$ <span className="k">mantra</span></div>
              <div className="row">&gt; <span className="v" id="term-mantra">ॐ नमः शिवाय</span></div>
              <div className="row status"><span className="live-dot"></span>&gt; <span id="term-status">दर्शन हेतु उपलब्ध</span></div>
            </div>
            <h1 id="hero-name" className="reveal">श्री मंदिर दर्शन</h1>
            <div className="role-line mono reveal" id="role-line"></div>
            <p className="lede reveal" id="hero-lede">प्राचीन आध्यात्मिकता और आधुनिक तकनीक का संगम - आपके घर से मंदिर के दर्शन</p>
            <div className="btn-row">
              <a href="#temples" className="btn primary">मंदिर दर्शन प्रारंभ करें</a>
              <a href="#mantras" className="btn outline">मंत्र ध्यान</a>
              <a href="#aarti" className="btn ghost">आरती समय</a>
            </div>

            <div className="hero-stats" id="hero-stats" aria-label="मंदिर आंकड़े">
              <div className="stat-item glass reveal">
                <div className="stat-value mono" data-target="12" data-suffix="">0</div>
                <div className="stat-label">ज्योतिर्लिंग</div>
              </div>
              <div className="stat-item glass reveal">
                <div className="stat-value mono" data-target="51" data-suffix="">0</div>
                <div className="stat-label">शक्तिपीठ</div>
              </div>
              <div className="stat-item glass reveal">
                <div className="stat-value mono" data-target="108" data-suffix="">0</div>
                <div className="stat-label">पवित्र मंत्र</div>
              </div>
              <div className="stat-item glass reveal">
                <div className="stat-value mono" data-target="24" data-suffix="/7">0</div>
                <div className="stat-label">दर्शन उपलब्ध</div>
              </div>
            </div>
          </div>
          <div className="photo-frame glass reveal">
            <span className="corner tl"></span><span className="corner br"></span>
            <img
              id="hero-photo"
              src="https://picsum.photos/seed/temple-hero/600/800"
              alt="श्री मंदिर दर्शन"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
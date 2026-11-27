/* ---------------- BACKGROUND NETWORK CANVAS (Enhanced) ---------------- */
function initNetwork() {
  const canvas = document.getElementById("net-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, points, mouse = { x: -9999, y: -9999 }, mouseRadius = 180;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const baseCount = Math.min(90, Math.floor((w * h) / 18000));
    points = Array.from({ length: baseCount }, (_, i) => {
      const angle = (i / baseCount) * Math.PI * 2;
      const radius = Math.min(w, h) * 0.3 * (0.5 + Math.random() * 0.5);
      return {
        x: w / 2 + Math.cos(angle) * radius,
        y: h / 2 + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        baseX: w / 2 + Math.cos(angle) * radius,
        baseY: h / 2 + Math.sin(angle) * radius,
        radius: 1.2 + Math.random() * 1.8,
        hue: 160 + Math.random() * 40,
        opacity: 0.3 + Math.random() * 0.4,
        speed: 0.008 + Math.random() * 0.015,
        angle: angle,
        orbitRadius: radius,
        orbitSpeed: 0.0005 + Math.random() * 0.001,
        isOrbiting: Math.random() > 0.6
      };
    });
  }

  function tick() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(tick);
      return;
    }

    const canvasRgb = getComputedStyle(document.documentElement).getPropertyValue("--canvas-rgb").trim() || "0, 212, 170";
    ctx.clearRect(0, 0, w, h);

    // Draw connections first
    for (let a = 0; a < points.length; a++) {
      for (let b = a + 1; b < points.length; b++) {
        const dx = points[a].x - points[b].x;
        const dy = points[a].y - points[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 160;

        if (dist < maxDist) {
          const opacity = 0.08 * (1 - dist / maxDist);
          const gradient = ctx.createLinearGradient(points[a].x, points[a].y, points[b].x, points[b].y);
          gradient.addColorStop(0, `rgba(${canvasRgb}, ${opacity})`);
          gradient.addColorStop(1, `rgba(124, 92, 255, ${opacity * 0.5})`);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(points[a].x, points[a].y);
          ctx.lineTo(points[b].x, points[b].y);
          ctx.stroke();
        }
      }
    }

    // Update and draw points
    for (const p of points) {
      // Mouse interaction
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouseRadius && dist > 0) {
        const force = (mouseRadius - dist) / mouseRadius * 0.8;
        p.vx -= (dx / dist) * force;
        p.vy -= (dy / dist) * force;
      }

      // Orbital motion
      if (p.isOrbiting) {
        p.angle += p.orbitSpeed;
        const targetX = w / 2 + Math.cos(p.angle) * p.orbitRadius;
        const targetY = h / 2 + Math.sin(p.angle) * p.orbitRadius;
        p.vx += (targetX - p.x) * 0.002;
        p.vy += (targetY - p.y) * 0.002;
      } else {
        // Return to base position gently
        p.vx += (p.baseX - p.x) * 0.0005;
        p.vy += (p.baseY - p.y) * 0.0005;
      }

      // Apply velocity with damping
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.x += p.vx;
      p.y += p.vy;

      // Boundary wrap with soft edges
      if (p.x < -50) p.x = w + 50;
      if (p.x > w + 50) p.x = -50;
      if (p.y < -50) p.y = h + 50;
      if (p.y > h + 50) p.y = -50;

      // Draw point with glow
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
      gradient.addColorStop(0, `rgba(${canvasRgb}, ${p.opacity})`);
      gradient.addColorStop(0.5, `rgba(${canvasRgb}, ${p.opacity * 0.3})`);
      gradient.addColorStop(1, `rgba(${canvasRgb}, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
      ctx.fill();

      // Core dot
      ctx.fillStyle = `rgba(${canvasRgb}, ${p.opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("resize", resize);
  resize();
  tick();
}

/* ---------------- CUSTOM CURSOR (Enhanced) ---------------- */
function initCursor() {
  if (window.matchMedia("(max-width: 720px)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  let rx = 0, ry = 0, mx = 0, my = 0;
  let trail = [];

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";

    // Add to trail
    trail.push({ x: mx, y: my, life: 1 });
    if (trail.length > 8) trail.shift();
  });

  (function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";

    // Update trail
    trail.forEach((t, i) => {
      t.life -= 0.15;
      if (t.life <= 0) trail.splice(i, 1);
    });

    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("a, button, .glass, input, .skill-chip, .project-card, .writing-card, .cert-card, .social-card, .stat-item").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      ring.classList.add("hover");
      dot.style.transform = "scale(1.5)";
    });
    el.addEventListener("mouseleave", () => {
      ring.classList.remove("hover");
      dot.style.transform = "scale(1)";
    });
  });
}

/* ---------------- SCROLL PROGRESS INDICATOR ---------------- */
function initScrollProgress() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent-2));
    z-index: 9999;
    transform-origin: left;
    transform: scaleX(0);
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    progressBar.style.transform = `scaleX(${progress})`;
  });
}

/* ---------------- PAGE REVEAL ANIMATIONS ---------------- */
function initPageReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Staggered reveal for sections
  const sections = document.querySelectorAll("section:not(.identity)");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "sectionReveal 0.8s ease forwards";
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    section.style.opacity = "0";
    sectionObserver.observe(section);
  });

  // Add keyframes dynamically
  const style = document.createElement("style");
  style.textContent = `
    @keyframes sectionReveal {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes floatIn {
      0% { opacity: 0; transform: translateY(20px) scale(0.95); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }

    .section-tag {
      animation: floatIn 0.6s ease backwards;
    }

    .section-title {
      animation: floatIn 0.6s ease 0.1s backwards;
    }
  `;
  document.head.appendChild(style);
}

/* ---------------- TEXT REVEAL ANIMATION ---------------- */
function initTextReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const textElements = document.querySelectorAll(".lede, .about-grid p, .project-card p, .writing-desc, .contact-panel p");

  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.revealed) return;
        el.dataset.revealed = "true";

        const text = el.textContent;
        el.innerHTML = "";
        el.style.opacity = "1";

        const words = text.split(" ");
        words.forEach((word, i) => {
          const span = document.createElement("span");
          span.textContent = word + " ";
          span.style.cssText = `
            display: inline-block;
            opacity: 0;
            transform: translateY(100%);
            animation: wordReveal 0.6s ease forwards;
            animation-delay: ${i * 0.03}s;
          `;
          el.appendChild(span);
        });

        textObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  textElements.forEach(el => textObserver.observe(el));

  // Add keyframes
  const style = document.createElement("style");
  style.textContent = `
    @keyframes wordReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
}

/* ---------------- PARALLAX SCROLL EFFECTS ---------------- */
function initParallaxScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const parallaxElements = document.querySelectorAll(".photo-frame, .activity-card, .contact-panel");

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elementTop = rect.top + window.pageYOffset;
      const elementHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Check if element is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / (windowHeight + elementHeight);
        const translateY = (progress - 0.5) * 40;

        if (el.classList.contains("photo-frame")) {
          el.style.transform = `translateY(${translateY * 0.3}px)`;
        } else if (el.classList.contains("activity-card")) {
          el.style.transform = `translateY(${translateY * 0.2}px)`;
        } else if (el.classList.contains("contact-panel")) {
          el.style.transform = `translateY(${translateY * 0.15}px)`;
        }
      }
    });
  });
}

/* ---------------- INTERACTIVE PARTICLES ON CLICK ---------------- */
function initClickParticles() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.addEventListener("click", (e) => {
    // Don't create particles on interactive elements
    if (e.target.closest("a, button, input, .feature-modal")) return;

    createClickBurst(e.clientX, e.clientY);
  });

  function createClickBurst(x, y) {
    const colors = ["var(--accent)", "var(--accent-2)", "var(--accent-3)"];
    const particleCount = 12;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      const angle = (i / particleCount) * Math.PI * 2;
      const velocity = 2 + Math.random() * 3;
      const size = 4 + Math.random() * 6;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const life = 0.8 + Math.random() * 0.4;

      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        animation: particleBurst ${life}s ease-out forwards;
        --angle: ${angle};
        --velocity: ${velocity * 50}px;
      `;

      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), life * 1000);
    }
  }

  // Add particle animation keyframes
  const style = document.createElement("style");
  style.textContent = `
    @keyframes particleBurst {
      0% {
        opacity: 1;
        transform: translate(-50%, -50%) translate(var(--angle), 0) scale(1);
      }
      100% {
        opacity: 0;
        transform: translate(-50%, -50%) translate(calc(cos(var(--angle)) * var(--velocity)), calc(sin(var(--angle)) * var(--velocity))) scale(0);
      }
    }
  `;
  document.head.appendChild(style);
}

/* ---------------- TYPING ANIMATION FOR HERO ROLE ---------------- */
function initHeroTyping() {
  const roleLine = document.getElementById("role-line");
  if (!roleLine) return;

  const roles = [
    "Self-Taught Developer & Digital Creator",
    "AI Tinkerer & Prompt Engineer",
    "Class 11 Student Building Real Software",
    "Content Creator & Video Editor",
    "Open Source Contributor"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 60;

  function type() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      roleLine.textContent = roles[roleIndex];
      return;
    }

    const currentRole = roles[roleIndex];
    const displayed = currentRole.slice(0, charIndex);
    roleLine.textContent = displayed + (charIndex % 2 === 0 && !isDeleting ? "|" : "");

    if (!isDeleting) {
      if (charIndex < currentRole.length) {
        charIndex++;
        typingSpeed = 50 + Math.random() * 30;
      } else {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
      }
    } else {
      if (charIndex > 0) {
        charIndex--;
        typingSpeed = 30;
      } else {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before next
      }
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ---------------- MAGNETIC BUTTONS ENHANCED ---------------- */
function initMagneticElements() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const magneticElements = document.querySelectorAll(
    ".btn.primary, .theme-toggle, .photo-frame, .skill-chip, .project-card, .writing-card"
  );

  magneticElements.forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * (el.classList.contains("photo-frame") ? 0.08 : 0.12);
      const deltaY = (e.clientY - centerY) * (el.classList.contains("photo-frame") ? 0.08 : 0.12);

      if (el.classList.contains("photo-frame")) {
        el.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.01)`;
      } else if (el.classList.contains("project-card") || el.classList.contains("writing-card")) {
        el.style.transform = `translate(${deltaX}px, ${deltaY}px) translateY(-4px)`;
      } else {
        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      }
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
      el.style.transition = "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      setTimeout(() => { el.style.transition = ""; }, 400);
    });
  });
}

/* ---------------- COUNTER ANIMATION WITH EASING ---------------- */
function initAdvancedCounters() {
  const counters = document.querySelectorAll(".stat-value[data-target]");
  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = "true";
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const duration = prefersReducedMotion ? 0 : 2000;
    const startTime = performance.now();

    function animate(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Elastic ease out
      const eased = 1 - Math.pow(2, -10 * progress) * Math.cos(progress * Math.PI * 2);
      const current = Math.floor(target * eased);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = target + suffix;
        // Add celebration sparkle
        el.style.animation = "counterPop 0.5s ease";
      }
    }

    requestAnimationFrame(animate);
  }

  // Add counter pop animation
  const style = document.createElement("style");
  style.textContent = `
    @keyframes counterPop {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); color: var(--accent-2); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);
}

/* ---------------- BOOTSTRAP ALL MOTION ---------------- */
function initAllMotion() {
  initScrollProgress();
  initPageReveal();
  initTextReveal();
  initParallaxScroll();
  initClickParticles();
  initHeroTyping();
  initMagneticElements();
  initAdvancedCounters();
}

// Export for main.js
window.initAllMotion = initAllMotion;
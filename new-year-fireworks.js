(() => {
  'use strict';

  // One shared celebration window, including visitors who arrive after midnight.
  const startsAt = Date.parse('2027-01-01T00:00:00+05:00');
  const endsAt = Date.parse('2027-01-03T00:00:00+05:00');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#ffca66', '#ff746d', '#75ddc8', '#e2b7ff', '#fff1be'];
  let canvas = null;
  let context = null;
  let frame = 0;
  let boundaryTimer = 0;
  let lastFrame = 0;
  let nextBurst = 0;
  let width = 0;
  let height = 0;
  let particles = [];
  let burstNumber = 0;

  function inWindow() {
    const now = Date.now();
    return now >= startsAt && now < endsAt;
  }

  function stop() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    particles = [];
    if (canvas) canvas.remove();
    canvas = null;
    context = null;
  }

  function resize() {
    if (!canvas || !context) return;
    width = window.innerWidth;
    height = window.innerHeight;
    if (particles.length > (width < 600 ? 220 : 400)) {
      particles.length = width < 600 ? 220 : 400;
    }
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.lineCap = 'round';
  }

  function burst() {
    const mobile = width < 600;
    const cap = mobile ? 220 : 400;
    const count = Math.min(mobile ? 38 : 60, cap - particles.length);
    if (count <= 0) return;
    // Alternate sides, with occasional central bursts; keep the lower page clear.
    const lane = burstNumber++ % 5;
    const xFraction = lane === 4 ? 0.5 : lane % 2 ? 0.76 : 0.24;
    const x = width * (xFraction + (Math.random() - 0.5) * 0.15);
    const y = height * (0.14 + Math.random() * 0.36);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const radius = Math.min(width * 0.25, height * 0.2, 165);
    const phase = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const angle = phase + (Math.PI * 2 * i) / count;
      const speed = radius * (0.65 + Math.random() * 0.55);
      const life = 1.4 + Math.random() * 1.1;
      particles.push({
        x, y, previousX: x, previousY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life, remaining: life,
        size: mobile ? 1.3 : 1.6,
        color
      });
    }
  }

  function draw(timestamp) {
    frame = 0;
    if (!inWindow() || document.hidden || motion.matches) {
      sync();
      return;
    }
    if (!context || !canvas) return;
    // 30 fps is sufficient for gentle streaks and lighter on mobile batteries.
    if (lastFrame && timestamp - lastFrame < 1000 / 30) {
      frame = window.requestAnimationFrame(draw);
      return;
    }
    const elapsed = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.06) : 1 / 30;
    lastFrame = timestamp;
    if (timestamp >= nextBurst) {
      burst();
      nextBurst = timestamp + (width < 600 ? 650 : 440) + Math.random() * 160;
    }
    context.clearRect(0, 0, width, height);
    const drag = Math.exp(-0.6 * elapsed);
    const gravity = Math.min(height * 0.07, 55);
    let alive = 0;
    for (const particle of particles) {
      particle.remaining -= elapsed;
      if (particle.remaining <= 0) continue;
      particle.previousX = particle.x;
      particle.previousY = particle.y;
      particle.vx *= drag;
      particle.vy = particle.vy * drag + gravity * elapsed;
      particle.x += particle.vx * elapsed;
      particle.y += particle.vy * elapsed;
      const fade = particle.remaining / particle.life;
      context.globalAlpha = Math.min(0.8, fade * 1.1);
      context.strokeStyle = particle.color;
      context.lineWidth = particle.size * (0.55 + fade * 0.45);
      context.beginPath();
      context.moveTo(particle.previousX, particle.previousY);
      context.lineTo(particle.x, particle.y);
      context.stroke();
      particles[alive++] = particle;
    }
    particles.length = alive;
    context.globalAlpha = 1;
    frame = window.requestAnimationFrame(draw);
  }

  function start() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.id = 'new-year-fireworks';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:20;display:block;background:transparent;';
    context = canvas.getContext('2d');
    if (!context) {
      canvas = null;
      return;
    }
    document.body.append(canvas);
    resize();
    nextBurst = 0;
    frame = window.requestAnimationFrame(draw);
  }

  function sync() {
    window.clearTimeout(boundaryTimer);
    boundaryTimer = 0;
    const now = Date.now();
    if (now < startsAt) {
      stop();
      boundaryTimer = window.setTimeout(sync, Math.min(startsAt - now, 2147483647));
      return;
    }
    if (now >= endsAt) {
      stop();
      return;
    }
    if (document.hidden || motion.matches) stop();
    else start();
    boundaryTimer = window.setTimeout(sync, endsAt - now);
  }

  window.addEventListener('resize', resize, {passive: true});
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => {
    window.clearTimeout(boundaryTimer);
    stop();
  });
  window.addEventListener('pageshow', sync);
  motion.addEventListener('change', sync);
  sync();
})();

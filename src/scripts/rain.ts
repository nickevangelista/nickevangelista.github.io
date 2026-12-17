interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export function initRain(canvas: HTMLCanvasElement, heroEl: HTMLElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dpr = 1;
  let width = 1;
  let height = 1;
  let drops: Drop[] = [];
  let rafId = 0;
  let lastTime = 0;
  let inView = true;
  let docVisible = !document.hidden;

  function size(): void {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  function seedDrops(): void {
    const count = Math.max(60, Math.min(220, Math.round((width * height) / 15000)));
    drops = [];
    for (let i = 0; i < count; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 14 + Math.random() * 22,
        speed: 5 + Math.random() * 7,
      });
    }
  }

  function draw(): void {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(200, 200, 196, 0.26)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const d of drops) {
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 2, d.y + d.len);
    }
    ctx.stroke();
  }

  function stop(): void {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function tick(now: number): void {
    const dt = Math.min(50, now - lastTime) / 16.67;
    lastTime = now;

    for (const d of drops) {
      d.y += d.speed * dt;
      d.x -= 0.5 * dt;
      if (d.y > height) {
        d.y = -d.len;
        d.x = Math.random() * (width + 40);
      }
    }

    draw();
    rafId = requestAnimationFrame(tick);
  }

  function updateRunState(): void {
    stop();
    if (mq.matches) {
      draw();
      return;
    }
    if (!inView || !docVisible) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function handleResize(): void {
    const prevCount = drops.length;
    size();
    const targetCount = Math.max(60, Math.min(220, Math.round((width * height) / 15000)));
    if (prevCount === 0 || Math.abs(targetCount - prevCount) > 12) {
      seedDrops();
    }
    if (mq.matches) {
      draw();
    }
  }

  function handleVisibility(): void {
    docVisible = !document.hidden;
    updateRunState();
  }

  function handleMotionChange(): void {
    updateRunState();
  }

  size();
  seedDrops();
  updateRunState();

  let ro: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(handleResize);
    ro.observe(canvas);
  } else {
    window.addEventListener('resize', handleResize);
  }

  let io: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        updateRunState();
      },
      { threshold: 0 },
    );
    io.observe(heroEl);
  }

  document.addEventListener('visibilitychange', handleVisibility);
  mq.addEventListener('change', handleMotionChange);

  return () => {
    stop();
    if (ro) ro.disconnect();
    else window.removeEventListener('resize', handleResize);
    if (io) io.disconnect();
    document.removeEventListener('visibilitychange', handleVisibility);
    mq.removeEventListener('change', handleMotionChange);
  };
}

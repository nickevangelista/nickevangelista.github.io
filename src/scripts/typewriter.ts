/** Return the typewriter pause in milliseconds after `prev` and before `next`. */
export function typingDelay(prev: string, next: string, endOfLine: boolean): number {
  if (endOfLine) return 750;
  if (prev === ' ' && next === ' ') return 8;
  if (prev === ',') return 480;
  if (prev === '.') return next === '.' ? 420 : 340;
  return Math.floor(45 + Math.random() * 71);
}

export function formatCurrentDate(date: Date = new Date()): string {
  const day = date.getDate();
  const mod100 = day % 100;
  const suffix =
    mod100 >= 11 && mod100 <= 13
      ? 'th'
      : day % 10 === 1
        ? 'st'
        : day % 10 === 2
          ? 'nd'
          : day % 10 === 3
            ? 'rd'
            : 'th';

  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const month = date.toLocaleDateString('en-US', { month: 'long' });
  return `${weekday}, ${month} ${day}${suffix}.`;
}

export function letterBody(): string[] {
  return [
    '',
    '',
    'In my restless dreams,',
    'I see my path...',
    '',
    'A summit I have not reached yet,',
    'and the people I will climb it with.',
    '',
    'If you are one of them, write back.',
    '',
    '',
    '— Nícolas Evangelista'.padStart(42),
    '',
  ];
}

export function letterText(k: number, typing: boolean): string {
  const W = 48;
  const out = [
    ' .' + '-'.repeat(W) + '.',
    ' |' + ' '.repeat(W - 6) + '[NE]' + '  |',
  ];
  let left = k;
  let cursorPlaced = false;
  for (const l of letterBody()) {
    let s = l.slice(0, Math.max(0, left));
    left -= l.length;
    if (typing && !cursorPlaced && s.length < l.length) {
      s += '_';
      cursorPlaced = true;
    }
    out.push(' |   ' + s.padEnd(W - 3) + '|');
  }
  out.push(' |' + ' '.repeat(W) + '|');
  out.push(" '" + '-'.repeat(W) + "'");
  return out.join('\n');
}

export function initDateTypewriter(
  containerEl: HTMLElement,
  typedEl: HTMLElement,
): () => void {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const full = formatCurrentDate();
  containerEl.setAttribute('aria-label', full);

  let timerId: number | undefined;
  let done = false;

  function clear(): void {
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      timerId = undefined;
    }
  }

  function showImmediate(): void {
    clear();
    typedEl.textContent = full;
    done = true;
  }

  function start(): void {
    clear();
    if (mq.matches) {
      showImmediate();
      return;
    }
    if (done) return;

    let i = 0;
    typedEl.textContent = '';

    const step = (): void => {
      i += 1;
      typedEl.textContent = full.slice(0, i);
      if (i >= full.length) {
        done = true;
        return;
      }
      const prev = full[i - 1] ?? '';
      const next = full[i] ?? '';
      const wait = typingDelay(prev, next, false);
      timerId = window.setTimeout(step, wait);
    };

    timerId = window.setTimeout(step, 1400);
  }

  function onMotionChange(): void {
    if (mq.matches) {
      showImmediate();
    } else if (!done) {
      start();
    }
  }

  start();
  mq.addEventListener('change', onMotionChange);

  return () => {
    clear();
    mq.removeEventListener('change', onMotionChange);
  };
}

export function initLetterTypewriter(
  wrapperEl: HTMLElement,
  preEl: HTMLPreElement,
): () => void {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const body = letterBody();
  const flat = body.join('');
  const total = flat.length;
  const ends = new Set<number>();
  let acc = 0;
  for (const line of body) {
    acc += line.length;
    if (line.length > 0) ends.add(acc);
  }

  let timerId: number | undefined;
  let io: IntersectionObserver | null = null;
  let started = false;
  let done = false;

  function clear(): void {
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      timerId = undefined;
    }
  }

  function showImmediate(): void {
    clear();
    if (io) {
      io.disconnect();
      io = null;
    }
    preEl.textContent = letterText(total, false);
    started = true;
    done = true;
  }

  function startTyping(): void {
    if (started) return;
    started = true;
    clear();

    let k = 0;
    preEl.textContent = letterText(0, true);

    const step = (): void => {
      k += 1;
      if (k >= total) {
        preEl.textContent = letterText(total, false);
        done = true;
        return;
      }
      preEl.textContent = letterText(k, true);
      const prev = flat[k - 1] ?? '';
      const next = flat[k] ?? '';
      const wait = typingDelay(prev, next, ends.has(k));
      timerId = window.setTimeout(step, wait);
    };

    timerId = window.setTimeout(step, 600);
  }

  function observe(): void {
    if (mq.matches || typeof IntersectionObserver === 'undefined') {
      showImmediate();
      return;
    }
    preEl.textContent = letterText(0, false);
    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (io) {
            io.disconnect();
            io = null;
          }
          startTyping();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(wrapperEl);
  }

  function onMotionChange(): void {
    if (mq.matches) {
      showImmediate();
    } else if (!started && !done && !io) {
      observe();
    }
  }

  observe();
  mq.addEventListener('change', onMotionChange);

  return () => {
    clear();
    if (io) io.disconnect();
    mq.removeEventListener('change', onMotionChange);
  };
}

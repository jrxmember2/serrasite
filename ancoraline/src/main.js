import './styles.css';

const navigation = document.querySelector('.navigation');
const dock = document.querySelector('.chapter-dock');
const comparison = document.querySelector('.comparison');
const comparisonTable = comparison.querySelector('.table-scroll');
const dockActions = [
  ...document.querySelectorAll('.plans, .film-link, .closing-actions a'),
];
const motionControls = document.querySelectorAll('[data-motion-control]');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const videos = [...document.querySelectorAll('[data-motion-video]')];
const frames = [...document.querySelectorAll('[data-scroll-frame]')];
const chapterLinks = [
  ...document.querySelectorAll('.chapter-dock nav a[href^="#"]'),
];
const chapters = [...new Set(chapterLinks.map((link) => link.hash.slice(1)))]
  .map((id) => document.getElementById(id))
  .reverse();
const canBendFrame = CSS.supports('clip-path', 'path("M0 0L1 0L1 1Z")');
const inView = new Set();
let paused = false;
let scrollFrame = 0;
let currentChapter;

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) navigation.open = false;
});

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.open) {
    navigation.open = false;
    navigation.querySelector('summary').focus();
  }
});

function showComparison() {
  if (location.hash === `#${comparison.id}`) comparison.open = true;
}

window.addEventListener('hashchange', showComparison);
document
  .querySelector(`a[href="#${comparison.id}"]`)
  .addEventListener('click', () => {
    comparison.open = true;
  });
showComparison();

function frameMask(frame, viewport, bleed) {
  const { top, width, height } = frame;
  const radius = 8;
  const edge = Math.min(160, viewport * 0.18);
  const steps = Math.ceil(height / 18);
  const fullWidth = Math.round(width + bleed * 2);
  const inset = (y) => {
    const distance = Math.min(Math.abs(top + y), Math.abs(viewport - top - y));
    const proximity = Math.max(0, 1 - distance / edge);
    const curve = proximity * proximity * (3 - 2 * proximity);
    return Math.round(bleed * (1 - curve));
  };
  const left = (y) => `${inset(y)} ${Math.round(y)}`;
  const right = (y) => `${fullWidth - inset(y)} ${Math.round(y)}`;
  const points = Array.from(
    { length: steps + 1 },
    (_, step) => radius + ((height - 2 * radius) * step) / steps,
  );
  const start = inset(0);
  const end = inset(height);
  const bottom = Math.round(height);
  // The sides expand where the panel crosses the top or bottom of the viewport.
  return `path("M${start + radius} 0 H${fullWidth - start - radius}
    Q${fullWidth - start} 0 ${right(radius)}
    L${points.map(right).join(' ')}
    Q${fullWidth - end} ${bottom} ${fullWidth - end - radius} ${bottom}
    H${end + radius} Q${end} ${bottom} ${left(height - radius)}
    L${points.reverse().map(left).join(' ')}
    Q${start} 0 ${start + radius} 0 Z")`.replace(/\s+/g, ' ');
}

function updateScroll() {
  scrollFrame = 0;
  const viewport = document.documentElement.clientHeight;
  const viewportWidth = document.documentElement.clientWidth;
  const readingLine = viewport * 0.42;
  const active = chapters.find((chapter) => {
    const { top, bottom } = chapter.getBoundingClientRect();
    return top <= readingLine && bottom > readingLine;
  })?.id;
  const dockBounds = dock.getBoundingClientRect();
  const targets = comparison.open
    ? [...dockActions, comparisonTable]
    : dockActions;
  const dockObstructs = targets.some((target) => {
    const { top, bottom, left, right } = target.getBoundingClientRect();
    return (
      top < dockBounds.bottom + 8 &&
      bottom > dockBounds.top - 8 &&
      left < dockBounds.right &&
      right > dockBounds.left
    );
  });
  const positions =
    !paused && !motionPreference.matches
      ? frames.map((frame) => frame.getBoundingClientRect())
      : [];
  dock.toggleAttribute('data-retracted', dockObstructs);

  if (active !== currentChapter) {
    currentChapter = active;
    for (const link of chapterLinks) {
      if (link.hash === `#${active}`)
        link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  for (const [index, frame] of frames.entries()) {
    const position = positions[index];
    if (!position || position.bottom <= 0 || position.top >= viewport) {
      frame.style.removeProperty('--enter');
      frame.style.removeProperty('--leave');
      frame.style.removeProperty('--frame-bleed');
      frame.style.removeProperty('--frame-mask');
      continue;
    }
    const center = (position.top + position.height / 2) / viewport;
    // Keep the image flat as it crosses the center. Fold only at the edges.
    const enter = Math.min(1, Math.max(0, (center - 0.57) / 0.57));
    const leave = Math.min(1, Math.max(0, (0.43 - center) / 0.57));
    frame.style.setProperty('--enter', enter.toFixed(3));
    frame.style.setProperty('--leave', leave.toFixed(3));
    if (canBendFrame) {
      const bleed = Math.max(
        0,
        Math.min(64, (viewportWidth - position.width) / 2 - 1),
      );
      frame.style.setProperty('--frame-bleed', `${bleed}px`);
      frame.style.setProperty(
        '--frame-mask',
        frameMask(position, viewport, bleed),
      );
    }
  }
}

function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate);
window.addEventListener('load', scheduleScrollUpdate, { once: true });
for (const disclosure of document.querySelectorAll(
  '.plan-details, .comparison',
)) {
  disclosure.addEventListener('toggle', scheduleScrollUpdate);
}
motionPreference.addEventListener('change', scheduleScrollUpdate);
scheduleScrollUpdate();

function updatePlayback() {
  const canPlay = !paused && !motionPreference.matches && !document.hidden;
  for (const video of videos) {
    if (canPlay && inView.has(video)) {
      if (!video.src) video.src = video.dataset.motionVideo;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  for (const button of motionControls) {
    button.hidden = motionPreference.matches;
    const label = paused ? button.dataset.playLabel : button.dataset.pauseLabel;
    button.setAttribute('aria-label', label);
    button.title = label;
    button.toggleAttribute('data-paused', paused);
  }
}

for (const video of videos) {
  video.addEventListener('playing', () => video.classList.add('is-playing'), {
    once: true,
  });
}

if ('IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      updatePlayback();
    },
    { threshold: 0.15 },
  );

  // The poster loads first. Lower sections only request their video in view.
  function observeVideos() {
    for (const video of videos) videoObserver.observe(video);
    for (const button of motionControls) {
      button.addEventListener('click', () => {
        paused = !paused;
        updatePlayback();
        scheduleScrollUpdate();
      });
    }
    motionPreference.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
  }
  if (document.readyState === 'complete') observeVideos();
  else window.addEventListener('load', observeVideos, { once: true });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.06 },
  );

  for (const element of document.querySelectorAll('[data-reveal]')) {
    revealObserver.observe(element);
  }
}

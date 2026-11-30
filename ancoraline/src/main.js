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
const chapterLinks = [
  ...document.querySelectorAll('.chapter-dock nav a[href^="#"]'),
];
const chapters = [...new Set(chapterLinks.map((link) => link.hash.slice(1)))]
  .map((id) => document.getElementById(id))
  .reverse();
const inView = new Set();
let paused = false;
let scrollFrame = 0;
let currentChapter;
let setLandingMotion;
let motionLoad;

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

function updateNavigation() {
  scrollFrame = 0;
  const readingLine = document.documentElement.clientHeight * 0.42;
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
  dock.toggleAttribute('data-retracted', dockObstructs);

  if (active !== currentChapter) {
    currentChapter = active;
    for (const link of chapterLinks) {
      if (link.hash === `#${active}`)
        link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}

function scheduleNavigation() {
  if (!scrollFrame)
    scrollFrame = window.requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleNavigation, { passive: true });
window.addEventListener('resize', scheduleNavigation);
window.addEventListener('load', scheduleNavigation, { once: true });
for (const disclosure of document.querySelectorAll(
  '.plan-details, .comparison',
)) {
  disclosure.addEventListener('toggle', scheduleNavigation);
}
scheduleNavigation();

function syncMotion() {
  const enabled = !paused && !motionPreference.matches;
  if (setLandingMotion) {
    setLandingMotion(enabled);
  } else if (enabled && !motionLoad) {
    motionLoad = import('./motion.js')
      .then(({ createLandingMotion }) => {
        setLandingMotion = createLandingMotion();
        syncMotion();
      })
      .catch(() => {
        motionLoad = undefined;
      });
  }
}

motionPreference.addEventListener('change', syncMotion);
syncMotion();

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
        syncMotion();
      });
    }
    motionPreference.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
  }
  if (document.readyState === 'complete') observeVideos();
  else window.addEventListener('load', observeVideos, { once: true });
}

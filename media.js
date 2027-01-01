(() => {
  'use strict';
  const reel = document.getElementById('food-reel');
  const toggle = document.getElementById('reel-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !reduced.matches && !navigator.connection?.saveData;
  let visible = true;
  function reflect() {
    toggle.classList.toggle('playing', !reel.paused);
    toggle.setAttribute('aria-label', reel.paused ? 'Play video' : 'Pause video');
  }
  function sync() {
    if (!visible || !enabled || document.hidden) {
      reel.pause();
      return;
    }
    reel.play().catch(error => {
      if (error.name !== 'AbortError') enabled = false;
      reflect();
    });
  }
  reel.addEventListener('playing', () => {
    reel.classList.add('ready');
    reflect();
  });
  reel.addEventListener('pause', reflect);
  reel.addEventListener('error', () => {
    reel.classList.remove('ready');
    toggle.hidden = true;
    enabled = false;
  });
  toggle.addEventListener('click', () => { enabled = reel.paused; sync(); });
  reduced.addEventListener('change', () => { enabled = !reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  if (reel.canPlayType('video/mp4') && !reel.error) {
    toggle.hidden = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.15;
        sync();
      }, { threshold: [0, 0.15] }).observe(reel);
    } else sync();
  }

  const viewer = document.getElementById('venue-viewer');
  const buttons = [...document.querySelectorAll('.venue-strip button')];
  const enlarged = viewer.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + buttons.length) % buttons.length;
    const original = buttons[current].querySelector('img');
    enlarged.src = original.src;
    enlarged.alt = original.alt;
    if (!viewer.open) viewer.showModal();
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
  viewer.querySelector('.previous').onclick = () => show(current - 1);
  viewer.querySelector('.next').onclick = () => show(current + 1);
  viewer.querySelector('.close-button').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
})();

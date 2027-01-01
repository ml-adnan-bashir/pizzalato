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

(() => {
  const viewer = document.getElementById('food-viewer');
  const title = viewer.querySelector('strong');
  const pane = viewer.querySelector('.food-scroll');
  const image = pane.querySelector('img');
  const zoom = viewer.querySelector('.zoom');
  const prev = viewer.querySelector('.previous');
  const next = viewer.querySelector('.next');
  const albums = {
    express: ['Pizzalato Express', [
      ['60612.webp', 'Full one-metre pizza with three dips, serving size and dine-in deal price']
    ]],
    'original-matka-pizza': ['Matka Pizza', [
      ['original-matka-pizza.jpg', 'Whole clay pot topped with melted cheese, peppers and olives'],
      ['matka-tray.webp', 'Matka Pizza served on its tray with dip'],
      ['matka-pull.png', 'Cheese stretching above the clay pot']
    ]]
  };
  let album, index;
  function magnify(enlarge) {
    pane.classList.toggle('zoomed', enlarge);
    zoom.textContent = enlarge ? '−' : '+';
    zoom.setAttribute('aria-label', enlarge ? 'Zoom out' : 'Zoom in');
    pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2;
    pane.scrollTop = (pane.scrollHeight - pane.clientHeight) / 2;
  }
  function display(n) {
    index = (n + album.length) % album.length;
    const [file, description] = album[index];
    image.alt = description;
    image.src = 'assets/photos/' + file;
    prev.hidden = next.hidden = album.length === 1;
    magnify(false);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('.expand-food');
    if (!button) return;
    const [name, photos] = albums[button.parentElement.dataset.photo];
    title.textContent = name;
    album = photos;
    display(0);
    viewer.showModal();
  });
  prev.onclick = () => display(index - 1);
  next.onclick = () => display(index + 1);
  viewer.querySelector('.dismiss').onclick = () => viewer.close();
  zoom.onclick = image.onclick = () => magnify(!pane.classList.contains('zoomed'));
  viewer.addEventListener('keydown', event => {
    if (pane.classList.contains('zoomed') || album.length === 1) return;
    if (event.key === 'ArrowLeft') display(index - 1);
    if (event.key === 'ArrowRight') display(index + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();

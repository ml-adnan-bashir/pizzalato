(() => {
  const button = document.getElementById('site-sound');
  const status = document.getElementById('sound-status');
  if (!button) return;
  const audio = new Audio('assets/desi-percussion.mp3');
  audio.preload = 'none';
  audio.loop = true;
  audio.volume = 0.45;
  let enabled = false;
  let revision = 0;
  function show() {
    button.textContent = enabled ? 'Sound on' : 'Sound off';
    button.setAttribute('aria-pressed', String(enabled));
  }
  function update() {
    const current = ++revision;
    if (!enabled || document.hidden) { audio.pause(); show(); return; }
    try {
      if (audio.error) audio.load();
      Promise.resolve(audio.play()).catch(() => {
        if (current !== revision) return;
        enabled = false;
        audio.pause();
        show();
        status.textContent = 'Sound could not start. Try the sound button again.';
      });
    } catch { enabled = false; }
    show();
  }
  button.addEventListener('click', () => { enabled = !enabled; status.textContent = ''; update(); });
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { enabled = false; ++revision; audio.pause(); show(); });
})();

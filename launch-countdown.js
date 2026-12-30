(() => {
  'use strict';

  // One shared launch instant for every visitor, regardless of their time zone.
  const launchAt = Date.parse('2027-01-01T00:00:00+05:00');
  const countdown = document.getElementById('countdown');
  const hours = document.getElementById('hours');
  const minutes = document.getElementById('minutes');
  const seconds = document.getElementById('seconds');
  let launching = false;

  function render() {
    const remaining = Math.max(0, Math.ceil((launchAt - Date.now()) / 1000));
    if (remaining === 0) {
      if (!launching) {
        launching = true;
        window.location.replace(new URL('full-site.html', window.location.href).href);
      }
      return;
    }
    hours.textContent = String(Math.floor(remaining / 3600)).padStart(2, '0');
    minutes.textContent = String(Math.floor(remaining / 60) % 60).padStart(2, '0');
    seconds.textContent = String(remaining % 60).padStart(2, '0');
    countdown.hidden = false;
  }

  render();
  window.setInterval(render, 250);
  document.addEventListener('visibilitychange', render);
})();

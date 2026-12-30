(() => {
  'use strict';
  const deadline = Date.parse('2027-01-01T00:00:00+05:00');
  const board = document.getElementById('countdown');
  const status = document.getElementById('countdown-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const units = ['hours', 'minutes', 'seconds'].map(name =>
    board.querySelector(`[data-unit="${name}"] .digits`));
  let lastSecond = null;
  let launched = false;
  let stopAudio = () => {};

  function face(side, value, animated = false) {
    const element = document.createElement('span');
    element.className = `half ${side}${animated ? ' flap' : ''}`;
    const numeral = document.createElement('span');
    numeral.className = 'digit-value';
    numeral.textContent = value;
    element.append(numeral);
    return element;
  }

  function settleDigit(digit) {
    clearTimeout(digit.cleanup);
    digit.querySelectorAll('.flap').forEach(flap => flap.remove());
    digit.querySelectorAll('.digit-value').forEach(value => {
      value.textContent = digit.dataset.value;
    });
  }

  function renderDigit(digit, value) {
    if (digit.dataset.value === value) return;
    settleDigit(digit);
    const previous = digit.dataset.value;
    digit.dataset.value = value;
    if (reducedMotion.matches || document.hidden) {
      settleDigit(digit);
      return;
    }
    digit.querySelector('.top .digit-value').textContent = value;
    // Keep the old lower half behind the flap until the new one has unfolded.
    digit.append(face('top', previous, true), face('bottom', value, true));
    digit.cleanup = setTimeout(() => settleDigit(digit), 520);
  }

  function renderUnit(target, value) {
    const digits = String(value).padStart(2, '0');
    if (target.children.length !== digits.length) {
      Array.from(target.children).forEach(settleDigit);
      target.replaceChildren(...Array.from(digits, number => {
        const digit = document.createElement('span');
        digit.className = 'digit';
        digit.dataset.value = number;
        digit.append(face('top', number), face('bottom', number));
        return digit;
      }));
    } else {
      Array.from(digits).forEach((number, i) => renderDigit(target.children[i], number));
    }
  }

  function updateCountdown() {
    if (launched) return;
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (seconds !== lastSecond) {
      lastSecond = seconds;
      const values = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
      values.forEach((value, i) => renderUnit(units[i], value));
      status.textContent = `${values[0]} hours, ${values[1]} minutes, ${values[2]} seconds until launch.`;
      board.hidden = false;
    }
    if (seconds === 0) {
      launched = true;
      stopAudio();
      window.location.replace('full-site.html');
    }
  }

  updateCountdown();
  if (launched) return;
  let timer = setInterval(updateCountdown, 250);
  document.addEventListener('visibilitychange', updateCountdown);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) units.forEach(unit => Array.from(unit.children).forEach(settleDigit));
  });
  window.addEventListener('pagehide', () => {
    clearInterval(timer);
    timer = null;
    stopAudio();
  });

  // Audio is optional: failures below never interrupt the running countdown.
  const button = document.getElementById('sound-toggle');
  const label = document.getElementById('sound-label');
  const note = document.getElementById('sound-note');
  let enabled = false;
  let revision = 0;
  let tracks = [];

  function updateSoundUI() {
    button.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? 'Turn sound off' : 'Turn sound on';
    const selected = tracks.filter(track => !track.toggle || track.toggle.checked);
    if (!enabled) note.textContent = 'A little rhythm for the countdown. Sound starts when you choose.';
    else if (document.hidden) note.textContent = 'Sound paused while this page is in the background.';
    else if (!selected.length) note.textContent = 'Choose Tick-tock or Tabla & dhol to hear sound.';
    else if (selected.some(track => track.state === 'blocked')) note.textContent = 'Playback was blocked. Turn sound off, then on to try again.';
    else if (selected.some(track => track.state === 'unavailable')) note.textContent = 'A sound could not load. The countdown continues; turn sound off and on to retry.';
    else if (selected.some(track => track.state === 'loading')) note.textContent = 'Starting your countdown sounds…';
    else note.textContent = `${selected.map(track => track.name).join(' + ')} playing.`;
  }

  function reconcileAudio() {
    const current = ++revision;
    for (const track of tracks) {
      if (!enabled || document.hidden || (track.toggle && !track.toggle.checked)) {
        track.audio.pause();
        track.state = 'idle';
        continue;
      }
      track.state = 'loading';
      try {
        if (track.audio.error) track.audio.load();
        Promise.resolve(track.audio.play()).then(() => {
          if (current !== revision) return;
          track.state = 'playing';
          updateSoundUI();
        }).catch(error => {
          if (current !== revision) return;
          track.state = error.name === 'NotAllowedError' ? 'blocked' : 'unavailable';
          updateSoundUI();
        });
      } catch (error) {
        track.state = error.name === 'NotAllowedError' ? 'blocked' : 'unavailable';
      }
    }
    updateSoundUI();
  }

  try {
    tracks = [
      {name: 'Tick-tock', path: 'assets/clock-tick-tock.mp3', toggle: 'clock-toggle', volume: 0.35},
      {name: 'Tabla & dhol', path: 'assets/desi-percussion.mp3', toggle: 'beat-toggle', volume: 0.55}
    ].map(config => {
      const audio = new Audio();
      audio.preload = 'none';
      audio.loop = true;
      audio.volume = config.volume;
      audio.src = config.path;
      const track = {audio, name: config.name, toggle: document.getElementById(config.toggle), state: 'idle'};
      audio.addEventListener('error', () => {
        track.state = 'unavailable';
        updateSoundUI();
      });
      if (track.toggle) track.toggle.addEventListener('change', reconcileAudio);
      return track;
    });
    stopAudio = () => {
      enabled = false;
      ++revision;
      tracks.forEach(track => track.audio.pause());
    };
    button.addEventListener('click', () => {
      enabled = !enabled;
      reconcileAudio();
    });
    document.addEventListener('visibilitychange', reconcileAudio);
  } catch (_) {
    button.disabled = true;
    note.textContent = 'Sound is unavailable in this browser. The countdown continues.';
  }
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    updateCountdown();
    if (!launched && timer === null) timer = setInterval(updateCountdown, 250);
    if (!button.disabled) updateSoundUI();
  });
})();

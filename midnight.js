(() => {
  'use strict';
  const stage = document.querySelector('.night-stage');
  const deal = window.MENU?.find(item => item.id === 'midnight-pizza');
  if (!stage || !deal) return;
  const cta = document.querySelector('.midnight-copy [data-product]');
  // Square framing of each restaurant photograph, in original image pixels.
  const pizzas = [
    ['chicken-tikka', 248, 228, 584, 1080, 812],
    ['cheese-lover', 293, 68, 1420, 2048, 1539],
    ['veggie-lover', 84, 0, 484, 718, 540]
  ].map(([id,x,y,size,w,h]) => ({
    name: window.MENU.find(p => p.id === id)?.name,
    url: 'assets/photos/original-' + id + '.jpg', x,y,size,w,h
  })).filter(p => deal.choices[0].options.includes(p.name));
  if (pizzas.length < 3) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, visible = false, paused = reduced.matches, timer, drag, hovering = false;
  const at = index => pizzas[(index % pizzas.length + pizzas.length) % pizzas.length];
  const pan = p => `<div class="night-pan"><svg viewBox="${p.x} ${p.y} ${p.size} ${p.size}" aria-hidden="true"><image href="${p.url}" width="${p.w}" height="${p.h}"/></svg></div>`;
  const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Keep the original banner until every plate is available.
  async function start(){
    await Promise.all(pizzas.map(p => {
      const photo = new Image();
      photo.src = p.url;
      return photo.decode();
    }));
    stage.innerHTML = `<div class="night-sky" aria-hidden="true"></div>
      <div class="night-track" aria-hidden="true"></div>
      <button class="night-feature" type="button" data-product="midnight-pizza" aria-haspopup="dialog">
        <span class="night-label">
          <svg class="night-paint" viewBox="0 0 400 106" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#991522" d="M12 13 77 8 55 6 205 4 184 2 394 6 380 12 399 17 379 23 390 29 380 31 389 43 378 47 393 54 380 56 399 68 381 69 389 79 364 80 396 88 350 91 361 94 267 94 287 98 89 101 102 97 5 99 27 92 1 88 12 81 2 73 24 67 6 66 19 56 0 48 14 41 5 34 21 27 0 23 40 19Z"/>
            <path fill="#bc1e2d" d="M13 20 203 10 175 15 388 10 372 20 382 25 356 29 382 39 371 44 384 52 355 60 380 66 360 73 384 79 204 87 231 83 22 96 42 84 7 83 38 77 13 65 26 58 5 46 31 45 16 39 35 31Z"/>
          </svg>
          <span class="night-name"></span>
          <svg class="night-swoosh" viewBox="0 0 300 24" aria-hidden="true"><path d="M4 21Q105 -4 294 7Q132 6 37 21" stroke-width="4" stroke-linecap="round" stroke="#ffca39" fill="none" pathLength="1"/></svg>
        </span>
      </button>
      <button type="button" class="night-control night-prev" aria-label="Previous pizza">${chevron}</button>
      <button type="button" class="night-control night-next" aria-label="Next pizza">${chevron}</button>
      <div class="night-dots" aria-hidden="true">${pizzas.map(()=>'<i></i>').join('')}</div>
      <button type="button" class="night-control night-play"></button>`;
    stage.classList.add('showing');
    const track = stage.querySelector('.night-track');
    const label = stage.querySelector('.night-label');
    const order = stage.querySelector('.night-feature');
    const toggle = stage.querySelector('.night-play');
    const dots = stage.querySelectorAll('.night-dots i');
    function sync() {
      clearTimeout(timer);
      if (!visible || paused || hovering || document.hidden || document.querySelector('dialog[open]')) return;
      timer = setTimeout(() => advance(1), 4100);
    }
    function updateControls(){
      toggle.setAttribute('aria-label', paused?'Play pizza slideshow':'Pause pizza slideshow');
      toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${paused?'M6 3v18l15-9Z':'M5 4h5v16H5zm9 0h5v16h-5z'}"/></svg>`;
      sync();
    }
    function position(node, offset){
      node.style.transform = `translateX(${offset * 110}%) scale(${offset ? .82 : 1}) rotate(${offset * 25}deg)`;
      node.style.opacity = offset ? '.87' : '1';
    }
    function caption(){
      const p = at(current);
      cta.dataset.flavour = order.dataset.flavour = p.name;
      order.setAttribute('aria-label', 'Explore midnight deals for '+p.name);
      label.querySelector('.night-name').textContent = p.name;
      dots.forEach((dot,i)=>dot.classList.toggle('selected',i===current));
      label.classList.remove('pop');
      void label.offsetWidth;
      label.classList.add('pop');
    }
    function advance(direction){
      const next = direction>0;
      const last=next?track.firstElementChild:track.lastElementChild;
      last.remove();
      track.insertAdjacentHTML(next?'beforeend':'afterbegin', pan(at(current+direction*3)));
      const added=next?track.lastElementChild:track.firstElementChild;
      position(added,direction*3);
      void added.offsetWidth;
      current=(current+direction+pizzas.length)%pizzas.length;
      Array.from(track.children).forEach((node,i)=>position(node,i-2));
      caption();
      sync();
    }
    track.innerHTML = [-2,-1,0,1,2].map(n=>pan(at(n))).join('');
    Array.from(track.children).forEach((node,i)=>position(node,i-2));
    caption();
    updateControls();
    stage.querySelector('.night-prev').onclick=()=>advance(-1);
    stage.querySelector('.night-next').onclick=()=>advance(1);
    toggle.onclick=()=>{paused=!paused;updateControls()};
    stage.addEventListener('keydown',e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();advance(e.key==='ArrowLeft'?-1:1);
      }
    });
    stage.addEventListener('touchstart',e=>{drag=e.touches[0];clearTimeout(timer)},{passive:true});
    stage.addEventListener('touchend',e=>{
      if(!drag)return;
      const t=e.changedTouches[0],dx=t.clientX-drag.clientX,dy=t.clientY-drag.clientY;
      drag=null;
      if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy))advance(dx<0?1:-1);
      else sync();
    },{passive:true});
    stage.addEventListener('touchcancel',()=>{drag=null;sync()});
    order.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;sync()}});
    order.addEventListener('pointerleave',()=>{hovering=false;sync()});
    reduced.addEventListener('change',()=>{paused=reduced.matches;updateControls()});
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('close',sync,true);
    if ('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        visible=entry.intersectionRatio>=.25;
        if(visible)caption();
        sync();
      },{threshold:[.25]}).observe(stage);
    } else {visible=true;sync()}
  }
  start().catch(()=>{ /* The existing static photograph remains usable if an image fails. */ });
})();

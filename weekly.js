(() => {
  'use strict';
  // Mondays at 00:00 PKT. The weekly pick is independent of browser identity.
  const start = Date.parse('2026-12-28T00:00:00+05:00'), span=604800000;
  const week = () => Math.floor((Date.now()-start)/span);
  const storageKey = 'pizzalato-mystery-week';
  let memory;
  const read = () => {
    try { return memory || localStorage.getItem(storageKey); } catch { return memory; }
  };
  // Each entry is a real item, its variant index, and a quantity.
  const recipes = [
    ['Tikka & Crunch', ['chicken-tikka',0,1], ['oven-baked-wings',0,1], ['coca-cola',0,2]],
    ['The Zingalato Pair', ['special-zingalato',0,2], ['masala-fries',1,1], ['coca-cola',0,2]],
    ['Matka Mates', ['matka-pizza',0,1], ['garlic-bread',1,1], ['coca-cola',0,2]],
    ['Fajita Night', ['chicken-fajita',1,1], ['chicken-nuggets',0,1], ['coca-cola',1,1]],
    ['The Pasta Pair', ['alfredo-pasta',0,1], ['chicken-crunchy-pasta',0,1], ['garlic-bread',1,1]],
    ['The Wrap Pack', ['chicken-roll-paratha',0,2], ['loaded-fries',0,1], ['coca-cola',0,2]],
    ['Smoky Feast', ['bbq-chicken',1,1], ['crispy-wings',0,1], ['coca-cola',1,1]],
    ['Stack & Share', ['double-stacker',0,1], ['crunchy-chicken',0,1], ['garlic-mayo-fries',1,1]]
  ];
  function pick(){
    const n=week(), [name,...parts]=recipes[((n%recipes.length)+recipes.length)%recipes.length];
    const plates=parts.map(([id,v,q])=>{
      const item=window.MENU.find(x=>x.id===id);
      const [size,cost]=item.variants[v];
      return {label:`${q} × ${item.name}${item.variants.length>1?' ('+size+')':''}`,
        photo:item.variantPhotos?.[v]||item.photo,cost:q*cost};
    });
    return {id:'mystery-'+n, name, mystery:true, cat:'Mystery', plates, photo:plates[0].photo,
      desc:plates.map(p=>p.label).join(' · '),variants:[['Combo',plates.reduce((s,p)=>s+p.cost,0)]]};
  }
  const unlocked=()=>read()===String(week());
  const picture=p=>`<div class="mix">${p.plates.map(a=>window.foodPhoto(a.photo,'',a.label)).join('')}</div>`;
  const faces=[[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];
  const dice=`<span class="die-space" aria-hidden="true"><span class="cube">${faces.map(d=>`<span>${d.map(i=>`<b style="grid-area:${Math.ceil(i/3)}/${(i-1)%3+1}"></b>`).join('')}</span>`).join('')}</span></span>`;
  function mount(container,choose){
    const wrap=document.querySelector(container);
    let rolling=false,drawn,revealed;
    function paint(fresh=false){
      const p=pick(), won=unlocked();
      drawn=p.id;revealed=won;
      wrap.innerHTML=`<button type="button" class="draw" aria-label="${won?'View '+p.name:'Roll the dice for a mystery deal'}">
        ${dice}<span class="draw-text" aria-live="polite">
          <span class="draw-over">${won?(fresh?'Mystery deal unlocked!':'You’ve already unlocked this week’s mystery deal.'):'New every Monday'}</span>
          <strong>${won?p.name+' · Rs. '+p.variants[0][1].toLocaleString('en-US'):'Weekly mystery deal'}</strong>
          <span class="draw-desc">${won?p.desc:'Roll the dice to reveal a surprise combo.'}</span>
        </span><span class="draw-cta">${won?'View deal':'Roll the dice'}</span>
        </button>`;
    }
    wrap.addEventListener('click',e=>{
      if(rolling||!e.target.closest('.draw'))return;
      if(drawn!==pick().id){paint();return}
      if(unlocked()){choose(pick());return}
      rolling=true;
      const button=wrap.querySelector('button');
      button.classList.add('rolling');
      button.querySelector('.draw-cta').textContent='Rolling…';
      setTimeout(()=>{
        const focused=document.activeElement===button;
        memory=String(week());
        try{localStorage.setItem(storageKey,memory)}catch{}
        rolling=false;
        paint(true);
        if(focused)wrap.querySelector('button').focus({preventScroll:true});
      },matchMedia('(prefers-reduced-motion: reduce)').matches?0:950);
    });
    function sync(){
      if(!rolling&&(drawn!==pick().id||revealed!==unlocked())){
        paint();window.dispatchEvent(new Event('pizzalato-week'));
      }
    }
    window.addEventListener('storage',sync);
    window.addEventListener('pageshow',sync);
    document.addEventListener('visibilitychange',sync);
    setInterval(sync,30000);
    paint();
  }
  window.pizzaWeekly={pick,picture,mount,unlocked};
})();

(() => {
  'use strict';
  // Square studio atlases use normalized coordinates, independent of resolution.
  // A nested rectangular viewport isolates each scene without cutting around food.
  const tile = (file, column, row) => [file,200,200,column*100,row*100,100,100];
  const photos = {
    pizza: tile('studio-specials.webp',0,0),
    delight: tile('studio-specials.webp',0,0),
    small: tile('studio-feasts.webp',0,0),
    medium: tile('studio-feasts.webp',1,0),
    large: tile('studio-feasts.webp',0,1),
    double: tile('studio-feasts.webp',1,1),
    family: tile('studio-specials.webp',1,0),
    burger: tile('studio-food.webp',0,0),
    patty: tile('studio-food.webp',1,0),
    fries: tile('studio-food.webp',0,1),
    wings: tile('studio-food.webp',1,1),
    express: tile('studio-specials.webp',0,1),
    midnight: tile('studio-specials.webp',1,1),
    garlic: ['60616.webp',1268,1536,90,850,425,255],
    'pepsi-small':['pepsi-345ml.jpg',1000,1000,360,75,280,825],
    'pepsi-large':['pepsi-1500ml.jpg',1000,1000,350,60,290,875]
  };
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.foodPhoto = (key, className = '', alt = 'Pizzalato food') => {
    if(key==='pepsi') key='pepsi-large';
    const [file,w,h,x,y,cw,ch] = photos[key] || photos.pizza;
    const packshot=key.startsWith('pepsi-');
    return `<svg class="photo-view ${packshot?'packshot':'studio-photo'} ${escape(className)}" viewBox="0 0 ${cw} ${ch}" role="img" aria-label="${escape(alt)}" preserveAspectRatio="xMidYMid meet"><svg x="0" y="0" width="${cw}" height="${ch}" viewBox="${x} ${y} ${cw} ${ch}" overflow="hidden" preserveAspectRatio="xMidYMid meet"><image href="assets/photos/${file}" width="${w}" height="${h}" /></svg></svg>`;
  };
  const hero=document.getElementById('hero-food');
  if(hero)hero.innerHTML='<img class="photo-view studio-hero" src="assets/photos/studio-hero.webp" alt="Pizzalato Family Deal" width="1536" height="1024" fetchpriority="high">';
})();

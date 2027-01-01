(() => {
  'use strict';
  // Display crops only. The supplied photo files are preserved byte-for-byte.
  const photos = {
    pizza: ['60614.webp',1229,1536,420,710,800,720],
    delight: ['60614.webp',1229,1536,420,710,800,720],
    small: ['60610.webp',1245,1536,135,609,724,550],
    medium: ['60616.webp',1268,1536,92,570,814,592],
    large: ['60611.webp',1019,1536,45,530,717,585],
    double: ['60607.webp',1005,1536,0,906,664,630],
    family: ['60608.webp',1057,1536,260,460,790,780],
    burger: ['60609.webp',1536,1536,530,560,565,400],
    patty: ['60608.webp',1057,1536,290,970,400,270],
    fries: ['60608.webp',1057,1536,746,810,280,220],
    wings: ['60609.webp',1536,1536,160,625,335,400],
    garlic: ['60616.webp',1268,1536,100,860,400,235],
    express: ['60612.webp',1536,780,45,250,1400,405],
    midnight: ['60613.webp',1536,1057,278,510,1250,400]
  };
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let photoSequence = 0;
  window.foodPhoto = (key, className = '', alt = 'Pizzalato food') => {
    if (key.startsWith('pepsi')) {
      return `<img class="photo-view packshot ${escape(className)}" src="assets/photos/pepsi-${key === 'pepsi-small' ? '345' : '1500'}ml.jpg" alt="${escape(alt)}" width="1000" height="1000" loading="lazy">`;
    }
    const [file,w,h,x,y,cw,ch] = photos[key] || photos.pizza;
    const clipId = 'food-crop-'+(++photoSequence);
    const clip = key === 'express' ? `<defs><clipPath id="${clipId}"><polygon points="61,408 1230,251 1438,443 1432,478 60,647" /></clipPath></defs>` : '';
    const clipAttribute = key === 'express' ? ` clip-path="url(#${clipId})"` : '';
    return `<svg class="photo-view ${escape(className)}" viewBox="${x} ${y} ${cw} ${ch}" role="img" aria-label="${escape(alt)}" preserveAspectRatio="${key === 'express' || key === 'midnight' ? 'xMidYMid meet' : 'xMidYMid slice'}">${clip}<svg x="${x}" y="${y}" width="${cw}" height="${ch}" viewBox="${x} ${y} ${cw} ${ch}" overflow="hidden"><image${clipAttribute} href="assets/photos/${file}" width="${w}" height="${h}" /></svg></svg>`;
  };
})();

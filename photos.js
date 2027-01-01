(() => {
  'use strict';
  // Original restaurant assets. Coordinates select rectangular photo areas only;
  // the downloaded source pixels are unchanged (see assets/photos/SOURCES.md).
  const photos = {
  // Frame the ramekin in Pizzalato’s own garlic mayo fries photograph.
  "signature-dip": ["original-garlic-mayo-fries.jpg",1286,967,179,442,398,384],
  "original-oven-baked-wings": [
    "original-oven-baked-wings.jpg",
    1024,
    769,
    0,
    0,
    1024,
    769
  ],
  "original-chicken-spin-rolls": [
    "original-chicken-spin-rolls.jpg",
    1070,
    804,
    85,
    90,
    900,
    660
  ],
  "original-garlic-bread": [
    "original-garlic-bread.jpg",
    718,
    540,
    0,
    0,
    718,
    540
  ],
  "original-garlic-bread-supreme": [
    "original-garlic-bread-supreme.jpg",
    834,
    627,
    0,
    0,
    834,
    627
  ],
  "original-special-zingalato": [
    "original-special-zingalato.jpg",
    1080,
    812,
    65,
    195,
    960,
    617
  ],
  "original-chicken-patty": [
    "original-chicken-patty.jpg",
    798,
    600,
    0,
    0,
    798,
    600
  ],
  "original-crunchy-chicken": [
    "original-crunchy-chicken.jpg",
    748,
    562,
    0,
    128,
    748,
    434
  ],
  "original-double-stacker": [
    "original-double-stacker.jpg",
    1338,
    1006,
    170,
    450,
    1000,
    556
  ],
  "original-chicken-boti": [
    "original-chicken-boti.jpg",
    918,
    690,
    35,
    205,
    850,
    485
  ],
  "original-grilled-chicken": [
    "original-grilled-chicken.jpg",
    1070,
    804,
    100,
    200,
    860,
    500
  ],
  "original-matka-pizza": [
    "original-matka-pizza.jpg",
    1024,
    769,
    0,
    0,
    1024,
    769
  ],
  "original-crown-crust": [
    "original-crown-crust.jpg",
    1080,
    812,
    110,
    135,
    900,
    677
  ],
  "original-chicken-tikka": [
    "original-chicken-tikka.jpg",
    1080,
    812,
    190,
    190,
    700,
    622
  ],
  "original-chicken-fajita": [
    "original-chicken-fajita.jpg",
    1024,
    769,
    505,
    0,
    519,
    769
  ],
  "original-cheese-lover": [
    "original-cheese-lover.jpg",
    2048,
    1539,
    205,
    185,
    1580,
    1354
  ],
  "original-veggie-lover": [
    "original-veggie-lover.jpg",
    718,
    540,
    0,
    0,
    695,
    540
  ],
  "original-beef-pepperoni": [
    "original-beef-pepperoni.jpg",
    718,
    540,
    0,
    0,
    718,
    540
  ],
  "original-bbq-chicken": [
    "original-bbq-chicken.jpg",
    718,
    540,
    0,
    0,
    718,
    540
  ],
  "original-saucy-ranch": [
    "original-saucy-ranch.jpg",
    718,
    540,
    0,
    0,
    718,
    540
  ],
  "original-ringo-kabab": [
    "original-ringo-kabab.jpg",
    841,
    632,
    100,
    55,
    650,
    577
  ],
  "original-creamy-melt": [
    "original-creamy-melt.jpg",
    1787,
    1344,
    270,
    300,
    1290,
    1044
  ],
  "original-seekh-kabab-pizza": [
    "original-seekh-kabab-pizza.jpg",
    1070,
    804,
    120,
    0,
    830,
    804
  ],
  "original-fajita-sicilion": [
    "original-fajita-sicilion.jpg",
    998,
    750,
    130,
    35,
    760,
    715
  ],
  "original-malai-boti": [
    "original-malai-boti.jpg",
    1096,
    824,
    0,
    220,
    610,
    604
  ],
  "original-alfredo-pasta": [
    "original-alfredo-pasta.jpg",
    1004,
    755,
    90,
    405,
    820,
    340
  ],
  "original-chicken-crunchy-pasta": [
    "original-chicken-crunchy-pasta.jpg",
    1200,
    902,
    110,
    295,
    1000,
    607
  ],
  "original-chicken-roll-paratha": [
    "original-chicken-roll-paratha.jpg",
    976,
    734,
    0,
    0,
    976,
    734
  ],
  "original-chicken-roll-paratha-cheese": [
    "original-chicken-roll-paratha-cheese.jpg",
    1080,
    812,
    40,
    155,
    1000,
    657
  ],
  "original-arabic-chicken-shawarma": [
    "original-arabic-chicken-shawarma.jpg",
    1070,
    804,
    200,
    300,
    660,
    390
  ],
  "original-chicken-cheese-shawarma": [
    "original-chicken-cheese-shawarma.jpg",
    1070,
    804,
    200,
    300,
    660,
    390
  ],
  "original-fried-chicken": [
    "original-fried-chicken.jpg",
    1070,
    804,
    0,
    230,
    1070,
    574
  ],
  "original-chicken-nuggets": [
    "original-chicken-nuggets.jpg",
    1024,
    769,
    0,
    0,
    1024,
    769
  ],
  "original-crispy-wings": [
    "original-crispy-wings.jpg",
    1024,
    769,
    0,
    0,
    1024,
    769
  ],
  "original-plain-fries": [
    "original-plain-fries.jpg",
    1070,
    804,
    180,
    150,
    430,
    630
  ],
  "original-masala-fries": [
    "original-masala-fries.jpg",
    1070,
    804,
    135,
    200,
    820,
    604
  ],
  "original-garlic-mayo-fries": [
    "original-garlic-mayo-fries.jpg",
    1286,
    967,
    0,
    0,
    1286,
    967
  ],
  "original-loaded-fries": [
    "original-loaded-fries.jpg",
    1070,
    804,
    0,
    205,
    800,
    599
  ],
  "small": [
    "60610.webp",
    1245,
    1536,
    110,
    585,
    746,
    580
  ],
  "medium": [
    "60616.webp",
    1268,
    1536,
    68,
    557,
    836,
    630
  ],
  "large": [
    "60611.webp",
    1019,
    1536,
    32,
    507,
    724,
    635
  ],
  "double": [
    "60607.webp",
    1005,
    1536,
    0,
    886,
    706,
    650
  ],
  "family": [
    "60608.webp",
    1057,
    1536,
    238,
    454,
    815,
    791
  ],
  "delight": [
    "60614.webp",
    1229,
    1536,
    410,
    685,
    819,
    770
  ],
  "express": [
    "60612.webp",
    1536,
    780,
    0,
    0,
    1536,
    780
  ],
  "midnight": [
    "60613.webp",
    1536,
    1057,
    290,
    510,
    1220,
    405
  ],
  "coke-small": [
    "coca-cola-345ml.webp",
    1200,
    800,
    478,
    43,
    244,
    714
  ],
  "coke-large": [
    "coca-cola-1500ml.jpg",
    1000,
    1000,
    338,
    29,
    341,
    945
  ]
};
  Object.assign(photos, {
    pizza:photos['original-chicken-tikka'],
    burger:photos['original-crunchy-chicken'],
    patty:photos['original-chicken-patty'],
    fries:photos['original-plain-fries'],
    wings:photos['original-oven-baked-wings'],
    garlic:photos['original-garlic-bread']
  });
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.foodPhoto = (key, className = '', alt = 'Pizzalato food') => {
    if(!photos[key]) return '';
    const [file,w,h,x,y,cw,ch] = photos[key];
    const packshot=key.startsWith('coke-');
    const fit=packshot || key==='express' || key==='original-matka-pizza'?'meet':'slice';
    return `<svg class="photo-view ${packshot?'packshot':'original-photo'} ${escape(className)}" viewBox="0 0 ${cw} ${ch}" role="img" aria-label="${escape(alt)}" preserveAspectRatio="xMidYMid ${fit}"><svg x="0" y="0" width="${cw}" height="${ch}" viewBox="${x} ${y} ${cw} ${ch}" overflow="hidden" preserveAspectRatio="xMidYMid meet"><image href="assets/photos/${file}" width="${w}" height="${h}" /></svg></svg>`;
  };
  window.drinkPanel = (key,pair=false) => {
    const bottle=window.foodPhoto(key,'','Coca-Cola');
    return '<span class="drink-panel'+(pair?' pair':'')+'" aria-hidden="true">'+bottle+(pair?bottle:'')+'</span>';
  };
  const hero=document.getElementById('hero-food');
  if(hero) hero.innerHTML=window.foodPhoto('family','original-hero','Pizzalato Family Deal')+window.drinkPanel('coke-large');
})();

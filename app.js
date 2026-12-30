'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
const paths = {
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 1 1 6 0v3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  Deals:'<path d="m2 11 9-8 9 1 1 9-9 9Z"/><circle cx="16" cy="8" r="1.5"/><path d="m8 12 5 5"/>',
  Pizzas:'<path d="M3 4c6-2 13 1 18 7L4 22 3 4Z"/><path d="M4 7c5-1 10 1 14 6"/><circle cx="8" cy="11" r=".8"/><circle cx="8" cy="16" r="1"/><circle cx="13" cy="13" r=".7"/>',
  Burgers:'<path d="M3 10c0-9 18-9 18 0ZM3 18h18c0 3-2 4-4 4H7c-2 0-4-1-4-4ZM2 14q3-3 6 0t6 0 8 0"/><path d="M9 6h.1M14 6h.1"/>',
  Starters:'<path d="M6 12c-3-2-2-6 1-8s7-2 9 1 1 5-1 8-4 4-6 2l-3 4q1 2-1 3-2 0-2-2-3 0-2-3 1-1 3 0l3-4Z"/><path d="M9 6q3-2 4 1"/>',
  'Pasta & Wraps':'<path d="M2 13h20q-1 7-8 8H9q-5-1-7-8ZM5 21h14M5 12q4-8 7-2M10 12q5-9 8-2M15 8l4-6M18 9l4-6"/>',
  Sides:'<path d="m4 11 2 10h12l2-10-4 2H8l-4-2ZM6 11 5 4l3-1 2 9m0 0V2h3v10m1 0 2-9 3 1-2 8"/>',
  Drinks:'<path d="M5 8h14l-2 14H7L5 8ZM4 8h16M13 8l1-5 5-1"/><path d="m8 12 8 3"/>',
  phone:'<path d="M7 3 4 4q-2 2 1 8t8 8q5 3 7 0l1-3-5-3-2 2q-5-2-7-7l2-2Z"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
function icon(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[key]||paths.bag)+'</svg>';}
function icons(root=document){root.querySelectorAll('i[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
const items = window.MENU;
const byId = new Map(items.map(p=>[p.id,p]));
const categories = ['Deals','Pizzas','Burgers','Starters','Pasta & Wraps','Sides','Drinks'];
const categoryHeaders = {Deals:['MEAL DEALS','Featured deals'],Pizzas:['FROM THE OVEN','Pizzas'],Burgers:['FROM THE GRILL','Burgers'],Starters:['FIRST BITES','Starters'],'Pasta & Wraps':['MELTY & CRUNCHY','Pasta & wraps'],Sides:['ON THE SIDE','Side selections'],Drinks:['SERVED CHILLED','Drinks']};
const pictures = {
  'double-treat':'double-treat', 'family-deal':'family-deal', 'pizza-feast':'pizza-feast', 'burger-feast':'burger-feast',
  platter:'platter', pizza:'pizza', burger:'burger', wings:'wings', garlic:'garlic-bread', pasta:'pasta', wrap:'wrap', pepsi:'pepsi'
};
const itemPhotos = {
  'chicken-patty':'chicken-patty', 'crunchy-chicken':'crunchy-chicken', 'special-zingalato':'crunchy-chicken',
  'double-stacker':'double-stacker', 'chicken-boti':'chicken-boti', 'saucy-ranch':'ranch', 'creamy-melt':'ranch',
  'ringo-kabab':'seekh-kabab', 'seekh-kabab':'seekh-kabab', 'chicken-crunchy-pasta':'crunchy-pasta',
  'chicken-roll-paratha':'roll-paratha', 'garlic-bread-supreme':'garlic-supreme',
  'garlic-mayo-fries':'garlic-mayo-fries', 'loaded-fries':'loaded-fries'
};
function asset(p){
  const name=itemPhotos[p.id]?'menu-'+itemPhotos[p.id]:(pictures[p.art] || 'menu-'+p.art);
  return 'assets/'+name+'.webp';
}
const tags={'double-treat':'TWO PIZZAS','small-pizza-feast':'SOLO MEAL','platter-treat':'SHARING PLATTER','burger-feast-1':'BURGER COMBO','family-deal':'FAMILY MEAL'};
const featured=['double-treat','burger-feast-1','platter-treat','small-pizza-feast','family-deal','medium-pizza-feast','large-pizza-feast','burger-feast-2','burger-feast-3'];
const campaigns=[
 {id:'small-pizza-feast',words:['PIZZA','FEAST.'],label:'PIZZALATO MEAL DEALS',desc:'Your favourite pizza, golden garlic bread and an ice-cold Pepsi.',img:'hero',prefix:'FROM'},
 {id:'double-treat',words:['DOUBLE','TREAT.'],label:'TWO-PIZZA DEAL',desc:'Two medium pizzas, four pieces of garlic bread and a chilled 1.5 L Pepsi.',img:'hero-double',prefix:'JUST'},
 {id:'burger-feast-1',words:['BURGER','FEAST.'],label:'BURGER MEAL DEALS',desc:'A crunchy chicken burger, golden fries and a chilled Pepsi.',img:'hero-burger',prefix:'FROM'}
];
let slide=0, category='Deals', query='', modalState='', config=null, toastTimer=0;
let cart=[];
try {const saved=JSON.parse(localStorage.getItem('pizzalato-bag-v1')||'[]');if(Array.isArray(saved)) cart=saved.filter(l=>byId.has(l.id)&&Number.isInteger(l.qty)&&l.qty>=1&&l.qty<=99&&Number.isFinite(l.price)&&l.price>0&&typeof l.label==='string'&&typeof l.key==='string');}catch{}
const modal=$('#modal');
function save(){try{localStorage.setItem('pizzalato-bag-v1',JSON.stringify(cart));}catch{}$('#bag-count').textContent=cart.reduce((n,l)=>n+l.qty,0);}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2200);}
function goSlide(n){
  const changed = n!==slide;
  slide=(n+campaigns.length)%campaigns.length;const c=campaigns[slide];$('#hero-title').innerHTML=esc(c.words[0])+'<br><em>'+esc(c.words[1])+'</em>';$('#offer-label').textContent=c.label;$('#hero-desc').textContent=c.desc;$('#hero-photo').style.backgroundImage='url("assets/'+c.img+'.webp")';if(changed && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  $('#hero-copy').animate([{opacity:.3,transform:'translateX(-7px)'},{opacity:1,transform:'translateX(0)'}],{duration:230,easing:'ease-out'});
  $('#hero-photo').animate([{opacity:.68},{opacity:1}],{duration:260,easing:'ease-out'});
  }
  $('#price-pre').textContent=c.prefix;$('#hero-price').textContent=money(byId.get(c.id).variants[0][1]);$('#dots').innerHTML=campaigns.map((a,i)=>'<button aria-label="Show '+esc(a.words.join(' '))+'" aria-pressed="'+(i===slide)+'" class="'+(i===slide?'current':'')+'" data-slide="'+i+'"></button>').join('');}
function chooseCategory(value,scroll=false){category=value;query='';$('#search').value='';$('#searchbox').hidden=true;$('#search-toggle').setAttribute('aria-expanded','false');drawMenu();if(scroll)$('#menu').scrollIntoView();}
function drawMenu(){
  $('#categories').innerHTML=categories.map(c=>'<button data-cat="'+esc(c)+'" aria-pressed="'+(!query&&c===category)+'"><i data-icon="'+esc(c)+'"></i>'+esc(c)+'</button>').join('');
  const found=query?items.filter(p=>[p.name,p.desc,p.cat,p.family].join(' ').toLowerCase().includes(query.toLowerCase())):category==='Deals'?featured.map(id=>byId.get(id)):items.filter(p=>p.cat===category);
  $('#kicker').textContent=query?'MENU SEARCH':categoryHeaders[category][0];$('#list-title').textContent=query?'Search results':categoryHeaders[category][1];$('#item-count').textContent=found.length+' '+(found.length===1?'item':'items');
  $('#products').innerHTML=found.map(p=>'<article class="product"><button class="photo" data-item="'+p.id+'" aria-label="Choose '+esc(p.name)+'"><img loading="lazy" decoding="async" src="'+asset(p)+'" alt="">'+(tags[p.id]?'<span class="tag">'+tags[p.id]+'</span>':'')+'</button><div class="card-content"><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><div class="card-end"><strong>'+(p.variants.length>1?'<span class="from">From </span>':'')+money(p.variants[0][1])+'</strong><button class="add" data-item="'+p.id+'" aria-label="Add '+esc(p.name)+'"><i data-icon="plus"></i></button></div></div></article>').join('')||'<p class="empty">No items match “'+esc(query)+'”. Try a flavour or another menu item.</p>';
  icons($('#menu'));
}
function openDialog(type,html){modalState=type;$('#modal-inner').innerHTML=html;icons(modal);if(!modal.open)modal.showModal();modal.scrollTop=0;}
function heading(title,sub=''){return '<div class="dialog-head"><div><h2 id="dialog-title">'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div><button class="x" data-close aria-label="Close dialog"><i data-icon="close"></i></button></div>';}
function step(qty,kind,id=''){return '<div class="stepper"><button data-step="'+kind+'" data-index="'+id+'" data-delta="-1" aria-label="Decrease quantity" '+(kind==='product'&&qty===1?'disabled':'')+'>−</button><b>'+qty+'</b><button data-step="'+kind+'" data-index="'+id+'" data-delta="1" aria-label="Increase quantity" '+(qty>=99?'disabled':'')+'>+</button></div>';}
function openProduct(id){const p=byId.get(id);config={p,variant:0,qty:1,extras:[],choices:(p.choices||[]).map(c=>c.options[0])};drawProduct();}
function extraPrice(index){const x=config.p.addons[index][1];return Array.isArray(x)?x[config.variant]:x;}
function unitPrice(){return config.p.variants[config.variant][1]+config.extras.reduce((sum,i)=>sum+extraPrice(i),0);}
function drawProduct(){
  const {p,qty,variant,choices,extras}=config;
  const sizes=p.variants.length>1?'<fieldset><legend>Choose a size or serving</legend><div class="option-group">'+p.variants.map(([v],i)=>'<button class="opt" data-variant="'+i+'" aria-pressed="'+(variant===i)+'">'+esc(v)+'</button>').join('')+'</div></fieldset>':'';
  const options=(p.choices||[]).map((c,i)=>'<label class="field"><span class="field-label">'+esc(c.label)+'</span><select data-choice="'+i+'">'+c.options.map(v=>'<option '+(choices[i]===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>').join('');
  const addons=p.addons?'<fieldset><legend>Add extras</legend>'+p.addons.map(([name],i)=>'<label class="addon"><span><input type="checkbox" data-extra="'+i+'" '+(extras.includes(i)?'checked':'')+'>'+esc(name)+'</span><span>+ '+money(extraPrice(i))+'</span></label>').join('')+'</fieldset>':'';
  openDialog('product',heading(p.name,p.family||p.cat)+'<div class="dialog-photo"><img src="'+asset(p)+'" alt=""></div><div class="details" style="padding-top:15px"><p>'+esc(p.variantDescriptions?.[variant]||p.desc)+'</p>'+sizes+options+addons+'</div><div class="dialog-bottom">'+step(qty,'product')+'<button class="primary" id="add-now">Add to bag · '+money(unitPrice()*qty)+'</button></div>');
}
function redrawPreserved(render,selector){const y=modal.scrollTop;render();modal.scrollTop=y;modal.querySelector(selector)?.focus({preventScroll:true});}
function addConfigured(){
  const {p,variant,qty,choices,extras}=config;
  const key=JSON.stringify([p.id,variant,choices,[...extras].sort()]);const existing=cart.find(l=>l.key===key);
  if(existing&&existing.qty+qty>99){toast('A bag can hold up to 99 of each selection.');return;}
  const label=[p.variants.length>1?p.variants[variant][0]:'',...choices.map((v,i)=>p.choices[i].label+': '+v),...extras.map(i=>p.addons[i][0])].filter(Boolean).join(' · ');
  if(existing)existing.qty+=qty;else cart.push({key,id:p.id,label,qty,price:unitPrice()});save();modal.close();toast(p.name+' added to your bag');
}
const order={method:'Takeaway',address:'',name:'',notes:''};
const total=()=>cart.reduce((n,l)=>n+l.qty*l.price,0);
function drawCart(){
  if(!cart.length){openDialog('cart',heading('My bag')+'<div class="details"><p>Your bag is empty. Choose a deal or explore the menu to get started.</p><button class="primary wide" data-browse>Explore the menu</button></div>');return;}
  const rows=cart.map((l,i)=>'<div class="cartline"><div><strong>'+esc(byId.get(l.id).name)+'</strong><small>'+esc(l.label)+'</small>'+step(l.qty,'cart',i)+'</div><strong>'+money(l.price*l.qty)+'</strong></div>').join('');
  openDialog('cart',heading('My bag')+'<div class="details">'+rows+'<div class="cart-total"><span>Subtotal</span><span>'+money(total())+'</span></div><p class="quiet">The Chakri Road team will confirm availability, any delivery charge and the final total.</p><button class="primary wide" id="review">Review order</button></div>');
}
function drawReview(){
  openDialog('review',heading('Review your order','Pizzalato · Chakri Road, Rawalpindi')+'<form class="details" id="order-form"><fieldset><legend>Order type</legend><div class="option-group">'+['Takeaway','Delivery'].map(m=>'<button type="button" class="opt" data-method="'+m+'" aria-pressed="'+(order.method===m)+'">'+m+'</button>').join('')+'</div></fieldset><label class="field"><span class="field-label">Name</span><input id="customer-name" autocomplete="given-name" maxlength="70" value="'+esc(order.name)+'" required></label>'+(order.method==='Delivery'?'<label class="field"><span class="field-label">Delivery address</span><textarea id="address" autocomplete="street-address" maxlength="400" rows="2" required>'+esc(order.address)+'</textarea></label>':'')+'<label class="field"><span class="field-label">Order notes (optional)</span><textarea id="notes" maxlength="350" rows="2">'+esc(order.notes)+'</textarea></label><div class="cart-total"><span>Subtotal</span><span>'+money(total())+'</span></div><p class="quiet">Continue to WhatsApp to review and send your request to the restaurant. The team will confirm your order in chat.</p><button type="submit" class="primary wide">Continue to WhatsApp</button></form>');
}
function draftMessage(){return ['Hello Pizzalato! I’d like to request '+order.method.toLowerCase()+'.','Name: '+order.name.trim(),...(order.method==='Delivery'?['Address: '+order.address.trim()]:[]),'',...cart.map(l=>l.qty+' × '+byId.get(l.id).name+(l.label?' ('+l.label+')':'')+' — '+money(l.price*l.qty)),'','Menu subtotal: '+money(total()),...(order.notes.trim()?['Notes: '+order.notes.trim()]:[]),'Please confirm availability and the final total.'].join('\n');}
function locationDialog(){openDialog('location',heading('Our location')+'<div class="details"><div class="location-info"><i data-icon="pin"></i><div><strong>Chakri Road</strong><p>Lower Ground, Fazal Plaza, Chakri Road, Rawalpindi</p></div></div><p>Dine-in, takeaway and home delivery. Contact the branch to check delivery to your area.</p><a class="contact-link" href="tel:+92515126376"><i data-icon="phone"></i>051 5126376</a><a class="contact-link" href="https://wa.me/923482126376">WhatsApp · 0348 2126376</a></div>');}
function rememberForm(){order.name=$('#customer-name')?.value??order.name;order.address=$('#address')?.value??order.address;order.notes=$('#notes')?.value??order.notes;}
window.pizzalatoBack=()=>{if(!modal.open)return false;if(modalState==='review'){rememberForm();drawCart();}else modal.close();return true;};
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
modal.addEventListener('change',e=>{if(e.target.hasAttribute('data-choice'))config.choices[+e.target.dataset.choice]=e.target.value;if(e.target.hasAttribute('data-extra')){const i=+e.target.dataset.extra;config.extras=e.target.checked?[...config.extras,i]:config.extras.filter(x=>x!==i);$('#add-now').textContent='Add to bag · '+money(unitPrice()*config.qty);}});
modal.addEventListener('submit',e=>{if(e.target.id!=='order-form')return;e.preventDefault();rememberForm();if(!order.name.trim()||(order.method==='Delivery'&&!order.address.trim())){toast('Please enter your name and delivery details.');return;}window.location.href='https://wa.me/923482126376?text='+encodeURIComponent(draftMessage());});
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  if(b.hasAttribute('data-location'))return locationDialog();
  if(b.dataset.cat)return chooseCategory(b.dataset.cat);
  if(b.dataset.item)return openProduct(b.dataset.item);
  if(b.hasAttribute('data-close'))return modal.close();
  if(b.hasAttribute('data-browse')){modal.close();$('#menu').scrollIntoView();return;}
  if(b.hasAttribute('data-slide'))return goSlide(+b.dataset.slide);
  if(b.hasAttribute('data-variant')){config.variant=+b.dataset.variant;return redrawPreserved(drawProduct,'[data-variant="'+config.variant+'"]');}
  if(b.dataset.method){rememberForm();order.method=b.dataset.method;return redrawPreserved(drawReview,'[data-method="'+order.method+'"]');}
  if(b.dataset.step==='product'){config.qty=Math.max(1,Math.min(99,config.qty+Number(b.dataset.delta)));return redrawPreserved(drawProduct,'[data-delta="'+b.dataset.delta+'"]');}
  if(b.dataset.step==='cart'){const i=+b.dataset.index;cart[i].qty+=Number(b.dataset.delta);if(cart[i].qty<=0)cart.splice(i,1);save();return redrawPreserved(drawCart,'[data-index="'+i+'"][data-delta="'+b.dataset.delta+'"]');}
  switch(b.id){
    case 'prev':return goSlide(slide-1);case 'next':return goSlide(slide+1);
    case 'hero-order':return openProduct(campaigns[slide].id);
    case 'nav-deals':return chooseCategory('Deals',true);
    case 'bag':return drawCart();case 'add-now':return addConfigured();case 'review':return drawReview();
    case 'search-toggle':if(!$('#searchbox').hidden){chooseCategory(category);return;}$('#searchbox').hidden=false;b.setAttribute('aria-expanded','true');$('#search').focus();return;
    case 'clear-search':chooseCategory(category);$('#search-toggle').focus();return;
  }
});
$('#search').addEventListener('input',e=>{query=e.target.value.trim();drawMenu();});
let touchX=0,touchY=0;const hero=$('.hero');hero.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*2)goSlide(slide+(dx<0?1:-1));},{passive:true});
if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*7+'px');hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*5+'px');});hero.addEventListener('pointerleave',()=>{hero.style.removeProperty('--mx');hero.style.removeProperty('--my');});}
$('#footer-phone').href='tel:+92515126376';$('#footer-phone').textContent='051 5126376';
icons();goSlide(0);drawMenu();save();

(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = value => 'Rs. ' + value.toLocaleString('en-PK');
  const menu = window.MENU || [];
  const byId = new Map(menu.map(item => [item.id, item]));
  const weekly=window.pizzaWeekly;
  function refreshWeekly(){
    for(const [id,p] of byId)if(p.mystery)byId.delete(id);
    const current=weekly.pick();
    byId.set(current.id,current);
    cart=cart.filter(row=>byId.has(row.id));
  }
  const categories = [...new Set(menu.map(item => item.cat))];
  const bagKey = 'pizzalato-bag-v1';
  const whatsapp = 'https://wa.me/923482126376?text=';
  let category = 'Deals', query = '', selection = null, cart = [], toastTimer;
  const count = value => Math.max(1, Math.min(20, Math.floor(Number(value) || 1)));
  const productDialog = $('#product-dialog'), cartDialog = $('#cart-dialog');
  const photo = (key, className, alt) => window.foodPhoto(key, className || '', alt || 'Pizzalato food');
  document.querySelectorAll('[data-category-photo]').forEach(element=>{
    element.innerHTML=photo(element.dataset.categoryPhoto,'',element.dataset.photoAlt || 'Pizzalato food');
  });

  if(weekly)refreshWeekly();
  weekly?.mount('#weekly',item=>{refreshWeekly();openProduct(item.id)});
  window.addEventListener('pizzalato-week',()=>{
    if(selection?.p.mystery && selection.p.id!==weekly.pick().id)productDialog.close();
    refreshWeekly();renderCart();
  });
  function normalSelection(item, variant, choices, extras) {
    if (!Number.isInteger(variant) || !item.variants[variant]) variant = 0;
    return {p:item, variant, qty:1,
      choices:(item.choices || []).map((choice,i) => choice.options.includes(choices?.[i]) ? choices[i] : choice.options[0]),
      extras:[...new Set(Array.isArray(extras) ? extras : [])].filter(i => Number.isInteger(i) && item.addons?.[i]).sort((a,b)=>a-b)};
  }
  function extraPrice(config, index) {
    const price = config.p.addons[index][1];
    return Array.isArray(price) ? price[config.variant] : price;
  }
  function unitPrice(config) {
    return config.p.variants[config.variant][1] + config.extras.reduce((total,i)=>total+extraPrice(config,i),0);
  }
  function selectionKey(config) { return JSON.stringify([config.p.id,config.variant,config.choices,config.extras]); }
  function selectionLabel(config) {
    if(config.p.mystery)return config.p.desc;
    return [config.p.variants.length > 1 ? config.p.variants[config.variant][0] : '',
      ...config.choices.map((choice,i)=>config.p.choices[i].label+': '+choice),
      ...config.extras.map(i=>config.p.addons[i][0]),
      config.p.drink ? config.p.drink+' Coca-Cola' : ''].filter(Boolean).join(' · ');
  }
  function lineFor(config, qty) {
    return {key:selectionKey(config),id:config.p.id,label:selectionLabel(config),qty:count(qty),price:unitPrice(config)};
  }
  try {
    const saved = JSON.parse(localStorage.getItem(bagKey) || '[]');
    if (Array.isArray(saved)) for (const row of saved.slice(0,100)) {
      if (!row || typeof row.key !== 'string') continue;
      let parts;
      try { parts=JSON.parse(row.key); } catch { continue; }
      if (!Array.isArray(parts) || parts.length !== 4 || parts[0] !== row.id) continue;
      const item=byId.get(row.id);
      if (!item || item.inquiryOnly || !Number.isInteger(row.qty) || row.qty < 1) continue;
      const line=lineFor(normalSelection(item,parts[1],parts[2],parts[3]),row.qty);
      const existing=cart.find(entry=>entry.key===line.key);
      if (existing) existing.qty=count(existing.qty+line.qty); else cart.push(line);
    }
  } catch { /* An unavailable bag never prevents browsing or ordering. */ }

  function imageMarkup(item, variant=0) {
    if(item.mystery)return weekly.picture(item);
    const photoKey=item.variantPhotos?.[variant] || item.photo;
    if (!photoKey) return '';
    const beverage=item.drink ? (item.drink==='1.5 L'?'coke-large':'coke-small') : '';
    const drinkMarkup=beverage ? window.drinkPanel(beverage,item.drink.startsWith('2 ×')) : '';
    const expand = photoKey==='express' || photoKey==='original-matka-pizza'
      ? `<button type="button" class="expand-food" aria-label="View full ${esc(item.name)} photo" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="4,9 4,4 9,4"/><polyline points="15,4 20,4 20,9"/><polyline points="20,15 20,20 15,20"/><polyline points="9,20 4,20 4,15"/></svg>
        </button>` : '';
    return `<div data-photo="${esc(photoKey)}" class="deal-photo ${beverage?'with-drink':''} ${photoKey==='express'?'wide-photo':''}">${photo(photoKey,'',item.name)}${drinkMarkup}${item.badge?`<span class="deal-badge">${esc(item.badge)}</span>`:''}${expand}</div>`;
  }
  function priceMarkup(item) {return `${item.variants.length>1?'<small>From </small>':''}${money(item.variants[0][1])}`;}
  function card(item, featured=false) {
    return `<article class="${featured?'featured-card':'product-card'}"${item.photo==='express'?' data-format="wide"':''}>${imageMarkup(item)}<div class="${featured?'featured-card-body':'product-card-body'}"><h3>${esc(item.name)}</h3><p>${esc(item.desc)}</p>${item.note?`<p class="card-note">${esc(item.note)}</p>`:''}<div class="card-bottom"><strong class="price">${priceMarkup(item)}</strong><button class="card-add" type="button" data-product="${esc(item.id)}" aria-label="Choose ${esc(item.name)}">${item.inquiryOnly?'Enquire':item.cat==='Deals'?'Choose deal':'Choose'}<span aria-hidden="true">+</span></button></div></div></article>`;
  }
  $('#featured-deals').innerHTML=['small-pizza-feast','double-delight','family-deal','pizzalato-express'].map(id=>card(byId.get(id),true)).join('');
  const spotlights={Pizzas:['pizza','Pizza, your way.','Choose your favourite flavour, size and extras.'],Burgers:['burger','Big burger energy.','Choose a burger and make it yours.'],Starters:['wings','Start with something good.','Wings, garlic bread and more to share.'],Sides:['fries','A little on the side.','Fries, chicken and your favourite extras.'],Drinks:['coke-large','Coca-Cola','345 ml or 1.5 L']};
  function renderMenu() {
    $('#categories').innerHTML=categories.map(name=>`<button type="button" data-category="${esc(name)}" aria-pressed="${name===category}">${esc(name)}</button>`).join('');
    const term=query.trim().toLowerCase().replace(/\bcoke\b|coca\s*cola/g,'coca-cola');
    const found=menu.filter(item=>(term || item.cat===category) && (!term || `${item.name} ${item.cat} ${item.desc}`.toLowerCase().includes(term)));
    $('#menu-category-title').textContent=term?'Search results':category;
    $('#product-count').textContent=`${found.length} ${found.length===1?'item':'items'}`;
    const spotlight=spotlights[category];
    const showSpotlight=!term && category!=='Deals' && !!spotlight;
    $('#category-spotlight').hidden=!showSpotlight;
    if(showSpotlight) $('#category-spotlight').innerHTML=`${photo(spotlight[0],'',spotlight[1])}<div><h3>${esc(spotlight[1])}</h3><p>${esc(spotlight[2])}</p></div>`;
    $('#products').classList.toggle('text-menu',!found.some(item=>item.photo));
    $('#products').innerHTML=found.length?found.map(item=>card(item)).join(''):`<p class="menu-empty">No items found. Try another flavour or clear your search.</p>`;
  }

  function optionMarkup() {
    const p=selection.p;
    const sizes=p.variants.length>1?`<fieldset class="option-group"><legend>Choose a size or serving</legend><div class="variant-options">${p.variants.map(([label,price],i)=>`<button type="button" data-variant="${i}" aria-pressed="${i===selection.variant}"><span>${esc(label)}</span><small>${money(price)}</small></button>`).join('')}</div></fieldset>`:'';
    const choices=(p.choices||[]).map((choice,i)=>`<label class="option-group"><span>${esc(choice.label)}</span><select data-choice="${i}">${choice.options.map(value=>`<option value="${esc(value)}"${selection.choices[i]===value?' selected':''}>${esc(value)}</option>`).join('')}</select></label>`).join('');
    const addons=p.addons?.length?`<fieldset class="option-group"><legend>Add extras</legend>${p.addons.map(([name],i)=>`<label class="addon-option"><span><input type="checkbox" data-extra="${i}"${selection.extras.includes(i)?' checked':''}>${esc(name)}</span><span>+ ${money(extraPrice(selection,i))}</span></label>`).join('')}</fieldset>`:'';
    return sizes+choices+addons;
  }
  function updateProductPrice() {
    selection.qty=count($('#product-quantity').value);
    $('#product-quantity').value=selection.qty;
    $('#product-price').textContent=money(unitPrice(selection)*selection.qty);
    $('#add-to-bag').classList.toggle('wa-order',!!selection.p.inquiryOnly);
    $('#add-to-bag').textContent=selection.p.inquiryOnly?'Ask on WhatsApp':'Add to bag';
  }
  function openProduct(id, flavour) {
    const item=byId.get(id); if(!item) return;
    selection=normalSelection(item,0,id==='midnight-pizza'?[flavour]:[],[]);
    $('#product-dialog .eyebrow').textContent=item.mystery?'WEEKLY MYSTERY DEAL':'MAKE IT YOURS';
    $('#product-title').textContent=item.name;
    $('#product-desc').textContent=item.variantDescriptions?.[0]||item.desc;
    $('#product-note').hidden=!item.note;
    $('#product-note').textContent=item.note||'';
    $('#product-image').hidden=!item.photo;
    $('#product-image').innerHTML=imageMarkup(item);
    $('#product-options').innerHTML=optionMarkup();
    $('#product-quantity').value=1;
    updateProductPrice();
    if(!productDialog.open) productDialog.showModal();
    productDialog.scrollTop=0;
  }
  function toast(message) {
    clearTimeout(toastTimer); $('#toast').textContent=message; $('#toast').hidden=false;
    toastTimer=setTimeout(()=>{$('#toast').hidden=true;},2400);
  }
  function renderCart() {
    const totalCount=cart.reduce((sum,line)=>sum+line.qty,0), subtotal=cart.reduce((sum,line)=>sum+line.qty*line.price,0);
    $('#cart-count').textContent=totalCount;
    $('#cart-button').setAttribute('aria-label',`Open bag, ${totalCount} ${totalCount===1?'item':'items'}`);
    $('#mobile-bag').hidden=!totalCount;
    $('#mobile-total').textContent=money(subtotal);
    $('#mobile-bag').setAttribute('aria-label',`View bag, ${totalCount} items, ${money(subtotal)}`);
    $('#cart-empty').hidden=!!totalCount; $('#cart-form').hidden=!totalCount;
    $('#cart-subtotal').textContent=money(subtotal);
    $('#cart-items').innerHTML=cart.map((line,i)=>`<article class="cart-item"><div class="cart-item-top"><div><h3>${esc(byId.get(line.id).name)}</h3><p>${esc(line.label)}</p></div><button type="button" class="remove-item" data-remove="${i}" aria-label="Remove ${esc(byId.get(line.id).name)}">Remove</button></div><div class="cart-item-bottom"><div class="cart-quantity"><button type="button" data-quantity="${i}" data-step="-1" aria-label="Decrease ${esc(byId.get(line.id).name)} quantity">−</button><span>${line.qty}</span><button type="button" data-quantity="${i}" data-step="1" aria-label="Increase ${esc(byId.get(line.id).name)} quantity"${line.qty>=20?' disabled':''}>+</button></div><strong>${money(line.qty*line.price)}</strong></div></article>`).join('');
    try {localStorage.setItem(bagKey,JSON.stringify(cart));} catch {}
  }
  function addProduct() {
    if(!selection) return;
    updateProductPrice();
    if(selection.p.mystery && selection.p.id!==weekly.pick().id){productDialog.close();refreshWeekly();renderCart();toast('A new weekly deal is available.');return}
    if(selection.p.inquiryOnly) {
      const message=`Hello Pizzalato! I’d like to ask about ${selection.p.name}.\n${selectionLabel(selection)}\nQuantity: ${selection.qty}\nListed total: ${money(unitPrice(selection)*selection.qty)}\n${selection.p.note||''}`;
      window.open(whatsapp+encodeURIComponent(message),'_blank','noopener,noreferrer'); return;
    }
    const line=lineFor(selection,selection.qty),existing=cart.find(row=>row.key===line.key);
    if(existing && existing.qty+line.qty>20){toast('Your bag already contains this selection. You can add up to 20.');return;}
    if(existing)existing.qty+=line.qty;else cart.push(line);
    renderCart();productDialog.close();toast(selection.p.name+' added to your bag.');
  }
  function openCart(){renderCart();if(!cartDialog.open)cartDialog.showModal();}
  function syncOrderMode(mode) {
    if(!['delivery','takeaway'].includes(mode))return;
    $('#order-mode').value=mode;
    const delivery=mode==='delivery';
    $('#address-wrap').hidden=!delivery;$('#customer-address').required=delivery;
    document.querySelectorAll('[data-order-mode]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.orderMode===mode));
    });
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button,a');if(!button)return;
    if(button.dataset.orderMode)return syncOrderMode(button.dataset.orderMode);
    if(button.dataset.product) return openProduct(button.dataset.product,button.dataset.flavour);
    if(button.dataset.category) {
      if(!categories.includes(button.dataset.category))return;
      category=button.dataset.category;query='';$('#menu-search').value='';renderMenu();$('#categories').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});return;
    }
    if(button.hasAttribute('data-close-product'))return productDialog.close();
    if(button.hasAttribute('data-close-cart'))return cartDialog.close();
    if(button.hasAttribute('data-variant')&&selection) {
      const variant=Number(button.dataset.variant);if(!selection.p.variants[variant])return;
      selection.variant=variant;$('#product-options').innerHTML=optionMarkup();
      $('#product-desc').textContent=selection.p.variantDescriptions?.[variant]||selection.p.desc;
      if(selection.p.variantPhotos)$('#product-image').innerHTML=imageMarkup(selection.p,variant);
      updateProductPrice();$('#product-options').querySelector(`[data-variant="${variant}"]`)?.focus();return;
    }
    if(button.hasAttribute('data-remove')) {const index=Number(button.dataset.remove);cart.splice(index,1);renderCart();($('#cart-items').querySelector(`[data-remove="${Math.min(index,cart.length-1)}"]`)||$('[data-close-cart]')).focus();return;}
    if(button.hasAttribute('data-quantity')) {
      const index=Number(button.dataset.quantity),line=cart[index];if(!line)return;
      const qty=line.qty+Number(button.dataset.step);if(qty<1)cart.splice(index,1);else line.qty=count(qty);
      renderCart();($('#cart-items').querySelector(`[data-quantity="${Math.min(index,cart.length-1)}"][data-step="${button.dataset.step}"]`)||$('[data-close-cart]')).focus();return;
    }
  });
  $('#product-options').addEventListener('change',event=>{
    if(!selection)return;
    if(event.target.hasAttribute('data-choice')){
      const index=Number(event.target.dataset.choice);if(selection.p.choices[index]?.options.includes(event.target.value))selection.choices[index]=event.target.value;
    }
    if(event.target.hasAttribute('data-extra')){
      const index=Number(event.target.dataset.extra);if(!selection.p.addons?.[index])return;
      selection.extras=event.target.checked?[...new Set([...selection.extras,index])]:selection.extras.filter(value=>value!==index);
      selection.extras.sort((a,b)=>a-b);
    }
    updateProductPrice();
  });
  $('#product-quantity').addEventListener('change',updateProductPrice);
  $('#add-to-bag').addEventListener('click',addProduct);
  $('#cart-button').addEventListener('click',openCart);
  $('#mobile-bag').addEventListener('click',openCart);
  $('#menu-search').addEventListener('input',event=>{query=event.target.value;renderMenu();});
  $('#order-mode').addEventListener('change',()=>syncOrderMode($('#order-mode').value));
  $('#cart-form').addEventListener('submit',event=>{
    event.preventDefault();if(!cart.length||!event.currentTarget.reportValidity())return;
    if(cart.some(row=>row.id.startsWith('mystery-') && row.id!==weekly.pick().id)){refreshWeekly();renderCart();alert('The weekly deal changed. Please review your bag.');return}
    const delivery=$('#order-mode').value==='delivery';
    if(!$('#customer-name').value.trim()){ $('#customer-name').focus();toast('Please enter your name.');return; }
    if(delivery && !$('#customer-address').value.trim()){ $('#customer-address').focus();toast('Please enter your delivery address.');return; }
    const lines=cart.map(line=>`${line.qty} × ${byId.get(line.id).name}${line.label?' — '+line.label:''}: ${money(line.qty*line.price)}`);
    const subtotal=cart.reduce((sum,line)=>sum+line.qty*line.price,0);
    const message=['Hello Pizzalato! I’d like to place an order.','',...lines,'',`Subtotal: ${money(subtotal)}`,`Order: ${delivery?'Home delivery':'Takeaway'}`,`Name: ${$('#customer-name').value.trim()}`,delivery?`Address: ${$('#customer-address').value.trim()}`:'',$('#order-notes').value.trim()?`Notes: ${$('#order-notes').value.trim()}`:'','Please confirm availability, any delivery charges and the final total.'].filter(Boolean).join('\n');
    window.open(whatsapp+encodeURIComponent(message),'_blank','noopener,noreferrer');
  });
  for(const dialog of [productDialog,cartDialog])dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  renderMenu();renderCart();syncOrderMode($('#order-mode').value);
})();

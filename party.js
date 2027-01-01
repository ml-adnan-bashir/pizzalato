(()=>{
'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icons={
 bag:'M4 8h16l1 13H3L4 8ZM9 10V6a3 3 0 0 1 6 0v4',

 group:'M2 20v-1a6 6 0 0 1 12 0v1M8 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM16 3a4 4 0 0 1 0 7m1 4q5 .5 5 6',
 plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',minus:'M5 12h14',
 receipt:'M4 2l4 2 4-2 4 2 4-2v20l-4-2-4 2-4-2-4 2ZM8 9h8m-8 5h5',

 truck:'M3 17V5h12v12H8M15 9h4l3 5v3h-2M6 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm12 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z'
};
const icon=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const money=n=>'Rs. '+n.toLocaleString('en-US');
const weekly=window.pizzaWeekly,menu=window.MENU.filter(p=>!p.inquiryOnly);
const dish=id=>menu.find(p=>p.id===id)||(id===weekly.pick().id?weekly.pick():undefined);
const modal=$('#dialog'),key='pizzalato-party-v1';
let person=0,cat='Deals',quantity=1;
const price=x=>dish(x.id).variants[x.v][1]+x.extras.reduce((sum,i)=>sum+extraCost(dish(x.id),i,x.v),0);
const extraCost=(p,i,v)=>{const a=p.addons[i][1];return Array.isArray(a)?a[v]:a};
const subtotal=t=>t.items.reduce((n,x)=>n+x.qty*price(x),0);

const count=t=>t.items.reduce((a,x)=>a+x.qty,0);
const action=(a,label,cls='',attrs='')=>`<button type="button" class="${cls}" data-a="${a}" ${attrs}>${label}</button>`;
const pill=(a,label,on)=>action(a,label,'pill',`aria-pressed="${on}"`);
const pic=(p,v=0)=>p.mystery?weekly.picture(p):!p.photo?'<div class="pic no-photo" aria-hidden="true">'+icon('bag')+'</div>':`<div class="pic">${foodPhoto(p.variantPhotos?.[v]||p.photo,'',p.name)}${p.drink?drinkPanel(p.drink==='1.5 L'?'coke-large':'coke-small',p.drink.startsWith('2 ×')):''}</div>`;
let timeout;
function toast(str){$('#toast').textContent=str;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2300)}
function show(title,body){
 modal.innerHTML=`<div class="row"><h2 id="title">${title}</h2>${action('close',icon('close'),'round','aria-label="Close"')}</div>${body}`;
 if(!modal.open)modal.showModal();
 if(title!=="Your bag")modal.scrollTop=0;
}
function shares(t){
 const parts=t.people.map(()=>0);
 let shared=0;
 for(const x of t.items){let n=price(x)*x.qty;if(x.who===0)shared+=n;else parts[x.who-1]+=n}
 return parts.map((n,i)=>n+Math.floor(shared/parts.length)+Number(i<shared%parts.length));
}
function ticket(t,edit=false){
 const items=[0,...t.people.map((_,i)=>i+1)].map(who=>{
 const lines=t.items.map((x,i)=>{
 if(x.who!==who)return '';
 const p=dish(x.id);
 const mods=[p.mystery?p.desc:'',p.variants.length>1?p.variants[x.v][0]:'',...x.options,...x.extras.map(k=>p.addons[k][0])].filter(Boolean);
 return `<div class="item"><div class="row"><strong>${edit?'':x.qty+' × '}${p.name}</strong><b>${money(price(x)*x.qty)}</b></div>
 ${mods.length?`<small>${mods.join(' · ')}</small>`:''}
 ${edit?`<div class="qty">${action('minus:'+i,icon('minus'),'','aria-label="Remove one '+p.name+'"')}${x.qty}${action('plus:'+i,icon('plus'),'','aria-label="Add one '+p.name+'"')}</div>`:''}</div>`
 }).join('');
 return lines?`<div class="batch"><div class="cap">${who?esc(t.people[who-1]):'For everyone'}</div>${lines}</div>`:''
 }).join('');
 return `${items}
 <div class="bill">${t.mode==='Delivery'?`<div class="row"><span>Delivery fee</span><span>Confirmed on WhatsApp</span></div>`:''}
 <div class="row sum"><strong>Food subtotal</strong><strong>${money(subtotal(t))}</strong></div></div>
 ${t.people.length>1?`<details open><summary>Split by person</summary>${shares(t).map((n,i)=>`<div class="row"><span>${esc(t.people[i])}</span><b>${money(n)}</b></div>`).join('')}<small>Shared food is split evenly. Delivery is excluded.</small></details>`:''}`
}
function product(id){
 const p=dish(id), t=draft; quantity=1;
 show(p.name,`<form id="product" data-id="${id}">${pic(p)}<p id="desc">${p.variantDescriptions?.[0]||p.desc}</p>
 <label>For<select name="who">${['Everyone',...t.people].map((s,i)=>`<option value="${i}" ${person===i?'selected':''}>${esc(s)}</option>`).join('')}</select></label>
 <label ${p.variants.length<2?'hidden':''}>Size<select name="variant">${p.variants.map(([l,n],i)=>`<option value="${i}">${l} · ${money(n)}</option>`).join('')}</select></label>
 ${(p.choices||[]).map(c=>`<label>${c.label}<select name="choice">${c.options.map(s=>`<option>${s}</option>`).join('')}</select></label>`).join('')}
 <div id="extras"></div>
 <div class="row">Quantity<div class="qty"><button type="button" data-a="dec" aria-label="Decrease quantity">−</button><span id="quantity">1</span><button type="button" data-a="inc" aria-label="Increase quantity">+</button></div></div><button class="wide primary" id="add"></button></form>`);
 const form=$('#product');
 function calc(){
 const v=Number(form.elements.variant.value);
 let amount=p.variants[v][1];
 (p.addons||[]).forEach((a,i)=>{const cost=extraCost(p,i,v);$('#extra'+i).textContent=' + '+money(cost);if($('#check'+i).checked)amount+=cost});
 $('#add').textContent='Add to bag · '+money(amount*quantity)
 }
 $('#extras').innerHTML=(p.addons||[]).map(([l],i)=>`<label class="option"><input name="extra" value="${i}" type="checkbox" id="check${i}">${l}<small id="extra${i}"></small></label>`).join('');
 form.onchange=e=>{if(e.target.name==='variant'){form.querySelector('.pic').outerHTML=pic(p,+e.target.value);$('#desc').textContent=p.variantDescriptions?.[+e.target.value]||p.desc}calc()};form.reprice=calc;calc()
}

const blank=()=>({people:['You'],items:[],mode:'Delivery'});
function restore(){
  try{
    const d=JSON.parse(sessionStorage.getItem(key));
    if(!d||!['Delivery','Takeaway'].includes(d.mode)||!Array.isArray(d.people)||!d.people.length||
      d.people.some(n=>typeof n!=='string'||!n.trim()||n.length>24))return blank();
    d.items=d.items.filter(x=>{
      const p=dish(x.id);
      return p&&Number.isInteger(x.who)&&x.who>=0&&x.who<=d.people.length&&
        Number.isInteger(x.qty)&&x.qty>=1&&x.qty<=99&&Number.isInteger(x.v)&&p.variants[x.v]&&
        Array.isArray(x.options)&&x.options.length===(p.choices||[]).length&&
        x.options.every((v,i)=>p.choices[i].options.includes(v))&&
        Array.isArray(x.extras)&&x.extras.every(i=>Number.isInteger(i)&&p.addons?.[i]);
    });
    return {people:d.people,items:d.items,mode:d.mode};
  }catch{return blank()}
}
let draft=restore();
const mobile=()=>matchMedia('(max-width:850px)').matches;
const forName=who=>who?draft.people[who-1]:'Everyone';
const personButton=()=>action('person',icon('plus')+'Add person','add');
function bag(){
  const t=draft;
  return `<div class="seg">${['Delivery','Takeaway'].map(m=>pill('mode:'+m,icon(m==='Delivery'?'truck':'bag')+m,t.mode===m)).join('')}</div>
  ${t.items.length?ticket(t,true)+action('review','Review party order','primary wide')+action('clear','Clear bag','link wide'):
    `<div class="empty">${icon('receipt')}<h3>One order, separate shares</h3><p>Choose something for the group or pick a name to start their order.</p>${personButton()}</div>`}`
}
function render(){
  try{sessionStorage.setItem(key,JSON.stringify(draft))}catch{}
  $('#people').innerHTML=['Everyone',...draft.people].map((s,i)=>pill('who:'+i,(i===0?icon('group'):'')+esc(s),i===person)).join('')+
    personButton()+action('edit','Edit names','manage');
  $('#bill').innerHTML=bag();
  $('#bar').innerHTML=draft.items.length?action('bag',icon('bag')+'Party bag ('+count(draft)+')<b>'+money(subtotal(draft))+'</b>','primary wide'):'';
}
function cards(){
  $('#cats').innerHTML=[...new Set(menu.map(p=>p.cat))].map(c=>pill('cat:'+c,c,c===cat)).join('');
  $('#cards').innerHTML=menu.filter(p=>p.cat===cat).map(p=>
    action('food:'+p.id,`${pic(p)}<span class="meta"><strong>${p.name}</strong><span class="row"><span>${p.variants.length>1?'From ':''}${money(p.variants[0][1])}</span><i>${icon('plus')}</i></span></span>`,'card')).join('');
}
function editNames(){
  show('Edit names',`<form id="names">${draft.people.map((n,i)=>`<label>Person ${i+1}<div class="row"><input name="nickname" value="${esc(n)}" required maxlength="24">${i?action('drop:'+i,'Remove','link'):''}</div></label>`).join('')}
  <p role="alert" id="error"></p><button class="primary wide">Save names</button></form>`);
}
function review(){
  show('Review party order',`<form id="review"><div class="seg">${['Delivery','Takeaway'].map(m=>pill('reviewMode:'+m,icon(m==='Delivery'?'truck':'bag')+m,draft.mode===m)).join('')}</div>
  <label>Your name<input required name="host" autocomplete="name" maxlength="65" placeholder="Order contact"></label>
  <label id="where">Delivery address<textarea name="address" rows="2" maxlength="350" autocomplete="street-address"></textarea></label>
  <label>Timing or requests (optional)<textarea name="note" rows="2" maxlength="300" placeholder="e.g. Saturday at 7 pm, label each bag"></textarea></label>
  <div id="review-list"></div>
  <p>Send one message on WhatsApp. Pizzalato will confirm availability, timing and the final total.</p>
  <button class="primary wide wa-order">Prepare WhatsApp order</button>
  ${action('back','Edit bag','link wide')}</form>`);
  syncReview();
}
function syncReview(){
  const delivery=draft.mode==='Delivery';
  $('#where').hidden=!delivery;
  $('#where textarea').required=delivery;
  $('#review-list').innerHTML=ticket(draft);
  modal.querySelectorAll('[data-a^="reviewMode:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='reviewMode:'+draft.mode)));
}
function orderText(t,name,address,note){
  const lines=['*Pizzalato party order*',t.mode+' · '+t.people.length+(t.people.length===1?' person':' people'),'Name: '+name];
  if(t.mode==='Delivery')lines.push('Address: '+address);
  if(note)lines.push('Requests: '+note);
  for(let who=0;who<=t.people.length;who++){
    const group=t.items.filter(x=>x.who===who);
    if(!group.length)continue;
    lines.push('','*'+(who?(who===1&&t.people[0]==='You'?name:t.people[who-1]):'For everyone')+'*');
    for(const x of group){
      const p=dish(x.id);
      const details=[p.mystery?p.desc:'',p.variants.length>1?p.variants[x.v][0]:'',
        ...x.options.map((s,i)=>p.choices[i].label+' – '+s),...x.extras.map(i=>p.addons[i][0])].filter(Boolean);
      lines.push(x.qty+' × '+p.name+(details.length?' ('+details.join(', ')+')':'')+' — '+money(price(x)*x.qty));
    }
  }
  lines.push('','*Food subtotal: '+money(subtotal(t))+'*','Please confirm availability, timing, '+(t.mode==='Delivery'?'delivery fee and ':'')+'final total.');
  return lines.join('\n')
}
const chat='https://wa.me/923482126376';
function messagePreview(text){
  const link=chat+'?text='+encodeURIComponent(text);
  const long=link.length>1900;
  $('#review').hidden=true;
  $('#title').textContent='Send to Pizzalato';
  modal.insertAdjacentHTML('beforeend',`<div id="send"><p>${long?'Copy this order, open WhatsApp and paste it into the chat.':'Tap Continue, then press Send in WhatsApp.'}</p>
  <textarea rows="10" aria-label="WhatsApp message" readonly>${esc(text)}</textarea>
  ${long?action('copy','Copy order','secondary wide'):''}
  <a class="jump primary wide wa-order" href="${long?chat:esc(link)}" target="_blank" rel="noopener noreferrer">${long?'Open WhatsApp':'Continue on WhatsApp'}</a>
  <div class="row">${action('change','Edit details','link')}${long?'':action('copy','Copy order','link')}</div></div>`);
  modal.scrollTop=0;$('#send a').focus({preventScroll:true});
}
function back(){if(mobile())show('Your bag',bag());else modal.close()}
function stale(){
  const remaining=draft.items.filter(x=>dish(x.id));
  if(remaining.length===draft.items.length)return false;
  draft.items=remaining;render();modal.close();toast('The mystery deal changed. Review your bag.');return true
}
document.addEventListener('submit',e=>{
  e.preventDefault();
  if(stale())return;
  const f=e.target,values=new FormData(f);
  if(['names','person'].includes(f.id)){
    const names=values.getAll('nickname').map(n=>n.trim());
    if(f.id==='person')names.unshift(...draft.people);
    if(names.some(n=>!n)||new Set(['everyone',...names.map(n=>n.toLowerCase())]).size!==names.length+1){
      $('#error').textContent='Use a different name for each person.';return;
    }
    draft.people=names;
    if(f.id==='person')person=names.length;
    modal.close();render();return
  }
  if(f.id==='product'){
    const p=dish(f.dataset.id);
    if(!p){modal.close();toast('This week’s combo has changed.');return}
    person=Number(values.get('who'));
    const x={id:p.id,who:person,v:Number(values.get('variant')),options:values.getAll('choice'),extras:values.getAll('extra').map(Number),qty:quantity};
    const existing=draft.items.find(y=>JSON.stringify({...y,qty:quantity})===JSON.stringify(x));
    if(existing&&existing.qty+quantity>99){$('#add').textContent='Maximum 99 per selection';return}
    if(existing)existing.qty+=quantity;else draft.items.push(x);
    modal.close();render();toast(p.name+' added for '+forName(person));return
  }
  if(f.id==='review'&&draft.items.length){
    const name=values.get('host').trim(),address=values.get('address').trim();
    if(!name){f.elements.host.focus();return}
    if(draft.mode==='Delivery'&&!address){f.elements.address.focus();return}
    messagePreview(orderText(draft,name,address,values.get('note').trim()));
  }
});
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-a]');if(!el||stale())return;
  const [a,v]=el.dataset.a.split(':'), n=Number(v);
  switch(a){
    case 'close':return modal.close();
    case 'cat':cat=v;cards();return;
    case 'who':person=n;return render();
    case 'food':return product(v);
    case 'inc':case 'dec':
      quantity=Math.min(99,Math.max(1,quantity+(a==='inc'?1:-1)));
      $('#quantity').textContent=quantity;$('#product').reprice();return;
    case 'person':return show('Add a person',`<form id="person"><label>Nickname<input name="nickname" autocomplete="off" required maxlength="24" placeholder="e.g. Ali" autofocus></label><p role="alert" id="error"></p><button class="primary wide">Add person</button></form>`);
    case 'edit':return editNames();
    case 'drop':return show('Remove person?',`<p>${esc(draft.people[n])}’s items will move to Everyone.</p>${action('remove:'+n,'Remove person','primary wide')}${action('edit','Cancel','link wide')}`);
    case 'remove':draft.people.splice(n,1);draft.items.forEach(x=>x.who=x.who===n+1?0:x.who>n+1?x.who-1:x.who);person=0;modal.close();return render();
    case 'bag':return show('Your bag',bag());
    case 'mode':draft.mode=v;break;
    case 'reviewMode':draft.mode=v;render();return syncReview();
    case 'plus':draft.items[n].qty=Math.min(99,draft.items[n].qty+1);break;
    case 'minus':if(--draft.items[n].qty===0)draft.items.splice(n,1);break;
    case 'clear':return show('Clear party bag?',`<p>Remove all items and guest names?</p>${action('erase','Clear party bag','primary wide')}${action('back','Keep order','link wide')}`);
    case 'erase':draft=blank();person=0;modal.close();return render();
    case 'review':return review();
    case 'back':return back();
    case 'change':$('#send').remove();$('#title').textContent='Review party order';$('#review').hidden=false;modal.scrollTop=0;return;
    case 'copy':{
      const field=$('#send textarea');
      try{await navigator.clipboard.writeText(field.value);el.textContent='Copied'}catch{field.select();el.textContent='Select and copy'}
      return;
    }
    default:return;
  }
  render();if(modal.open)show('Your bag',bag())
});
weekly.mount('#weekly',p=>product(p.id));
window.addEventListener('pizzalato-week',stale);
render();cards();
})();

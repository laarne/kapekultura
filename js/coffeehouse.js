'use strict';

// Approximate regional centers only. The blend has no single growing location.
const growingAreas = [
  {name:'Cordillera',x:40,y:28,ids:[1,5,8],note:'Compare Benguet’s citrus finish with the honey notes of Sagada and the deeper roast of Kalinga.'},
  {name:'Southern Luzon',x:41,y:44,ids:[2,7],note:'For a bold cup, start with Batangas Barako. Cavite Excelsa takes a fruitier turn with a hint of tamarind.'},
  {name:'Mindanao',x:75,y:80,ids:[3,4,6,10],note:'Try Mt. Apo for berry and floral notes, or Bukidnon for a darker cup with a nutty finish.'}
];
let areaIndex = 0;

function originChoices(){
  const area = growingAreas[areaIndex];
  return `<h3>${area.name}</h3><p>${area.note}</p>
    ${area.ids.map(id=>`<div class="bean-link">
      <a href="#product/${id}">${p(id).name}</a>
      <a href="#trace/${id}" aria-label="Sample batch for ${p(id).name}">Batch ↗</a>
    </div>`).join('')}`;
}

function originExplorer(){
  return `<section class="origin-story atlas" aria-labelledby="atlasHeading">
    <div class="islands">
      <img src="assets/philippines.svg" width="240" height="360" alt="Philippines, approximate growing regions">
      ${growingAreas.map((a,i)=>`<button style="left:${a.x}%;top:${a.y}%" aria-label="${a.name}" aria-pressed="${i===areaIndex}" onclick="pickArea(${i})">${i+1}</button>`).join('')}
    </div>
    <div class="atlas-copy">
      <h2 id="atlasHeading">Taste the Philippines</h2>
      <p>Choose a region to explore its beans and sample batch records.</p>
      <div class="region-names">${growingAreas.map((a,i)=>`<button onclick="pickArea(${i})" aria-pressed="${i===areaIndex}">${i+1}. ${a.name}</button>`).join('')}</div>
      <div id="regionalBeans" aria-live="polite">${originChoices()}</div>
    </div>
  </section>`;
}

function pickArea(i){
  if(areaIndex===i)return;
  areaIndex=i;
  for(const group of document.querySelectorAll('.islands,.region-names')){
    group.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  }
  $('regionalBeans').innerHTML=originChoices();
  coffeeMotion.region();
}

function similarDrinks(x){
  const overlap=y=>y.notes.filter(note=>x.notes.includes(note)).length*2+Number(y.temps.includes(selection.temp));
  return products.filter(y=>isDrink(y)&&y.id!==x.id)
    .sort((a,b)=>overlap(b)-overlap(a)).slice(0,3);
}

function cupProfile(x){
  const strength=['Mild','Balanced','Strong'].indexOf(x.strength)+1;
  const sweetness=['Unsweetened','Less sweet','Regular'].indexOf(selection.sweet);
  const meter=(name,label,n)=>`<div><span>${name}</span><strong>${label}</strong><i aria-hidden="true"><b style="width:${n}%"></b></i></div>`;
  return `<section class="cup-preview" aria-label="Your drink" aria-live="polite">
    <p>${[selection.temp,x.id===21?'Single shot':selection.size,x.type==='Black coffee'?'':selection.milk].filter(Boolean).map(esc).join(' · ')}</p>
    <div class="meters">${meter('Coffee taste',x.strength,strength*100/3)}${meter('Added sweetness',esc(selection.sweet),sweetness*50)}</div>
    <small>Contains caffeine. Taste strength describes flavor. Caffeine amounts aren’t measured.</small>
  </section>`;
}

function shippingProgress(){
  const sub=totals().sub, left=Math.max(0,999-sub);
  return `<div class="delivery-progress" role="status">
    ${left?'Add '+money(left)+' for free demo delivery.':'Free demo delivery unlocked.'}
    <div aria-hidden="true"><i style="width:${Math.min(100,sub/999*100)}%"></i></div>
  </div>`;
}

function coffeeHelp(){
  return `<section class="coffee-help">
    <svg class="sprig" aria-hidden="true" viewBox="0 0 310 220" fill="none" stroke="#29533d" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
<path pathLength="1" d="M13 204Q81 159 133 131T284 35M69 170Q54 84 90 23M139 128Q119 72 153 15M181 100Q223 130 295 120M94 154Q143 194 206 182"/>
<path pathLength="1" d="M69 167C16 140 19 58 91 22c18 65 21 89-22 145ZM139 126C89 96 121 40 154 13c46 47 21 86-15 113ZM183 100Q236 62 296 120Q239 172 183 100ZM96 155Q146 119 207 182Q133 227 96 155ZM208 80C201 23 264 26 299 20Q288 79 208 80Z"/>
<path pathLength="1" d="M67 141l-26-33m26 12 20-33M71 91 55 68m24 1 12-15m43 47-18-21m17 4 30-26m-25 1-7-14m84 69 32-15m-14 20 35-8m-38 7 17 20m-107 39 22-15m-37 8 13 21m103-134 5-18m7 9 20 7"/>
<g fill="#bd5c3b" stroke="#693728"><circle cx="104" cy="119" r="12"/><circle cx="110" cy="141" r="13"/><circle cx="185" cy="74" r="13"/><circle cx="158" cy="115" r="12"/><circle cx="179" cy="122" r="10"/></g>
<path pathLength="1" stroke="#f4cca2" d="M98 117q0-4 5-5m0 27q0-4 5-5m70-62q0-4 5-5m-31 47q0-4 5-5m17 12q0-4 5-5"/>
</svg>
    <div><h2>At the counter</h2>
    <details><summary>How should I grind my beans?</summary><p>Start coarse for French press, medium for a drip coffee maker, medium-fine for pour over and fine for espresso. Choose whole beans if you grind at home.</p></details>
    <details><summary>Can I pause my subscription?</summary><p>Yes. Open <a href="#orders">Demo orders</a> to pause or resume each subscription. No recurring payments are taken.</p></details>
    <details><summary>How does demo delivery work?</summary><p>Delivery costs ₱65, or ₱0 when your subtotal reaches ₱999 before discounts. This is a simulated shop. Nothing is shipped.</p></details>
    <details><summary>Need help choosing coffee?</summary><p><a href="#quiz">Ask Maya</a> for a rule-based recommendation. This prototype has no live support or order processing.</p></details>
    </div></section>`;
}

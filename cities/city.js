'use strict';
(()=>{
 const {cities,desks,periods}=window.chronicle;
 const $=id=>document.getElementById(id),get=code=>cities.find(c=>c.code===code);
 const esc=t=>String(t??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
 const external=([name,url])=>/^https?:\/\//.test(url)?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`:'';
 const fmt=y=>y<0?'前'+(-y)+'年':y+'年';
 const full=y=>y<0?'公元'+fmt(y):fmt(y);
 const period=y=>periods.find(a=>a[1]<=y&&y<a[2])?.[0]||'';
 const key='vibecoding:chronicle:v1';
 let saved=new Set(),year=742,primary='610100',secondary='410300',showSaved=false,view='history';
 try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>get(id)))}catch{}
 const index=cities.map(c=>[c.name,c.province,c.pinyin,...c.aka,...c.old,...c.seats.map(s=>s[2])].join('|').toLowerCase());
 const opts=(arr,value)=>arr.map(([id,name])=>`<option value="${esc(id)}" ${value===id?'selected':''}>${esc(name)}</option>`).join('');
 $('province').innerHTML+=opts([...new Set(cities.map(c=>c.province))].map(v=>[v,v]),'');
 // Allocate equal room on the ruler to each period, then interpolate its years.
 const pos=y=>{let i=Math.max(0,periods.findIndex(a=>a[1]<=y&&a[2]>y)),a=periods[i];return Math.round(10000*(i+(y-a[1])/(a[2]-a[1]))/periods.length)};
 const fromPos=v=>{let x=Math.min(12.999999,+v*13/10000),a=periods[Math.floor(x)];return Math.floor(a[1]+(a[2]-a[1])*(x%1))||1};
 $('slider').max=10000;
 $('eras').innerHTML=periods.map(([title,start,end],i)=>`<button data-era="${i}" data-year="${[ -5000,-1900,-1300,-1000,-500,2,280,742,950,1102,1582,1820,2025 ][i]}">${esc(title)}</button>`).join('');
 function syncYear(){
  $('year').innerHTML=`<small>${period(year)}　</small><strong>${year<0?'前 '+(-year):year}</strong> 年`;
  $('slider').value=pos(year);$('slider').setAttribute('aria-valuetext',full(year));
  $('eras').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',periods[i][0]===period(year)));
  const row=$('eras'),active=row.querySelector('[aria-pressed=true]');
  if(active&&row.scrollWidth>row.clientWidth)row.scrollLeft+=active.getBoundingClientRect().x-row.getBoundingClientRect().x-row.clientWidth/2+active.offsetWidth/2;
  $('previous').disabled=year<=-10000;$('next').disabled=year>=2026
 }
 function places(){
  const q=$('q').value.trim().toLowerCase(),area=$('province').value;
  let rows=cities.filter((c,i)=>(!q||index[i].includes(q))&&(!area||c.province===area)&&(!showSaved||saved.has(c.code)));
  if(q)rows.sort((a,b)=>rank(a)-rank(b));
  function rank(c){return c.name.startsWith(q)?-3:c.aka.includes(q)?-2:c.name.includes(q)?-1:0}
  $('only').setAttribute('aria-pressed',showSaved);$('only').textContent=(showSaved?'★':'☆')+' 收藏'+(saved.size?' '+saved.size:'');
  $('count').textContent=rows.length+' 个条目'+(showSaved?' · 已收藏':' · 今地索引');
  $('places').innerHTML=rows.map(c=>`<button data-city="${c.code}" aria-pressed="${primary===c.code||view==='compare'&&secondary===c.code}"><span>${esc(c.name)}${saved.has(c.code)?' ★':''}</span><small>${esc(c.aka.slice(0,3).join(' · ')||c.province)}</small></button>`).join('')||'<p class="empty">'+(showSaved?'还没有匹配的收藏。':'没有找到相符的地名。')+'<button data-reset>显示全部</button></p>';
  $('places').scrollTop=0;$('places').scrollLeft=0;
 }
 const saveButton=code=>`<button class="save" data-save="${code}" aria-pressed="${saved.has(code)}" aria-label="${saved.has(code)?'取消收藏':'收藏'}${esc(get(code).name)}">${saved.has(code)?'★':'☆'}</button>`;
 function selectBox(code,j){
  return `<label class="choose"><span>${j?'乙':'甲'}</span><select data-slot="${j}" aria-label="${j?'第二座城市':'第一座城市'}">${opts(cities.map(c=>[c.code,c.name]),code)}</select>${saveButton(code)}</label>`
 }
 function sitings(c){
  const all=c.seats.filter(e=>e[0]<=year&&e[1]>=year);
  if(!all.length)return `<p class="muted">资料中没有${full(year)}的治所条目。</p>`;
  return `<div class="tags">${all.map(s=>external([s[2],s[4]])).join('')}</div>`
 }
 function roster(c){
  const seen=new Set();
  const list=c.seats.filter(([a,b,n])=>{let k=[a,b,n].join('_');if(seen.has(k))return false;seen.add(k);return true});
  return list.length?`<details><summary>查阅历年治所　${list.length}</summary><ol class="seats">${list.map(([a,b,n,l,url,snap])=>`<li><span>${a===b?fmt(a):fmt(a)+' — '+fmt(b)}</span>${external([n,url])}${snap?' · 该年记录':''}</li>`).join('')}</ol></details>`:''
 }
 function timeList(c){
  const events=c.events;
  let i=events.findLastIndex(e=>e[0]<=year);
  let nearest=i<0?0:i;
  return `<div class="story"><div class="sectionhead"><h2>城市纪事</h2><small>${events.length} 则</small></div>
  <div class="notch">${full(year)}　·　${i<0?'下一则':events[i][0]===year?'这一年':'此前最近一则'}　${esc(events[nearest][1])}</div>
  <ol class="moments">${events.map(([y,title,detail,cat,src,approx],j)=>`<li class="${j===nearest?'on':''}"><button class="stamp" data-year="${y}">${approx?'约':''}${fmt(y)}</button>
   <div><h3>${esc(title)}</h3><p>${esc(detail)}</p><div class="origin">${esc(cat)} · ${external(src)}</div></div></li>`).join('')}</ol></div>`
 }
 function cityPage(c){
  const place=c.name===c.province?'中国':esc(c.province);
  return `<article class="solo">
   <div class="hero"><div><small>${place}　 /　城市纪事</small><h1>${esc(c.name)}${saveButton(c.code)}</h1>
   <p>${esc(c.aka.join('　·　')||c.type||'地名与建置沿革')}</p></div></div>
   <div class="columns">${timeList(c)}<div class="margin"><div class="panel"><h2>${full(year)} · 地方治所</h2>${sitings(c)}${roster(c)}</div>
    ${c.old.length?`<div class="panel"><h2>相关旧名与建置</h2><p>${c.old.slice(0,16).map(esc).join('　')}</p>${c.old.length>16?`<details><summary>再看 ${c.old.length-16} 个</summary><p>${c.old.slice(16).map(esc).join('　')}</p></details>`:''}</div>`:''}
    <button data-page="compare" class="sidebtn">与另一座城市对照　→</button></div></div>
  </article>`
 }
 function comparison(){
  return `<div class="pair">${[primary,secondary].map((code,i)=>{let c=get(code);return `<article>${selectBox(c.code,i)}<p class="aka">${esc(c.aka.join('　·　')||c.province)}</p>
  <div class="panel"><h2>${full(year)} · 地方治所</h2>${sitings(c)}</div>${timeList(c)}</article>`}).join('')}</div>`
 }
 function desk(){
  let j=Math.max(0,desks.findLastIndex(d=>d.year<=year)),d=desks[j];
  return `<article class="registry"><div class="hero"><div><small>制度参照　 /　${full(d.year)}</small><h1>${esc(d.title)}</h1><p>${esc(d.subtitle)}　·　${d.names.length} 项</p></div></div>
  <div class="switches">${desks.map((a,i)=>`<button aria-pressed="${i===j}" data-year="${a.year}">${fmt(a.year)}</button>`).join('')}</div>
  <p class="desc">${esc(d.body)}</p><div class="records">${d.names.map((n,i)=>`<span><small>${String(i+1).padStart(2,'0')}</small>${esc(n)}</span>`).join('')}</div>
  ${d.systems.length?`<div class="panel"><h2>同期其他制度</h2>${d.systems.map(([n,t])=>`<p><b>${esc(n)}</b>　${esc(t)}</p>`).join('')}</div>`:''}
  <div class="sources">资料来源　${d.sources.map(external).join('　')}</div></article>`
 }
 function render(scroll=false){
  const box=$('content'),before=box.scrollTop;
  if(view==='reference')box.replaceChildren($('official').content.cloneNode(true));
  else box.innerHTML=view==='desk'?desk():view==='compare'?comparison():cityPage(get(primary));
  box.scrollTop=scroll?0:before;
  document.querySelectorAll('nav [data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===view));
  $('places').querySelectorAll('[data-city]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===primary||view==='compare'&&b.dataset.city===secondary));
  document.body.dataset.view=view;syncYear()
 }
 function setYear(n,scroll=false){
  if(!Number.isFinite(n))return;
  year=Math.max(-10000,Math.min(2026,Math.round(n)))||1;render(scroll)
 }
 function reset(){showSaved=false;$('province').value='';$('q').value='';places()}
 function page(v){view=v;render(true)}
 function pick(id){
  if(view==='compare'){
   if(id===primary)[primary,secondary]=[secondary,primary];
   else secondary=id;
   render(true)
  }else{
   if(id===secondary)secondary=primary;
   primary=id;page('history')
  }
 }
 $('q').oninput=places;$('province').onchange=places;
 $('q').onkeydown=e=>{if(e.key==='Enter')$('places').querySelector('[data-city]')?.click()};
 $('only').onclick=()=>{showSaved=!showSaved;places()};
 $('slider').oninput=e=>setYear(fromPos(e.target.value));
 $('previous').onclick=()=>setYear(year===1?-1:year-1);$('next').onclick=()=>setYear(year===-1?1:year+1);
 $('year').onclick=()=>{$('yearNo').value=year;$('setDate').showModal();$('yearNo').select()};
 $('yearNo').oninput=()=>$('yearNo').setCustomValidity('');
 $('jump').onsubmit=e=>{e.preventDefault();let n=Number($('yearNo').value);if(n===0){$('yearNo').setCustomValidity('公元纪年没有 0 年');$('yearNo').reportValidity();return}setYear(n,true);$('setDate').close()};
 $('cancel').onclick=()=>$('setDate').close();
 $('about').onclick=()=>$('help').showModal();
 $('searchBtn').onclick=()=>$('q').focus();
 $('home').onclick=()=>{primary='610100';secondary='410300';year=742;reset();page('history')};
 $('content').onchange=e=>{
  const b=e.target.closest('[data-slot]');if(!b)return;
  if(b.dataset.slot==='0'){if(b.value===secondary)secondary=primary;primary=b.value}
  else{if(b.value===primary)primary=secondary;secondary=b.value}render(true)
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.city)pick(d.city);
  if(d.page)page(d.page);
  if(d.reset!==undefined)reset();
  if(d.year)setYear(Number(d.year),d.era!=null);
  if(d.save){
   if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
   try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{b.title='当前浏览器仅在本次查看时保留收藏'}
   places();render()
  }
 });
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();$('q').focus()}});
 places();render(true)
})();

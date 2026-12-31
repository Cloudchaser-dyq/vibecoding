'use strict';
(() => {
 const $=s=>document.querySelector(s);
 const works=$('#works'),cards=Array.from(works.querySelectorAll('article')),filters=Array.from(document.querySelectorAll('.filter'));
 const state=new URL(location.href);
 let group=state.searchParams.get('group')||'全部',list=state.searchParams.get('view')==='list';
 if(!filters.some(b=>b.dataset.group===group))group='全部';
 function update(change=false){
  const visible=cards.filter(card=>group==='全部'||card.dataset.section===group);
  for(const card of cards)card.hidden=!visible.includes(card);
  for(const b of filters)b.setAttribute('aria-pressed',b.dataset.group===group);
  const wide=visible.length>1?[0,4,2][visible.length%3]:0;
  visible.forEach((card,i)=>card.classList.toggle('wide',i>=visible.length-wide));
  works.classList.toggle('single',visible.length===1);
  works.classList.toggle('rows',list);
  $('#list').setAttribute('aria-pressed',list);$('#tiles').setAttribute('aria-pressed',!list);
  $('#result').textContent=visible.length;
  state.search='';
  group==='全部'?state.searchParams.delete('group'):state.searchParams.set('group',group);
   list?state.searchParams.set('view','list'):state.searchParams.delete('view');
  if(change){
   state.hash='catalog';
   try{history.replaceState(null,'',state)}catch{}
  }
  for(const card of cards){
   const a=card.querySelector('a'),slug=card.id.slice(5);
   a.href=slug+'/index.html'+state.search;
  }
 }
 filters.forEach(b=>b.onclick=()=>{group=b.dataset.group;update(true)});
 $('#tiles').onclick=()=>{list=false;update(true)};
 $('#list').onclick=()=>{list=true;update(true)};
 update();
 function shuffle(){
  const a=$('#random');
  const previous=a.getAttribute('href');
  const choices=cards.map(el=>el.querySelector('a').getAttribute('href').split('?')[0]).filter(x=>x!==previous);
  a.href=choices[Math.floor(Math.random()*choices.length)]
 }
 shuffle();addEventListener('pageshow',shuffle);
 let timer;
 function clock(){
  const d=new Date(),pad=n=>String(n).padStart(2,'0');
  $('#time').textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(pad).join(':');
  $('.clock').classList.toggle('late',d.getHours()>=18||d.getHours()<6);
  $('#tear small').textContent=d.getFullYear()+' / '+pad(d.getMonth()+1);
  $('#tear strong').textContent=pad(d.getDate());
  $('#tear em').textContent='星期'+'日一二三四五六'[d.getDay()]
 }
 function start(){
  clearInterval(timer);
  if(!document.hidden){clock();timer=setInterval(clock,1000)}
 }
 start();document.addEventListener('visibilitychange',start);
 for(const el of document.querySelectorAll('[data-open]'))el.onclick=()=>$('#'+el.dataset.open).showModal();
 for(const dialog of document.querySelectorAll('dialog')){
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)dialog.close()});
 }
 if(location.protocol==='file:')$('.brand').href='index.html';
})();

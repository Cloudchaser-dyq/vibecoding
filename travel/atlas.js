'use strict';
(()=>{
const $=id=>document.getElementById(id),{cities,items,kinds}=window.mapData;
const icons={info:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 11v6m0-10v.4',bag:'M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M9 6V3h6v3M7 6v14M17 6v14',search:'M17.5 10.5a7 7 0 1 0-14 0 7 7 0 0 0 14 0M16 16l5 5',add:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M3 9V3h6M15 3h6v6M21 15v6h-6M3 15v6h6',close:'M6 6l12 12M6 18 18 6',up:'m5 15 7-7 7 7',down:'m5 9 7 7 7-7',download:'M12 3v13m-6-6 6 6 6-6M4 16v5h16v-5',ok:'m5 12 5 5L20 6'};
const icon=(name)=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='vibecoding:travel:plan1';
let plan=[[]],day=0,kind=-1,city=null,query='',limit=40,shown=[],timer=0,storeOK=true;
function notice(message){
 const box=$('toast');($('plan').open?$('plan'):document.body).append(box);
 box.textContent=message;box.hidden=false;clearTimeout(timer);timer=setTimeout(()=>box.hidden=true,2400)
}
try{
 const p=JSON.parse(localStorage.getItem(key)||'null');
 if(Array.isArray(p)&&p.length>=1&&p.length<=31){
  const days=p.map(d=>d.map(v=>Number.isInteger(v)?[v,items[v][1][0]]:v));
  if(days.every(d=>d.every(row=>Array.isArray(row)&&row.length===2&&Number.isInteger(row[0])&&items[row[0]][1].includes(row[1]))))plan=days;
 }
}catch{storeOK=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(plan));storeOK=true}catch{storeOK=false;notice('当前浏览器无法保存，请使用导出行程')}
}
const byId=new Map(cities.map(c=>[c[0],c])),text=items.map(i=>[i[0],i[3],...i[1].flatMap(id=>byId.get(id).slice(1,3))].join(' ').toLowerCase());
const placeName=(i,id)=>byId.get(id||i[1][0])[1];

const activeCode=i=>{
 const codes=items[i][1];
 if(city&&codes.includes(city))return city;
 if(province){const attached=codes.find(id=>byId.get(id)[2]===province);if(attached)return attached}
 if(query&&codes.length>1){
  const match=codes.find(id=>byId.get(id).slice(1,3).some(t=>t.includes(query)));
  if(match)return match
 }
 return codes[0]
};
const indexInDay=(i,code)=>plan[day].findIndex(([n,id])=>n===i&&id===code);
const countAll=()=>plan.reduce((s,d)=>s+d.length,0);
const options=(values,first)=>'<option value="">'+first+'</option>'+values.map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('');
$('province').innerHTML=options([...new Set(cities.map(c=>c[2]))].map(v=>[v,v]),'全部省区市');
let province='';
function choices(){
 $('province').value=province;
 $('prefecture').innerHTML=options(cities.filter(c=>!province||province===c[2]).map(c=>[c[0],c[1]]),'全部城市');
 $('prefecture').value=city||'';
}
function draw(){
 const active=plan[day];
 $('route').innerHTML='<b>第 '+(day+1)+' 天</b><div>'+(active.length?active.map(([i,code])=>'<span>'+esc(items[i][0])+'</span>').join('<em aria-hidden="true">→</em>'):'<span class="hint">选择地点后，在这里查看游览顺序。</span>')+'</div>';
}
function pick(id,region=''){
 city=id;province=id?byId.get(id)[2]:region;
 kind=-1;query='';$('search').value='';choices();refresh()
}
$('province').onchange=e=>pick(null,e.target.value);
$('prefecture').onchange=e=>pick(e.target.value||null,province);
choices();
function refresh(){
 limit=40;
 $('context').textContent=city?byId.get(city)[1]:province|| (query?'搜索结果':'目的地名录');
 $('all').hidden=!city&&!query&&kind<0&&!province;
 const ids=items.map((_,i)=>i).filter(i=>(city?items[i][1].includes(city):!province||items[i][1].some(id=>byId.get(id)[2]===province))&&(!query||text[i].includes(query)));
 const counts=kinds.map((_,k)=>ids.filter(i=>items[i][2]===k).length);
 shown=ids.filter(i=>kind===-1||items[i][2]===kind);
 if(query)shown.sort((a,b)=>Number(items[b][0].includes(query))-Number(items[a][0].includes(query)));
 $('kinds').innerHTML=['全部',...kinds].map((name,k)=>`<button data-kind="${k-1}" aria-pressed="${kind===k-1}" ${k&&!counts[k-1]?'disabled':''}>${name}</button>`).join('');
 $('count').textContent=(city?'':new Set(shown.flatMap(i=>items[i][1]).filter(id=>!province||byId.get(id)[2]===province)).size+' 个地区 · ')+shown.length.toLocaleString('zh-CN')+' 条名录';
 renderList();$('results').scrollTop=0
}
function renderList(){
 const records=shown.slice(0,limit);
 $('results').innerHTML=records.map(i=>{
  const r=items[i],code=activeCode(i),name=placeName(r,code),yes=indexInDay(i,code)>=0;
  return `<div class="card"><div class="caption"><h3>${esc(r[0])}</h3><p>${esc([kinds[r[2]],r[4],r[3]].filter(Boolean).join(' · '))}</p><button class="text" data-city="${code}" title="查看该城市的全部地点">${esc(name)} ↗</button></div><button class="add" data-add="${i}" aria-label="${yes?'从当天移除':'加入当天'}${esc(r[0])}" aria-pressed="${yes}">${yes?icon('ok'):icon('add')}</button></div>`
 }).join('')+(limit<shown.length?'<button class="more" id="more">再看一些 ↓</button>':'')+
 (records.length?'':'<div class="empty"><strong>没有找到合适的地点</strong>换个关键词，或查看全部城市。</div>');
}
$('search').oninput=e=>{query=e.target.value.trim().toLowerCase();city=null;province="";choices();kind=-1;draw();refresh()};
$('all').onclick=()=>pick(null);
$('kinds').onclick=e=>{let b=e.target.closest('button');if(b){kind=Number(b.dataset.kind);refresh();$('kinds').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})}};
$('results').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.city)return pick(b.dataset.city);
 if(b.id==='more'){limit+=60;renderList();return}
 if(!b.hasAttribute('data-add'))return;
 let i=Number(b.dataset.add),code=activeCode(i),n=indexInDay(i,code);
 if(n<0)plan[day].push([i,code]);else plan[day].splice(n,1);
 update();save();if(storeOK)notice((n<0?'已加入':'已移出')+'第 '+(day+1)+' 天 · '+items[i][0])
};
function update(){
 $('day').innerHTML=plan.map((_,i)=>`<option value="${i}" ${i===day?'selected':''}>第 ${i+1} 天</option>`).join('');
 $('badge').textContent=countAll();$('new').disabled=plan.length>=31;
 $('clear').disabled=!countAll()&&plan.length===1;$('download').disabled=!countAll();
 $('days').innerHTML=plan.map((p,i)=>`<button aria-current="${day===i}" data-day="${i}">第 ${i+1} 天 · ${p.length}</button>`).join('')+(plan.length<31?'<button data-new>＋ 新一天</button>':'');
 $('itinerary').innerHTML=plan[day].map(([i,code],j)=>{
  const r=items[i];return `<div class="card"><span class="order">${String(j+1).padStart(2,'0')}</span><div class="caption"><h3>${esc(r[0])}</h3><p>${esc(placeName(r,code))} · ${kinds[r[2]]}</p></div><div class="track">${[['up','上移',j===0],['down','下移',j===plan[day].length-1],['close','删除',false]].map(([op,title,disabled])=>`<button data-op="${op}" data-id="${j}" aria-label="${title}${esc(r[0])}" ${disabled?'disabled':''}>${icon(op)}</button>`).join('')}</div></div>`
 }).join('')||(`<div class="empty"><strong>第 ${day+1} 天还没有安排</strong>在名录中点「＋」选择想看的地方。<br>${plan.length>1?'<button class="danger" data-op="delday">删除这个空白日</button>':''}</div>`);
 $('clearConfirm').hidden=true;renderList();draw()
}
function newDay(){if(plan.length<31){plan.push([]);day=plan.length-1;update();save();$('days').scrollTop=$('days').scrollHeight}}
$('new').onclick=newDay;$('day').onchange=e=>{day=Number(e.target.value);update()};
$('days').onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-new'))newDay();else{day=Number(b.dataset.day);update()}};
$('itinerary').onclick=e=>{
 const b=e.target.closest('[data-op]');if(!b)return;
 const op=b.dataset.op,j=Number(b.dataset.id),d=plan[day];
 if(op==='delday'){plan.splice(day,1);day=Math.min(day,plan.length-1)}
 else if(op==='close')d.splice(j,1);
 else {const k=j+(op==='up'?-1:1);[d[j],d[k]]=[d[k],d[j]]}
 update();save()
};
$('download').onclick=()=>{
 let body='山河行旅 · 我的行程\n\n'+plan.map((row,i)=>'第 '+(i+1)+' 天\n'+(row.map(([id,code],j)=>{const r=items[id];return (j+1)+'. '+r[0]+'   '+[placeName(r,code),r[3],kinds[r[2]]].filter(Boolean).join(' · ')}).join('\n')||'（待安排）')).join('\n\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+body],{type:'text/plain;charset=utf-8'}));a.download='山河行旅-我的行程.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
};
$('open').onclick=()=>{update();$('plan').showModal()};$('guide').onclick=()=>$('about').showModal();
document.querySelectorAll('[data-close],#continue').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('clear').onclick=()=>$('clearConfirm').hidden=false;$('cancel').onclick=()=>$('clearConfirm').hidden=true;
$('confirm').onclick=()=>{plan=[[]];day=0;update();save()};
refresh();update();
if(!storeOK)notice('浏览器无法读取本机记录，记得导出行程');
})();

'use strict';
(()=>{
const $=id=>document.getElementById(id);
const data=JSON.parse($('dataset').textContent);
const palette={OpenAI:'#218272',Anthropic:'#d56a42',Gemini:'#497bce','千问':'#7953a4',Kimi:'#be556f',DeepSeek:'#157994'};
const makers=Object.keys(palette);
const stamp=t=>{const [y,m,d=15]=t.split('.').map(Number);return Date.UTC(y,m-1,d)};
const start=Date.UTC(2020,0),end=Date.UTC(1+Math.max(...data.map(r=>Number(r.to.slice(0,4)))),0),ny=new Date(end).getUTCFullYear()-2020;
const position=x=>(stamp(x)-start)*100/(end-start);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('ticks').innerHTML=Array.from({length:ny+1},(_,i)=>'<span>'+(2020+i)+'</span>').join('');
document.documentElement.style.setProperty('--unit',100/ny+'%');
let maker='全部';
$('makers').innerHTML=['全部',...makers].map(m=>`<button data-maker="${m}" aria-pressed="false">${m==='全部'?'':'<i style="--c:'+palette[m]+'"></i>'}${m}</button>`).join('');
function render(){
 document.querySelectorAll('[data-maker]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.maker===maker));
 const q=$('q').value.toLowerCase().trim();
 const rows=data.filter(r=>(maker==='全部'||maker===r.provider)&&[r.title,r.provider,r.channel,r.note,r.state,r.dates].join(' ').toLowerCase().includes(q));
 if($('sort').value==='start')rows.sort((a,b)=>stamp(b.from)-stamp(a.from));
 if($('sort').value==='time')rows.sort((a,b)=>stamp(b.to)-stamp(b.from)-stamp(a.to)+stamp(a.from));
 $('count').textContent=rows.length+' 条记录';$('zero').hidden=!!rows.length;
 $('lines').innerHTML=rows.map(r=>{
  const name=r.title.split('\n')[0].replace(/^\S+ · /,''),left=position(r.from),len=position(r.to)-left;
  return `<details style="--c:${palette[r.provider]}"><summary><span><b>${esc(name)}</b><small><span class="maker">${r.provider}</span>${esc(r.channel.split('\n')[0])}</small></span><span class="bar" title="${esc(r.dates)}"><i class="${r.state==='已排期'?'scheduled':r.months.includes('+')?'live':''}" style="left:${left.toFixed(4)}%;width:${Math.max(len,0).toFixed(4)}%"></i></span><span class="state"><b>${esc(r.months)}</b><small>${esc(r.state)}</small></span></summary>
  <div class="detail"><strong>${esc(r.title.replaceAll('\n',' / '))}</strong>　${esc(r.dates)}<p>${esc(r.channel.replaceAll('\n',' · '))}</p><p>${esc(r.note)}</p>
  ${r.urls.map((url,i)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${i+1}. ${esc(new URL(url).hostname)} ↗</a>`).join('')}</div></details>`
 }).join('')
}
$('makers').onclick=e=>{const b=e.target.closest('button');if(b){maker=b.dataset.maker;render()}};
$('q').oninput=render;$('sort').onchange=render;
$('clear').onclick=()=>{maker='全部';$('q').value='';render();$('q').focus()};
function modal(which){$('how').hidden=which!=='how';$('after').hidden=which!=='after';$('explain').showModal();$('explain').scrollTop=0}
$('method').onclick=()=>modal('how');$('story').onclick=()=>modal('after');
document.querySelector('.close').onclick=()=>$('explain').close();
$('up').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
render();
})();

'use strict';
const $=(sel,root=document)=>root.querySelector(sel), $$=(sel,root=document)=>[...root.querySelectorAll(sel)];
const D=document, main=$('#content'), dialog=$('#overlay');
const roman='I II III IV V VI VII VIII IX X'.split(' '),chinois='一二三四五六七八九十', num=v=>String(v).padStart(2,'0');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 journey:'<circle cx="5" cy="17.5" r="2.5"/><path d="M7.5 17.5H17a3.5 3.5 0 1 0 0-7H7a3 3 0 1 1 0-6h6.5"/><path d="M17.5 1.5 21 4.7l-3.5 3.2-3.4-3.2z"/>',
 book:'<path d="M12 5.7C9 3.2 5 3 2 4v15c3-1 7-.8 10 1.6C15 18.2 19 18 22 19V4c-3-1-7-.8-10 1.7Zm0 0v14.2"/>',
 mesh:'<circle cx="12" cy="4.5" r="2.5"/><circle cx="4" cy="16" r="2.3"/><circle cx="20" cy="16" r="2.3"/><path d="m10.4 6.45-5 7.4m13.2 0-5-7.4M6.5 16h11M12 7v2.5m-2 2 2 2 2-2-2-2z"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="1.6"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 4.5-4 3.5 3 4.5-5 4.5 5.5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16.1 16.1 5.2 5.2"/>',
 save:'<path d="M5.25 4A1.75 1.75 0 0 1 7 2.25h10A1.75 1.75 0 0 1 18.75 4v17.7L12 17.5l-6.75 4.2Z"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 left:'<path d="m15.2 5-7 7 7 7"/>',right:'<path d="m8.8 5 7 7-7 7"/>',up:'<path d="m5 15 7-7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx=".5"/><rect x="14" y="3" width="7" height="7" rx=".5"/><rect x="3" y="14" width="7" height="7" rx=".5"/><rect x="14" y="14" width="7" height="7" rx=".5"/>',
 list:'<path d="M8.5 5H22m-13.5 7H22m-13.5 7H22M2 5h1.5M2 12h1.5M2 19h1.5" stroke-width="1.9"/>',
 closeup:'<path d="M8.5 3H3v5.5M15.5 3H21v5.5M21 15.5V21h-5.5M8.5 21H3v-5.5"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
 history:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.4v6l3.8 2.2"/>',
 pin:'<path d="M19 9.5c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9.5" r="2.5"/>',
 archive:'<path d="M4 3h6v18H4zm6 0h4v18h-4zm4 2 4-1 4 16-4 1-4-16ZM4 8h6m0 8h4M4 17h6"/>',
 spark:'<path fill="currentColor" d="M12 0c.9 9.8 2.2 11 12 12-9.8.9-11.1 2.2-12 12C11 14.2 9.8 12.9 0 12 9.8 11 11 9.8 12 0Z" stroke="none"/>',
 scroll:'<path d="M4 3h14c4 0 4 5 2 5h-4M4 3c1.5 0 2 .8 2 2v13c0 2-1 3-2.5 3S1 19.5 1 17h5M4 21h10q2 0 2-3V6q0-3 2-3M9 8h4m-4 4h4m-4 4h2"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1V4m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 moon:'<path d="M20.7 15.1A9 9 0 0 1 8.9 3.3a9 9 0 1 0 11.8 11.8Z"/>',
 die:'<path d="M4.8 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 1.8-2Z"/><path d="M8 8h.1m3.9 4h.1m3.9 4h.1" stroke-width="3"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 lens:'<path d="M6 4H3v4m18 0V4h-3M3 16v4h3m12 0h3v-4"/><circle cx="12" cy="12" r="4"/>'
};
const I=(name,cls='')=>`<svg class="ico ${cls}" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${icons[name]||''}</svg>`;
const btn=(a,ic,label,extra='',cls='')=>`<button type="button" title="${label}" aria-label="${label}" class="icon-button ${cls}" data-act="${a}" ${extra}>${I(ic)}</button>`;
const rule=`<span class="quill" aria-hidden="true"><i></i>${I('spark')}<i></i></span>`;
function url(k){
 const [,type,n,j]=k.match(/^([csp])(\d+)_(\d+)$/);
 return 'media/'+String(+n+1).padStart(2,'0')+'/'+(type==='c'?'cover':(type==='s'?'scene-':'portrait-')+String(+j+1).padStart(3,'0'))+'.webp';
}
const img=(key,alt='',cls='',eager=false)=>`<img class="${cls}" src="${url(key)}" alt="${esc(alt)}" draggable="false" ${eager?'fetchpriority="high" decoding="sync"':'loading="lazy" decoding="async"'}>`;
const cover=(i,c='')=>img('c'+i+'_0',V[i].cover,c,true);
const plate=(i,j,c='')=>img('s'+i+'_'+j,V[i].chapters[j].title+' · 故事插画',c);
const port=(i,j,c='')=>img('p'+i+'_'+j,V[i].p[j].n,c);
const volName=i=>V[i].name+'神话',vc=i=>'第'+chinois[i]+'卷';
const rkey=(i,j)=>i+'-'+j;
const toRead=(i,j)=>'#read/'+i+'/'+j;
const toMap=(i,j=V[i].chief)=>'#graph/'+i+'/'+j;
const allStories=V.flatMap((v,i)=>v.order.map(j=>({...v.chapters[j],i,j,key:rkey(i,j)})));
const gallery=V.flatMap((v,i)=>[{i,j:-1,key:'c'+i+'_0',title:v.cover},...v.order.map(j=>({i,j,key:'s'+i+'_'+j,title:v.chapters[j].title}))]);
const artMap=new Map(gallery.map(({i,j},k)=>[rkey(i,j),k]));
const artIndex=(i,j=-1)=>artMap.get(rkey(i,j));
const excerpts=allStories.flatMap(s=>s.lines.map(t=>({t,s})));
const actorCount=V.reduce((n,v)=>n+v.p.length,0);
const relCount=V.reduce((n,v)=>n+v.l.length,0);
const partName=k=>'第'+(k<10?chinois[k]:'十'+chinois[k-10])+'部';
const toPart=(i,k)=>'#volume/'+i+'/'+k;
const lookup=Object.fromEntries(allStories.map(s=>[s.key,s]));
let state={saved:[],history:[],visited:[],size:1,paper:false,grid:true,follow:-1,gloss:true,track:-1};
let canStore=true;
try{const old=JSON.parse(localStorage.getItem('mythos.edition01')||'{}');for(let k in state)if(typeof old[k]===typeof state[k] && (!Array.isArray(state[k])||Array.isArray(old[k])))state[k]=old[k]}catch{canStore=false}
for(const key of ['saved','history','visited'])state[key]=state[key].filter(k=>Object.hasOwn(lookup,k));
state.size=Math.max(0,Math.min(3,Math.round(state.size)||0));
function save(){try{localStorage.setItem('mythos.edition01',JSON.stringify(state))}catch{canStore=false}}
let noticeTimer;
function say(text){let e=$('#notice');e.textContent=text;e.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.classList.remove('show'),2300)}
const saved=k=>state.saved.includes(k);
const done=(i,j)=>state.visited.includes(rkey(i,j));
const saveBtn=(i,j,withTitle=false)=>{
 let k=rkey(i,j),label=saved(k)?'取消收藏':'收藏故事';
 return `<button class="save-it ${saved(k)?'on':''} ${withTitle?'with-label':''}" data-act="save" data-key="${k}" aria-label="${label}" aria-pressed="${saved(k)}" title="${label}">${I('save')}${withTitle?'<span>'+(saved(k)?'已收藏':'收藏')+'</span>':''}</button>`
};
const routes=[['home','神话总览'],['graph','人物图谱'],['paths','故事脉络'],['stories','故事索引'],['gallery','插画长廊'],['sources','典籍溯源']];
function navLink(id){
 if(page==='home'&&id==='graph')return '#graph/'+heroIdx;
 if(id==='paths')return toTrail(page==='home'?heroIdx:Math.max(vi,0),currentTrail()<0?0:currentTrail());
 if(vi>=0&&['volume','read','graph','sources','gallery','stories','quotes','paths'].includes(page)){
  if(id==='graph')return page==='read'?toMap(vi,V[vi].chapters[sj].pp[0]):page==='graph'?location.hash:'#graph/'+vi;
  if(['sources','gallery'].includes(id)&&page!==id)return '#'+id+'/'+vi
 }
 return '#'+id
}
const shortNames={home:'总览',graph:'人物',paths:'脉络',stories:'故事',gallery:'插画',sources:'典籍'};
const menuHtml=active=>routes.map(([id,n])=>`<a href="${navLink(id)}" aria-label="${n}" ${active===id?'aria-current="page"':''}><span>${n}</span><span class="short">${shortNames[id]}</span></a>`).join('');
function header(){
 let active=page==='read'&&currentTrail()>=0?'paths':page==='volume'?'home':['read','quotes'].includes(page)?'stories':page;
 $('#primary').innerHTML=menuHtml(active);
 $('#utility').innerHTML=btn('search','search','搜索神话、人物和故事（/）')+`<i></i><a href="#saved" class="my-save ${page==='saved'?'here':''}" aria-label="我的收藏" title="我的收藏">${I('save')}<span>我的收藏</span></a>`;
 $('#endbar').innerHTML=`<div class="wrap end-in"><a class="brand" href="#home">${$('.mast .brand svg').outerHTML}<span>万神纪</span></a><span>世界神话图鉴 <b>✦</b> 十卷 ${allStories.length} 篇</span><a href="#quotes">选句</a><button data-act="about">关于本书</button><button data-act="top">回到顶部 ${I('up')}</button></div>`;
}
const panelTitle=(title,en,description='')=>`<div class="center-title"><div class="kicker">${en}</div><h1>${title}</h1>${description?'<p>'+description+'</p>':''}</div>`;
const regionRow=(active,section,includeAll=true)=>`<div class="region-scroller"><nav class="regions" aria-label="按神话卷选择">${(includeAll?[-1]:[]).concat(V.map(v=>v.index)).map(i=>`<a href="#${section}${i<0?'':'/'+i}" ${active===i?'aria-current="true"':''}>${i<0?'全部':V[i].name}</a>`).join('')}</nav></div>`;
const crumb=(i,title='')=>`<nav class="crumb" aria-label="当前位置"><a href="#home">神话总览</a>${I('right')}<a href="#volume/${i}">${volName(i)}</a>${title?I('right')+'<span>'+title+'</span>':''}</nav>`;
function personLinks(i,pp){return `<div class="portraits">${pp.map(p=>`<a href="${toMap(i,p)}" title="在人物图谱中查看${V[i].p[p].n}">${port(i,p)}<span>${V[i].p[p].n}</span></a>`).join('')}</div>`}
function artBtn(i,j=-1,cls=''){
 let n=artIndex(i,j);
 return `<button class="art-open ${cls}" data-act="art" data-i="${n}" aria-label="放大插画 · ${gallery[n].title}">${j===-1?cover(i):plate(i,j)}<i>${I('closeup')}</i></button>`
}
let page='home',vi=0,sj=0,pi=0,heroIdx=0,theme='全部',storyQuery='',currentArt=0,artSet=[],artZoom=1;
let graphZoom=1,graphFilter='',graphList=false,savedTab=0,graphMode=0,orbitPage=0,graphText='',rosterPage=0;
let part=0,storyPage=0,artPage=0,savedPageNo=0,sourceQuery='',sourcePart=-1;
const selectHTML=(id,label,items,val=-1,first='全部')=>`<label class="drop"><span>${label}</span><select aria-label="${label}" id="${id}">${first?'<option value="-1">'+first+'</option>':''}${items.map((t,i)=>`<option value="${i}" ${i===val?'selected':''}>${esc(t)}</option>`).join('')}</select>${I('down')}</label>`;
const findField=(id,label,value='')=>`<label class="within-find">${I('search')}<input type="search" aria-label="${esc(label)}" id="${id}" value="${esc(value)}" placeholder="${esc(label)}" maxlength="80" autocomplete="off"></label>`;
function paginate(k,n,action,label='页'){
 if(n<2)return '';
 let lo=Math.max(0,Math.min(k-1,n-3)),range=[...new Set([0,lo,lo+1,lo+2,n-1].filter(x=>x>=0&&x<n))];
 return `<nav class="pages" aria-label="切换${label}"><button data-act="${action}" data-i="${k-1}" ${k===0?'disabled':''} aria-label="上一${label}">${I('left')}</button>${range.map((p,x)=>(p-range[x-1]>1?'<em>…</em>':'')+`<button data-act="${action}" data-i="${p}" ${p===k?'aria-current="page"':''}>${p+1}</button>`).join('')}<button data-act="${action}" data-i="${k+1}" ${k===n-1?'disabled':''} aria-label="下一${label}">${I('right')}</button></nav>`
}
function locate(el,align='start',motion='instant'){if(typeof el==='string')el=$(el);if(el)el.scrollIntoView({block:align,behavior:motion})}
const headingOf=(i,k)=>partName(k)+' · '+V[i].arc[k].title;
const readCount=(v,arr=v.order)=>arr.reduce((n,j)=>n+done(v.index,j),0);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const timed=()=>reduce.matches?'instant':'smooth';
const words=txt=>txt.replace(/[\s。，！？、：“”《》]/g,'').length;
const toTop=()=>window.scrollTo({top:0,behavior:timed()});

const echoes=[
 [0,29,'王梦见自己的结局','神王吞下襁褓，蛇王搜捕孩子。他们越想提早消灭威胁，就越给后来者留下起兵的理由。'],
 [1,23,'向天上借一样东西','普罗米修斯取火，鲧取息壤。急着救人的人越过了神的禁令，代价由谁承担？'],
 [2,13,'谁能走出地下','石榴籽让珀耳塞福涅必须定期归去，伊南娜则被要求交出替身。两位女神走出冥界的条件各不相同。'],
 [3,31,'父亲的两只手','一个父亲亲吻杀子之人的手，另一个父亲在儿子身上认出自己当年留下的信物。顺着两双手，来看战场上的胜利。'],
 [4,12,'世界借来的骨骼','北方的山由伊米尔的骨头隆起，巴比伦的天由提亚马特的身体架成。造出天地的神也亲手结束了古老的生命。'],
 [5,35,'熟悉对方的弱点','喂狼的提尔和渡口学艺的同门，都知道对方会相信自己。走到最后，正是这种亲近让背弃格外沉重。'],
 [6,24,'生者走到死地','一次拒绝落泪，一次忍不住的窥看。两次从死者国度带回亲人的尝试，都在接近成功时中断。'],
 [7,28,'终点之后还有什么','北欧废墟上会长出无人播种的庄稼，伊朗的黑暗则会有期满的一天。两地的人给苦难想出了不同的终点。'],
 [8,36,'谁带来了光','一个世界需要太阳每晚穿过黑暗，另一个世界先要揭穿假太阳。光明降临之前，谁在为它开路？'],
 [9,37,'树里保存着谁','尼罗河漂出的木箱长进一棵树，玛雅冥界的头颅也藏进果实。树木替生者保全了家人留下的东西。'],
 [10,38,'按字面遵守规矩','石膏伪装成石船，红羽毛伪装成火苗。对付手握规则的强者，两地年轻人都在材料上动了心思。'],
 [11,33,'门前的资格','胡内弗面前有一架天平，鲁格面前有一位守门人。每个社会都会在门前说出自己真正看重什么。'],
 [14,26,'守卫者还是怪物','一边是守林者的求饶，一边是每年失去女儿的人家。听谁来讲，会改变我们怎样看待斩杀怪物的英雄。'],
 [15,21,'到手又失去的长生','水边的蛇与奔月的嫦娥带走了凡人求来的希望。药与草的离去，也让人得以讲述蛇蜕与月亮。'],
 [16,39,'神的饮料，人的粮食','众神分饮甘露来抵抗衰老，凡人则从磨碎的玉米里得到骨肉。两种食物，划出两种生命的边界。'],
 [17,22,'留在人间的天神','一个国王费尽心力把河留在地上，一个女儿止住了雨却再也不能上天。水的来去，总有人付出代价。'],
 [18,27,'认得的那件东西','一枚戒指把希望带进敌城，一枚鱼钩把猎人带到海底。东西很小，可谁也无法拿千百件新物来替代它。'],
 [19,34,'两军之间的亲人','站到战线最前面，鲁格遇见外祖父，阿周那认出了师长和亲族。义务和血缘各自拉住了他们。'],
 [20,25,'天幕破损的时候','一处的天裂开，另一处的天暗下去。五色石与铜镜出现以前，神也得亲手寻找材料、安排工序。'],
 [30,32,'疗愈的本领','一根羽毛把神鸟召回人间，一块斗篷摊开三百六十五种药草。两段父子关系，决定了本领怎样传下去，又怎样失落。']
].map(([a,b,...rest])=>[rkey(Math.floor(a/4),a%4),rkey(Math.floor(b/4),b===39?19:b%4),...rest]);
function echoFor(id){
 let pair=echoes.find(e=>e[0]===id||e[1]===id);if(!pair)return;
 const [a,b,title,text]=pair;return {target:lookup[id===a?b:a],title,text}
}
const hooks=[
 '为了保住王位，克洛诺斯吞下了自己的孩子。',
 '众神请狼试一试，能不能挣断这根细带子。',
 '每到傍晚，太阳神就乘船驶进死者的国度。',
 '朋友去世以后，吉尔伽美什动身去找长生的秘诀。',
 '众神和宿敌各拉着大蛇的一头，合力搅动乳海。',
 '天破了一个洞，女娲去找五种颜色的石头。',
 '伊邪那岐点亮一根梳齿，想再看妻子一眼。',
 '山里的神鸟在巢中养大了一个白头发的孩子。',
 '鲁格来到王宫门口，守卫问他会些什么。',
 '兄弟俩在地面打球，吵醒了地下的君王。'
];
const drops=Array.from({length:21},(_,i)=>`<i style="left:${(i*3871%907)/10}%;top:${6+(i*75.2%90)}%;animation-delay:-${i*.65}s;animation-duration:${5+i%6}s"></i>`).join('');
function home(){
 const last=lookup[state.history[0]];
 main.innerHTML=`<section id="opening" aria-label="十卷封面展览">
   <div class="hero-stage" id="home-scenery">${cover(heroIdx,'scenery')}</div><div class="veil"></div><div class="motes">${drops}</div>
   <div class="wrap hero-contents">
    <div class="cover-copy">
     <div class="eyebrow"><i></i>${I('spark')} ATLAS OF MYTHOLOGY</div>
     <h1>世界神话图鉴</h1>
     <p></p>
     <div class="hero-actions">
       <a class="gilt" id="hero-read" href="#volume/${heroIdx}">${I('book')}开始阅读</a>
       <a class="outline" id="hero-graph" href="#graph/${heroIdx}">${I('mesh')}人物关系图</a>
     </div>
     ${last?`<a class="continue" href="${resumeAt(last)}">${I('history')}继续阅读<span>${V[last.i].name} · ${last.title}</span>${I('right')}</a>`:''}
    </div>
    <div class="slide-controls">
      <button class="slide-name" data-act="view-hero" aria-live="polite" title="查看这幅卷首画"></button>
      <div class="slide-buttons">${btn('prev-slide','left','上一幅卷首画')}${btn('next-slide','right','下一幅卷首画')}</div>
    </div>
   </div>
  </section>
  <section class="wrap shelf" aria-labelledby="shelf-title">
   <div class="shelf-top">
    <h2 id="shelf-title">神话十卷</h2><span class="vol-stat">${allStories.length} 篇故事　·　${actorCount} 位人物</span><div class="hairline"></div>
    <div class="switcher" aria-label="切换排列方式">${btn('tiles','grid','画册视图')}${btn('rows','list','列表视图')}</div>
   </div>
   <div id="volumes"></div>
  </section>
  <section class="wrap home-selection"><a href="#paths/0/0">${I('journey')}<span>故事脉络</span><em>沿 ${nPaths} 条线索跨篇阅读</em>${I('right')}</a><a href="#quotes">${I('scroll')} <span>神话选句</span> <em>翻读全书 ${excerpts.length} 处选句</em>${I('right')}</a></section>
  <section class="wrap echo-home">
   <div class="shelf-top"><h2>跨卷对读</h2><div class="hairline"></div><button class="subtle" data-act="next-pair">${I('die')}换一组</button></div>
   <div id="pairing"></div>
  </section>`;
  setHero(heroIdx,false);showShelf();renderPair();
}
let currentPair=2;
function renderPair(){
 const [a,b,title,text]=echoes[currentPair],left=lookup[a],right=lookup[b];
 const picture=o=>`<a class="duo-art" href="${toRead(o.i,o.j)}">${plate(o.i,o.j)}<span><small>${volName(o.i)}</small>${o.title}</span></a>`;
 $('#pairing').innerHTML=picture(left)+`<div class="pair-note">${rule}<h3>${title}</h3><p>${text}</p></div>`+picture(right)
}
function setHero(idx,animate=true){
 heroIdx=(idx+V.length)%V.length;const v=V[heroIdx];
 if(animate){
   let target=$('#home-scenery'),node=new Image();
   node.className='scenery';node.alt=v.cover;node.draggable=false;
   node.onload=()=>{if(!target.isConnected||v.index!==heroIdx)return;target.append(node);
    let old=[...target.children].slice(0,-1);
    if(!reduce.matches)node.animate([{opacity:.05},{opacity:1}],{duration:560,easing:'ease'}).finished.then(()=>old.forEach(e=>e.remove()));
    else old.forEach(e=>e.remove())
   };
   node.src=url('c'+heroIdx+'_0');
 }
 $('#hero-read').href='#volume/'+heroIdx;$('#hero-graph').href='#graph/'+heroIdx;
 $('#primary').innerHTML=menuHtml('home');
 $('.slide-name').innerHTML=`<span>${v.name}<i>·</i>${v.cover}</span><span class="fraction"><b>${num(heroIdx+1)}</b><em><i style="width:${(heroIdx+1)*10}%"></i></em>10</span>`;
 $('.cover-copy>p').textContent=hooks[heroIdx];$('#opening').dataset.volume=heroIdx;
}
function showShelf(){
 const isGrid=state.grid;
 $('#volumes').className=isGrid?'volumes grid':'volumes rows';
 $('.switcher [data-act=tiles]').setAttribute('aria-pressed',isGrid);
 $('.switcher [data-act=rows]').setAttribute('aria-pressed',!isGrid);
 $('#volumes').innerHTML=V.map((v,i)=>`<a class="volume-card" href="#volume/${i}" aria-label="${vc(i)} · ${volName(i)} · ${v.sub}">
  ${plate(i,v.cv,'card-cover')}<div class="card-mist"></div><div class="card-rim"></div>
  <span class="chapter-id">${roman[i]}</span>
  <div class="card-bottom"><span class="cap-term">${v.en}</span><h3>${volName(i)}</h3><span class="card-pop">${v.arc.length} 部　·　${v.order.length} 篇</span></div>
  ${isGrid?'':`<p>${v.lead}</p><span class="place">${v.zone}</span>${I('right')}`}
 </a>`).join('')
}

function aPart(i,k){
 const v=V[i],a=v.arc[k],doneHere=readCount(v,a.ids);
 return `<a href="${toPart(i,k)}" ${part===k?'aria-current="true"':''}><b>${num(k+1)}</b><span>${a.title}</span><small>${doneHere===a.ids.length?I('check'):a.ids.length+' 篇'}</small></a>`
}
function volumePage(i){
 const v=V[i],last=lookup[state.history.find(k=>lookup[k].i===i)],n=readCount(v);
 let first=last?.j??v.order[0];
 if(last&&done(i,first))first=[...v.order.slice(last.pos+1),...v.order].find(j=>!done(i,j))??v.order[0];
 const active=v.arc[part],cast=[...new Set(active.ids.flatMap(j=>v.chapters[j].pp))];
 const order=v.arc.map((a,k)=>headingOf(i,k));
 const step=k=>k<0?`<a href="#volume/${i}"><small>返回</small>本卷卷首</a>`:k===order.length?`<a href="${i!==V.length-1?'#volume/'+(i+1):'#home'}"><small>本卷读完了</small>${i!==V.length-1?'下一卷 · '+volName(i+1):'回到总览'}</a>`:`<a href="${toPart(i,k)}"><small>${k<part?'上一部':'下一部'}　·　${num(k+1)}</small>${v.arc[k].title}</a>`;
 main.innerHTML=`<section class="volume-hero" data-volume="${i}">
  <div class="hero-stage">${cover(i,'scenery')}</div><div class="veil"></div>
  <div class="wrap vol-inner">
    <div class="eyebrow"><i></i>${I('spark')} ${vc(i)}　·　${v.en} MYTHOLOGY</div>
    <h1>${volName(i)}</h1><p>${v.lead}</p>
    <div class="hero-actions"><a class="gilt" href="${toRead(i,first)}" title="${v.chapters[first].title}">${I('book')}${n===v.order.length?'重读本卷':last?'继续阅读':'读第一篇'}</a><a class="outline" href="#graph/${i}">${I('mesh')}人物关系图</a></div>
  </div>
  ${btn('art','closeup','放大卷首画','data-i="'+artIndex(i)+'"','vol-zoom')}
 </section>
 <div class="wrap vol-body">
  <section class="prelude"><div><p class="minor">${I('pin')}${v.zone}</p><h2>${v.preface}</h2><p class="count-line">${v.arc.length} 部　·　${v.order.length} 篇　·　${v.p.length} 位人物</p></div><p>${v.intro}</p></section>
  <section class="contents" id="volume-contents">
    <div class="shelf-top"><h2>本卷故事</h2><div class="hairline"></div><a class="subtle" href="${toTrail(i)}">${I('journey')}故事脉络</a><button class="subtle" data-act="toc">${I('list')}全卷目录</button><a class="subtle" href="#gallery/${i}">${I('image')}插画</a></div>
    <div class="volume-route">
     <aside class="part-index"><div class="book-completion"><span>已读 ${n} / ${v.order.length} 篇</span><i><b style="width:${100*n/v.order.length}%"></b></i></div>
       <nav aria-label="各部目录">${v.arc.map((a,k)=>aPart(i,k)).join('')}</nav>
     </aside>
     <div class="selected-part">
       <div class="arc-head"><div class="kicker">${partName(part)}　 / 　${active.ids.length} 篇</div><h2>${active.title}</h2><p>${active.intro}</p></div>
       <div class="story-tiles">${active.ids.map(j=>{const s=v.chapters[j];return `<article><a href="${toRead(i,j)}">${plate(i,j)}<div class="chapter-meta">${num(s.pos+1)}　·　${s.tag} ${done(i,j)?'<em>已读</em>':''}</div><h3>${s.title}</h3><p>${s.aka}</p></a>${saveBtn(i,j)}</article>`}).join('')}</div>
       <div class="adjacent arc-step">${step(part-1)}${step(part+1)}</div>
     </div>
    </div>
  </section>
  <section class="featured-people"><div class="shelf-top"><h2>本部人物</h2><div class="hairline"></div><a class="subtle" href="#graph/${i}/list">${I('mesh')}全部 ${v.p.length} 位人物</a></div>${personLinks(i,cast)}</section>
  <section class="context"><div><h2>流传与书写</h2><p>${v.history}</p><a class="subtle" href="#sources/${i}">${I('archive')}本卷典籍</a></div>
  <div><h2>读到卷末</h2><p>${v.after}</p><a class="subtle" href="#quotes/${i}">${I('scroll')}本卷选句</a></div></section>
  ${museumCard(i)}
  <div class="adjacent">${[i-1,i+1].map((n,index)=>n>=0&&n<10?`<a href="#volume/${n}"><small>${index?'下一卷':'上一卷'}</small>${volName(n)}</a>`:`<a href="#home"><small>返回</small>神话总览</a>`).join('')}</div>
 </div>`
}
function showTOC(){
 const v=V[vi],p=page==='read'?v.chapters[sj].part:part;
 modal('info-dlg contents-modal',`${xBtn()}<div class="kicker">${v.arc.length} 部　·　${v.order.length} 篇</div><h2 id="dialogTitle">${volName(vi)}目录</h2>
 <div class="toc-actions"><a class="subtle" href="#volume/${vi}">${I('book')}卷首</a><a class="subtle" href="${toTrail(vi)}">${I('journey')}故事脉络</a><button data-act="toc-all" class="subtle">全部展开 ${I('down')}</button></div>
 <div class="toc-list">${v.arc.map((a,k)=>`<details ${p===k?'open':''}><summary><b>${num(k+1)}</b><h3>${a.title}</h3><small>${a.ids.length} 篇</small>${I('down')}</summary><div>${a.ids.map(j=>{const s=v.chapters[j];return `<a href="${toRead(vi,j)}" ${page==='read'&&sj===j?'aria-current="page"':''}><small>${num(s.pos+1)}</small><span>${s.title}<em>${s.aka}</em></span>${done(vi,j)?I('check'):''}</a>`}).join('')}<a href="${toPart(vi,k)}" class="subtle">${I('grid')}本部插图目录${I('right')}</a></div></details>`).join('')}</div>`);
 const list=$('.toc-list'),el=$('.toc-list [aria-current]')||$('.toc-list details[open]');
 if(el&&p>0)list.scrollTop=el.getBoundingClientRect().top-list.getBoundingClientRect().top-42
}

const threads={"0":[[1,130,"从赫西俄德的开头读到金叶上的身世"],[2,6,"盖娅的孩子也会向宙斯挑战"],[3,92,"浪花里出生的女神将得到一只金苹果"],[4,7,"宙斯听见了与父亲相似的预言"],[5,53,"阿特拉斯何时放下过天空"],[7,70,"雅典娜后来怎样成了雅典的保护神"],[8,53,"绑在山上的普罗米修斯等到了谁"],[9,12,"潘多拉的女儿在洪水中幸存"],[10,129,"英雄死后被安置在什么地方"],[11,12,"洪水退去，世上只剩一对夫妻"],[13,122,"另一群人触怒了太阳神"],[14,22,"勒托的两个孩子为母亲复仇"],[15,81,"德尔斐的神谕把忒拜的旧案翻了出来"],[16,25,"一样用琴声安抚神明"],[17,92,"爱神管不到的女神也去争那只苹果"],[18,36,"战神和爱神的女儿嫁去了忒拜"],[20,21,"阿波罗为什么会去给凡人放牧"],[21,54,"再看一次赫拉克勒斯从冥府带人回来"],[22,103,"一位父亲怎样听到尼俄柏的故事"],[23,32,"普绪克敲响了冥后的门"],[25,65,"俄耳甫斯用琴声救了一船人"],[26,41,"西西弗斯的孙子也想过要越过天与人的界限"],[27,39,"让国王点金成真的酒神"],[28,71,"得罪神明以后，人还留下些什么"],[29,32,"爱神与冥后之间的另一趟差事"],[31,62,"爱神的儿子又挽起了弓"],[33,35,"从伊娥一家讲到另一头渡海的牛"],[34,42,"哪一对夫妻成为珀耳修斯的祖先"],[35,72,"海岛上的王家从欧罗巴开始"],[36,63,"卡德摩斯与伊阿宋都曾在地里播下龙牙"],[36,83,"项链怎样换来一支军队"],[37,40,"从前不相信塞墨勒的姐妹"],[38,68,"一次由阿耳忒弥斯引发的大狩猎"],[39,75,"被海盗带走的神又在岛上遇到了谁"],[41,43,"天马是从哪里来的"],[42,45,"神谕究竟以什么方式应验"],[44,46,"珀耳修斯的后代为什么要听命于同族兄弟"],[47,57,"两次醒来，英雄发现家中出了大事"],[49,68,"与风雪中的野猪不同，另一头引来各地英雄"],[51,72,"赫拉克勒斯捉过的公牛从何而来"],[52,104,"亚马孙女王也到了特洛伊城下"],[54,77,"是谁把忒修斯困在了冥府"],[55,90,"年轻的普里阿摩斯接手了怎样的一座城"],[57,106,"葬礼上交出去的弓成了攻城必需的武器"],[58,59,"让珀利阿斯害怕的年轻人"],[60,68,"从同一代英雄中召集的另一支队伍"],[61,121,"两条船都得穿过险恶的海峡"],[62,67,"美狄亚后来怎样提起那次相会"],[64,119,"美狄亚的姑母喀耳刻还有一位出名的客人"],[65,121,"对付同一阵歌声，一船人用琴，一船人用蜡"],[66,67,"杀死珀利阿斯的办法让夫妻俩再度流亡"],[67,73,"走投无路时，美狄亚在雅典找到了靠山"],[69,91,"两场婚事，各有金苹果"],[70,71,"阿拉克涅在织机上遇到的对手"],[72,76,"造迷宫的匠人怎样逃出这座岛"],[74,78,"阿里阿德涅的妹妹也牵涉进了雅典王家"],[75,78,"这次失去儿子的是忒修斯"],[77,89,"被劫走的海伦为什么能回到家中"],[79,81,"一个幸存者能说清三岔路上发生过什么"],[80,84,"解谜者的女儿最后怎样选择"],[82,83,"父亲留给两个儿子的诅咒"],[83,85,"第一次没能攻下城池的将领留下了后人"],[86,88,"这一家人的宴席为什么总令人心惊"],[87,111,"珀罗普斯的子孙把旧债带回家"],[88,112,"埃癸斯托斯怎样卷进堂兄的家事"],[89,98,"海伦在城头寻找两个兄弟"],[90,108,"那个梦是怎样变成眼前的火光的"],[91,94,"新郎新娘的儿子早知道自己要面对的选择"],[92,98,"作出裁决的王子被叫去决斗"],[93,115,"犁头前的孩子出门寻找父亲"],[94,120,"在冥府里问一问当年选择留名的人"],[95,114,"一位获救的少女异乡认亲"],[96,106,"船队终于回来找那个被遗弃的人"],[97,101,"被牵走的姑娘与得不到的援军"],[99,109,"父亲逗笑的孩子后来怎样了"],[101,103,"朋友倒下之后，阿喀琉斯重回战场"],[102,105,"那一副新铠甲最后给了谁"],[103,108,"普里阿摩斯再度面对仇人的儿子"],[104,120,"阿喀琉斯最想打听儿子的消息"],[105,120,"大埃阿斯在冥府里也不肯开口"],[107,111,"没人相信的女先知到了迈锡尼"],[108,110,"破城以后，回家的船也没有一路平安"],[109,3,"埃涅阿斯的母亲也是一位从海里来的神"],[110,115,"墨涅拉俄斯向年轻的客人讲述漂泊往事"],[111,113,"阿伽门农家里最后一笔血债"],[114,95,"姐弟相认以前，那场献祭有几种结果"],[116,122,"奥德修斯为什么只身漂到女神岛上"],[117,121,"神罚以另一种方式追上了船"],[119,127,"喀耳刻的儿子从海上赶来寻父"],[120,129,"在另一个关于冥府的故事里，奥德修斯也有一次选择"],[123,93,"从犁头前的婴儿到并肩而立的父子"],[124,126,"认出奥德修斯的几个办法"],[126,127,"婚床搬不走，归人是否还会远行"],[128,57,"赫拉克勒斯的儿女为什么要离乡"],[56,5,"巨人和提坦是同一批敌人吗"],[24,23,"王宫里的保姆原来有个失踪的女儿"],[68,69,"在猎场上得过奖的阿塔兰忒又站上跑道"],[100,105,"从海边帐篷走出去的两位说客后来争起了铠甲"],[19,28,"年轻人拒绝求爱，在水边变成了另一种植物"]],"1":[[14,35,"那个替众神脱身的洛基，后来为什么会被绑起来"],[8,2,"奥丁曾经去找密弥尔换取智慧"],[15,25,"一柄出自矮人锻炉的锤子，怎么成了新娘的聘礼"],[16,17,"失去父亲的斯卡蒂亲自登门索赔"],[18,19,"兄妹二人各自遇到一场艰难的求婚"],[19,48,"弗雷为婚事送出去的宝剑，后来有多要紧"],[27,48,"这次钓鱼没能了结的事要留到最后"],[30,33,"换一位丹麦讲述者，巴德尔的死又是另一回事"],[34,11,"宴席上受人指责的奥丁为知识付过怎样的代价"],[38,40,"父亲的断剑怎样回到儿子手中"],[39,45,"黄金到了莱茵河底，那道诅咒结束了吗"],[42,44,"火墙里认错的人，到了冥府路上还会被提起"],[5,49,"被龙啃食的树根与活下来的两个人"]],"2":[[1,2,"同一轮太阳怎样从另一座城的莲花里升起"],[2,27,"早晨从水里升起的太阳，入夜以后走过了哪些地方"],[3,28,"孟菲斯的工匠神与使雕像能够开口的仪式"],[4,37,"神来到王宫之前，先有神扮作丈夫走进民家"],[7,13,"从年外五天出生的兄妹，到装进木箱的国王"],[8,39,"有了神的名字，能不能再拿走神的书"],[9,20,"哈托尔也有坐在受伤的荷鲁斯身边的时刻"],[10,24,"太阳神离开人世之后，夜里怎样照见死者"],[11,9,"远行的女神也曾以太阳之眼的面貌出现在另一场灾难中"],[12,18,"从盖布父子到荷鲁斯，神的王位怎样交接"],[13,14,"伊西斯在比布鲁斯王宫里做过些什么"],[15,22,"死者的国王还能替活着的儿子说话吗"],[16,17,"救过别人家孩子的伊西斯，遇到自己儿子中毒会怎样做"],[18,22,"一封信没能了结的案子又添了两条船"],[20,23,"宫廷里的争吵到了神庙墙上变成了怎样的战争"],[26,6,"大蛇在每夜同一个时辰挡住太阳的船"],[28,30,"跟着同一位书记官从送葬行列走到天平前"],[29,40,"进了冥界以后，富人还比穷人过得好吗"],[31,25,"死者耕种的土地也在夜航图上"],[36,37,"老国王想当面见一见会施法的人"],[39,40,"父亲亲自吃过亏，儿子又带他走了一趟冥界"]],"3":[[1,10,"神给人造出锄头，最早又是谁挖开河道"],[7,6,"击败提亚马特的马尔杜克还需要一座自己的城"],[11,38,"从造船人自己口中再听一次洪水的经过"],[12,38,"相似的洪水也曾用苏美尔语讲述"],[13,39,"错过长生的两种方式"],[15,17,"当初争婚的牧人为何四处逃命"],[16,18,"同样是七道门，另一种语言里的故事改了哪些地方"],[32,31,"一位守林人在两首诗里怎样求饶"],[34,29,"做梦见到的冥府与从洞口传上来的话"],[30,35,"从城外相遇到城里的挽歌"],[36,40,"寻找永生的国王在死后领到了一件差事"]],"4":[[1,7,"早期赞歌留下的问题，往世书给出的另一种回答"],[6,67,"世界从洪水里获救，过一个时代又会怎样"],[8,9,"两个守门人带着诅咒来到人间"],[13,22,"婚礼归途上，两个叫罗摩的人迎面相遇"],[15,16,"萨蒂后来以谁的身份回到山间"],[23,24,"流亡的决定传到弟弟那里"],[26,29,"老鸟没能拦住的那辆车去了哪里"],[28,53,"横渡海峡的神猴怎样难住了自己的弟弟"],[34,35,"回到王城，故事是否真的结束了"],[36,41,"当年没能被杀死的孩子回来了"],[44,57,"誓言如何把毗湿摩留在了战场上"],[45,57,"多年以前安芭的心愿在阵前实现"],[46,55,"失去的长子，迟了许多年的相认"],[51,61,"骰局旁许下的誓言要等到最后一天偿还"],[55,63,"战后河畔，贡蒂终于向其余儿子开口"],[58,62,"激昂留下尚未出生的孩子"],[63,65,"甘陀利的诅咒一直跟着黑天"]],"5":[[5,20,"天离人间越来越远，古书讲过不止一种缘故"],[23,33,"射日的羿和取代夏王的后羿，典籍怎样区分二人"],[23,24,"月亮上的那只蟾蜍是谁"],[23,41,"从西王母那里得到过什么长生之物"],[15,16,"战鼓的皮从东海一座山上来"],[28,31,"大禹开山时，家里的人来送饭了"],[1,2,"开辟天地的传说与抟土造人的传说"],[3,36,"同样是踩了一个脚印，后来生下了谁"],[7,14,"炎帝和神农的名字怎样合到了一起"],[8,22,"古书里两种叫作羲和的人物"],[9,38,"遇见西王母的周天子"],[10,11,"两位一直赶路的山海经人物"],[21,40,"两对被分开的人怎样留在了夜空里"],[30,52,"无支祁与孙悟空，有什么理由把它们放在一起读"],[31,32,"从石中出生的启接下父亲的位置"],[37,49,"把周人征商的古老传说同后来的小说对读"],[46,54,"唐太宗走过地府，后来谁去西天取经"],[48,53,"莲花化身的哪吒也上了花果山"],[50,53,"《封神演义》的杨戬与《西游记》的二郎神"]],"6":[[4,5,"从黄泉归来后的一次沐浴"],[7,8,"岩户外的镜子和珠串从哪里来"],[10,36,"蛇尾里的宝剑怎样救了远行的王子"],[28,29,"离去的丰玉姬又托人捎来一首歌"],[3,21,"从斩杀火神的剑上诞生的使者"],[6,24,"誓约中诞生的神，把下凡的任务托给儿子"],[18,33,"在山上接受祭祀的神，怎样又在梦里出现"],[23,24,"国土让出以后，谁来接管"],[26,27,"被选中的木花咲耶姬为什么要走进火里"],[30,32,"东征的兄弟们终于有了战果"],[36,38,"宝剑不在身边的那一次远行"]],"7":[[3,16,"恶灵闯进的世界最终如何复原"],[7,24,"在海中树上栖息的鸟，怎样来到了英雄的家中"],[11,18,"伊玛和贾姆希德，古老的君王有过两个名字"],[13,43,"同一位国王和先知，进入英雄史诗以后"],[19,20,"在扎哈克手下活下来的年轻人去了哪里"],[25,24,"扎尔的婚事与鲁斯塔姆的诞生"],[26,47,"拉赫什陪主人走完最后一程"],[30,31,"两军为什么都没有揭开父亲的身份"],[32,46,"失去儿子的鲁斯塔姆又听到了一位父亲的托付"],[33,36,"父亲经受的火与儿子渡过的河"],[39,41,"用宝杯照看别人的君主怎样离开了人间"]],"8":[[3,6,"银手国王重新执政以后，战场上又有谁失去亲人"],[4,17,"塔拉宫门前的年轻人来到阿尔斯特英雄的梦里"],[8,9,"米尔诸子登岛以后，神族搬去了哪里"],[13,34,"两位离开故乡的人怎样面对人间的时间"],[15,22,"一场赛马怎样让边境在大军来时无人防守"],[17,24,"鲁格第二次照料这位少年"],[19,25,"女武师教给弟子们的本领在渡口重逢"],[19,20,"出海学艺的英雄留下一个孩子"],[22,26,"王后想要的牛，最后走到了哪里"],[30,32,"年轻的首领自己也到了想娶亲的年纪"],[35,37,"异界归来的普伊尔与失踪的孩子"],[39,41,"活着回来的马纳维丹再次动身"],[43,45,"从前得不到名字的男孩又一次需要舅舅帮忙"]],"9":[[1,20,"泥和木头都试过以后，为什么轮到玉米"],[4,19,"埋在倒塌的屋子下的四百人，何时再被人提起"],[6,3,"震山者的父亲也曾受过两兄弟的骗"],[8,9,"血月怎样在冥府的刀下保住孩子"],[7,12,"那一套落在屋梁上的旧球具原来属于谁"],[10,11,"两位哥哥走进林子之后，家里还能听见他们的乐声吗"],[13,18,"球员不在家时，祖母怎样知道孩子们的死活"],[14,16,"蝙蝠屋里掉了头的人，天亮以后还得上场"],[17,18,"把骨头磨成粉的主意是怎样传到冥主耳中的"],[21,25,"守着神火的那一代人留下什么东西"],[22,26,"先祖曾经渡过大海，后辈为什么也要走一趟"],[18,28,"看看另一地区的器物上怎样画玉米神"],[2,29,"一场洪水在帕伦克的碑铭上留下了另一种样子"],[19,31,"太阳和月亮的来历，克奇人另有一个讲法"]]};
echoes.push(...[["0-25","4-52","带一个人回来","俄耳甫斯不能回头看，萨维德丽却一直跟在死神身后说话。听一听两人是怎样求情的。"],["0-76","7-29","飞得太高","代达罗斯教儿子怎样飞出海岛，波斯国王请人把宝座送上天空。两次飞行，各有一个办法对付引力。"],["0-13","3-13","洪水退去之后","一对夫妇捡起石头，造船的人为神献祭。灾难过去以后，最需要重新安排的是人怎样留在世上。"],["0-14","5-12","谁追得上太阳","法厄同握着马缰，不知道怎样让太阳车慢一点。夸父追着太阳跑，却先找不到水了。"],["0-43","1-40","斩下头颅之后","美杜莎的脸依然能使人石化，龙血让齐格尔德听懂了鸟语。英雄在战斗结束时，才知道自己带走了什么。"],["0-80","4-53","回答问题，救下人命","在忒拜的城外，一个过路人必须答出人的一生。在林间的湖边，坚战得先学会听完问题。"],["0-95","6-36","船为什么开不动","希腊船队在港口苦等风来，东征的王子在海上遇见狂风。诗人把两名女子留在了船队出发的地方。"],["0-57","8-32","赶不及送到的救助","一件保存多年的衣裳，一捧取自泉眼的水。两位英雄的最后几个时辰，都交给了身边最熟悉的人。"],["0-106","8-38","藏在礼物里的军队","木马看上去像献给神的礼物，威尔士故事里的袋子看上去像一袋面粉。守门人会怎样检查它们？"],["0-101","3-35","活下来的那个人","帕特罗克洛斯披着朋友的铠甲倒在阵前，恩奇都却病了好些天。听到朋友死去，两个英雄把余生用在了不同的事情上。"],["0-105","1-38","战士留下的武器","阿喀琉斯的铠甲由两名同袍争领。西格蒙德留下的只有几块断剑，妻子把它们收给了还没出生的儿子。"],["0-124","4-65","最后还跟着一条狗","一条老狗等到主人回家。另一条狗跟着主人离家，走到了天门前。"],["0-125","4-23","一张弓前的求婚人","替求婚者准备的弓都很难拉。一个人凭它赢得新娘，另一个人正用这张旧弓找回自己的家。"],["0-126","8-20","不知道父亲是谁的孩子","同样是渡海寻找父亲，一个儿子带着鱼刺做成的矛，一个儿子守着不能说出姓名的禁令。"],["3-22","5-18","书写开始的那天","乌鲁克的使者记不住一篇口信，仓颉留心脚边的鸟兽足迹。两地的传说给发明文字的人出了不同的难题。"],["3-27","7-47","一只漂在河上的篮子","萨尔贡在水里被人捞了上来。达拉布也顺水漂走，直到有人把他养大，母亲才重新见到他。"],["1-18","5-40","园中果实","没有伊登，神也会衰老。汉武帝想把桃核留下，王母告诉他，长出这种桃子需要多少年。"],["1-36","8-46","王的亲族和一场考验","一把剑插进树干，一头野猪带着梳子在海上奔逃。有人凭自己的力气拔出剑，有人得请来一整支队伍。"],["5-30","6-27","母亲曾经是什么样子","石头里生出启，火中的产屋里生出三兄弟。孩子们后来怎么继承父辈的事业，还得接着往下读。"],["6-39","8-13","回乡的船","登岸前，有人得到一只不能打开的盒子，有人听到一句不能踏上陆地的叮嘱。他们都去过时间走得很慢的地方。"],["7-32","4-34","火能替谁说话","王子骑着马冲进火堆，王后自己走上柴薪。他们都平安走出了火焰，流言有没有从此消失？"],["1-5","5-5","人由什么做成","北方的神在海边遇见树木，女娲捧起手边的黄土。接下来，要让这些材料会走、会说话。"],["3-4","6-12","神手里的农具","锄头在苏美尔人的土地上分开天地。出云的神用锄削下远处的土地，再拿绳子一点一点拖近。"],["4-36","8-17","英雄小时候住在谁家","黑天被送过风雨中的河流，阿尔斯特的小英雄也有许多人争着抚养。日后他们有了自己的名字，人们还记得那些家庭。"],["2-6","9-4","先有人开口","在孟菲斯，工匠神心里想到的事，舌头说出来就有了形状。基切的造物者们先在黑暗里交谈，随后叫大地升了起来。"],["2-9","0-15","给生产的母亲腾个地方","一边从历法外借来五天，一边到海上找一座肯落脚的小岛。两位母亲都有孩子要出生，难处一在日子，一在地方。"],["2-15","0-24","不肯睡的母亲","埃及和希腊的女神都做过异乡孩子的乳母。两个王后都撞见了火里的秘密，也都伸手去救了自己的孩子。"],["2-31","8-33","一座想再去的岛","水手离开孤岛，奥辛离开青春之国。听完迎送他们的人最后的叮嘱，再去看各自回家的情形。"],["2-37","0-45","从出生就知道的死法","家人为一个孩子造了高墙，另一个老人自己逃往别处。早早听到神谕，究竟给这一家人多留了多少做选择的机会？"],["2-39","7-17","从死者那里回来的客人","埃及的小儿子带父亲看冥府，波斯的祭司回来后请人记录见闻。故事讲到这里，才说出死者生前做过什么。"],["9-5","3-14","幸存者还记得什么","苏美尔的造船人活了下来，基切传说里的木人却让锅和磨石一件件说出了它们受的苦。洪水退后，地上还留着什么？"],["9-10","0-32","长辈交代的差事","田里的玉米不够装满网袋，堆在屋里的种子来不及分清。有人听见女主人的命令，也有小小的帮手听见了姑娘的祈求。"],["9-14","8-37","谁来替人传句话","布兰文教会一只椋鸟送信。祖母派出的小小信使半路进了别人的肚子，口信却还在往前走。"],["9-7","1-23","大块头也会受骗","堆山者伸手去取一只假蟹。索尔在一座又长又窄的房间里过夜，第二天才找到那间屋子的主人。"]]);

const nPaths=V.reduce((n,v)=>n+v.trails.length,0);
const toTrail=(i,k=0)=>'#paths/'+i+'/'+k;
const along=(i,k,j)=>toRead(i,j)+'/path-'+k;
function currentTrail(){
 if(page!=='read'&&page!=='paths')return -1;
 const m=location.hash.match(page==='read'?/\/path-(\d+)$/:/^#paths\/\d+\/(\d+)$/);
 const k=m?Number(m[1]):-1,t=V[vi].trails[k];
 if(page==='paths')return t?k:0;
 return t?.ids.includes(sj)?k:-1
}
function resumeAt(s){
 const v=V[s.i];
 if(v.trails[state.track]?.ids.includes(s.j))return along(s.i,state.track,s.j);
 return toRead(s.i,s.j)+(v.p[state.follow]?.eps.includes(s.j)?'/via-'+state.follow:'')
}
function pathLinks(i,j){
 const found=V[i].trails.map((p,k)=>({p,k})).filter(({p,k})=>p.ids.includes(j)&&currentTrail()!==k);
 if(!found.length)return '';
 return `<section class="other-paths"><h3>沿着这段故事读</h3>
 ${found.map(({p,k})=>`<a href="${toTrail(i,k)}">${I('journey')}<b>${p.title}</b><small>第 ${p.ids.indexOf(j)+1} 篇　/　共 ${p.ids.length} 篇</small>${I('right')}</a>`).join('')}</section>`
}
const pathArt=[[3,7,5,5,2,3,4,6,7],[3,3,3,4],[1,1,3,3],[1,2,3,2],[3,5,2,5,5],[4,4,4,4,3],[2,2,3,2],[2,0,2,4],[3,6,1,4],[2,4,2,2]];
const focalY=[[23,0,16,0,0,0,32,0,6],[0,0,0,0],[20,8,18,12],[14,10,11,39],[0,14,12,0,0],[26,5,25,0,27],[9,20,24,0],[0,21,5,34],[9,8,2,9],[4,0,23,6]];
function pathsPage(){
 const i=vi,k=currentTrail(),v=V[i],r=v.trails[k],n=readCount(v,r.ids),painting=r.ids[pathArt[i][k]];
 const prev=v.trails[k-1],next=v.trails[k+1];
 const last=lookup[state.history[0]],restored=last?.i===i&&state.track===k&&r.ids.includes(last.j);
 let start=restored?last.j:r.ids[0];
 if(restored&&done(i,start))start=r.ids[r.ids.indexOf(start)+1]??r.ids[0];
 const begin=restored&&start!==r.ids[0]?'接着读':n===r.ids.length?'重读这条线':'从头读';
 main.innerHTML=`<div class="wrap subpage paths-page">
 ${panelTitle('故事脉络','Reading Paths')+regionRow(i,'paths',false)}
 <div class="path-layout">
  <aside class="parts-path">
   <div><h2><a href="#volume/${i}">${volName(i)}${I('right')}</a></h2><span>${v.trails.length} 条脉络</span></div>
   <nav aria-label="本卷故事脉络">${v.trails.map((p,l)=>`<a href="${toTrail(i,l)}" ${l===k?'aria-current="true"':''}><small>${num(l+1)}</small><span>${p.title}</span><i>${readCount(v,p.ids)===p.ids.length?I('check'):p.ids.length+' 篇'}</i></a>`).join('')}</nav>
   <div class="path-actions"><button class="subtle" data-act="toc">${I('list')}全卷目录</button><a class="subtle" href="#graph/${i}">${I('mesh')}人物图谱</a></div>
  </aside>
  <article class="path-article">
   <div class="path-prologue" style="--crop:${focalY[i][k]}%">
     ${artBtn(i,painting,'path-painting')}
     <div><span class="path-number">${I('journey')}故事脉络　/　${num(k+1)}</span>
     <h2>${r.title}</h2><p>${r.lead}</p>
     <div><a class="gilt" href="${along(i,k,start)}">${I('book')}${begin}${I('right')}</a><span>已读 ${n} / ${r.ids.length} 篇</span></div></div>
   </div>
   <ol class="path-flow" aria-label="本条脉络的阅读顺序">${r.steps.map(({j,text},pos)=>{
     const s=v.chapters[j],seen=done(i,j);
     return `<li><a href="${along(i,k,j)}" ${seen?'class="seen"':''}>
     <span class="path-point" aria-label="第 ${pos+1} 篇${seen?'，已读':''}">${seen?I('check'):num(pos+1)}</span>
     ${plate(i,j)}<div><div class="path-stop"><h3>${s.title}</h3><span>${partName(s.part)}　·　卷内第 ${s.pos+1} 篇</span></div><p>${text}</p></div>${I('right')}</a></li>`
   }).join('')}</ol>
   <div class="adjacent">
    ${prev?`<a href="${toTrail(i,k-1)}"><small>上一条脉络</small>${prev.title}</a>`:`<a href="#volume/${i}"><small>返回卷首</small>${volName(i)}</a>`}
    ${next?`<a href="${toTrail(i,k+1)}"><small>下一条脉络</small>${next.title}</a>`:`<a href="${toTrail((i+1)%V.length)}"><small>换一卷</small>${volName((i+1)%V.length)}</a>`}
   </div>
  </article>
 </div></div>`;
 const box=$('.parts-path nav'),active=$('.parts-path [aria-current]');
 if(active&&box.scrollHeight>box.clientHeight)box.scrollTop=active.getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight/2+24
}
function trailMargin(i,j,k){
 const v=V[i],r=v.trails[k];
 return `<section class="toc path-toc"><div><a href="${toTrail(i,k)}">${I('journey')}${r.title}</a><button data-act="toc" class="subtle" title="全卷目录">${I('list')}目录</button></div>
 <nav aria-label="这条脉络上的故事">${r.ids.map((n,m)=>`<a href="${along(i,k,n)}" ${j===n?'aria-current="page"':''}><small>${num(m+1)}</small>${v.chapters[n].title}${done(i,n)?I('check'):''}</a>`).join('')}</nav></section>`
}
function trailNav(i,j,k){
 const v=V[i],r=v.trails[k],pos=r.ids.indexOf(j),next=r.steps[pos+1];
 const jump=d=>{
   const t=r.steps[pos+d];
   if(!t)return d>0?`<a href="${toTrail(i,k)}" class="subtle">看整条脉络 ${I('right')}</a>`:'<span></span>';
   return `<a class="thread-link" href="${along(i,k,t.j)}">${d<0?I('left'):''}<span><small>${d<0?'上一篇':'接着读'}</small>${v.chapters[t.j].title}</span>${d>0?I('right'):''}</a>`
 };
 return `<section class="follow-line trail-nav">
 <div><a href="${toTrail(i,k)}">${I('journey')}<b>${r.title}</b></a><span>${pos+1} / ${r.ids.length}</span><a class="leave-thread" href="${toRead(i,j)}">按目录读</a></div>
 ${next?`<p>${next.text}</p>`:`<p>《${r.title}》到这里读完了。</p>`}
 <nav aria-label="按故事脉络阅读">${jump(-1)}${jump(1)}</nav></section>`
}

function currentThread(){
 if(page!=='read')return -1;
 const m=location.hash.match(/\/via-(\d+)$/);
 if(!m)return -1;
 const k=Number(m[1]);
 return V[vi].p[k]?.eps.includes(sj)?k:-1
}
function threadNav(){
 const k=currentThread();if(k<0)return '';
 const person=V[vi].p[k],{eps}=person,pos=eps.indexOf(sj);
 const target=d=>eps[pos+d]===undefined?'':`<a class="thread-link" href="${toRead(vi,eps[pos+d])+'/via-'+k}">${d<0?I('left'):''}<span><small>${d===-1?'上一次出场':'下一次出场'}</small>${V[vi].chapters[eps[pos+d]].title}</span>${d>0?I('right'):''}</a>`;
 return `<section class="follow-line"><div><a href="${toMap(vi,k)}">${port(vi,k)}<b>${person.n}</b></a><span>${pos+1} / ${eps.length}</span><a class="leave-thread" href="${toRead(vi,sj)}">按目录读</a></div>
 <nav aria-label="按人物阅读">${target(-1)||'<span></span>'}${target(1)||`<a href="${toMap(vi,k)}" class="subtle">回到人物图谱 ${I('right')}</a>`}</nav></section>`
}
function nextReading(dir){
 const path=currentTrail();
 if(path>=0){
  const ids=V[vi].trails[path].ids,n=ids[ids.indexOf(sj)+dir];
  return n===undefined?'':along(vi,path,n)
 }
 const k=currentThread();if(k!==-1){
   const list=V[vi].p[k].eps,j=list[list.indexOf(sj)+dir];
   return j===undefined?'':toRead(vi,j)+'/via-'+k;
 }
 const t=allStories[allStories.indexOf(lookup[rkey(vi,sj)])+dir];
 return t?toRead(t.i,t.j):''
}
function sourceCards(i,subset){
 const b=V[i];
 const storyBack=(k,j)=>{const c=b.chapters[j];return `<a class="back-story" href="${toRead(i,j)}" title="${esc(c.aka)}" data-source="${k}">${I('book')}<span>${num(c.pos+1)}</span>${c.title}${I('right')}</a>`};
 return `<div class="source-cards">${(subset||b.s.map((_,k)=>k)).map(k=>{
  const s=b.s[k];
  const external=`<a id="reference-${k}" class="ref-web" href="${esc(s.url)}" target="_blank" rel="noreferrer noopener" title="联网查看 · ${esc(s.title)}">
  <div><small>${s.era}</small><h3>${s.title}</h3><p>${s.desc}</p></div>
  <span class="subtle">${I('archive')}查阅</span></a>`;
  if(page!=='sources')return external;
  const refs=b.order.filter(j=>b.chapters[j].ss.includes(k));
  const links=refs.map(j=>storyBack(k,j)).join('');
  return `<section class="ref-group">${external}${refs.length>1?`<details class="back-stories"><summary>${I('book')}相关故事 · ${refs.length} 篇 ${I('down')}</summary><div>${links}</div></details>`:links}</section>`
 }).join('')}</div>`
}

function peopleThreads(i,j){
 const v=V[i],s=v.chapters[j],others=[];
 for(const [a,b,text] of threads[i]||[]){
   const m=v.order[a-1],n=v.order[b-1];if(m!==j&&n!==j)continue;
   const k=m===j?n:m;
   if(v.chapters[k]&&k!==j&&!others.some(item=>item.k===k))others.push({k,text})
 }
 const byName=v.order.map(k=>({k,pp:v.chapters[k].pp.filter(a=>s.pp.includes(a))})).filter(o=>o.pp.length&&Math.abs(s.pos-v.chapters[o.k].pos)>1&&!others.some(x=>x.k===o.k));
 const sc=o=>o.pp.reduce((n,p)=>n+1/v.p[p].eps.length,0)+.04*o.pp.length;
 const used=new Set();
 for(const {k,pp} of byName.sort((a,b)=>sc(b)-sc(a)||Math.abs(s.pos-v.chapters[a.k].pos)-Math.abs(s.pos-v.chapters[b.k].pos))){
  if(others.length>=3)break;
  const who=pp.filter(p=>!used.has(p)).sort((a,b)=>v.p[a].eps.length-v.p[b].eps.length)[0];if(who===undefined)continue;
  used.add(who);
  others.push({k,text:v.p[who].n+' · '+v.chapters[k].aka})
 }
 return others.length?`<section class="threads"><h3>故事里的线索</h3>${others.slice(0,4).map(({k,text})=>{let c=v.chapters[k];return `<a href="${toRead(i,k)}">${plate(i,k)}<span><small>${c.pos<s.pos?'回看':'往后读'}　${num(c.pos+1)} · ${c.title}</small>${text}</span>${I('right')}</a>`}).join('')}</section>`:''
}
function highlight(t){
 return esc(t).replace(/「([^」]+)」/g,'<span class="excerpt">「$1」</span>')
}
function proseMarkup(s){
 return s.prose.split(/\n+/).map((t,q)=>{
  if(!state.gloss)return `<p>${highlight(t)}</p>`;
  let end=0,html='';
  for(const [p,a,b,k] of s.names){
   if(p!==q)continue;
   const name=V[vi].p[k].n;
   html+=highlight(t.slice(end,a))+`<a class="name-mark" data-act="name-card" aria-haspopup="dialog" data-i="${k}" href="${toMap(vi,k)}" title="查看${name}的人物注">${esc(t.slice(a,b))}</a>`;
   end=b
  }
  return `<p>${html+highlight(t.slice(end))}</p>`
 }).join('')
}
function toggleGloss(){
 const b=$('.type-note'),line=$$('.prose .excerpt').findIndex(e=>e.classList.contains('flash-line'));
 state.gloss=!state.gloss;save();
 b.setAttribute('aria-pressed',String(state.gloss));
 $('.prose').innerHTML=proseMarkup(V[vi].chapters[sj]);
 if(line>=0)$$('.prose .excerpt')[line]?.classList.add('flash-line');
 trackProgress()
}
function showNameCard(k){
 const v=V[vi],s=v.chapters[sj],p=v.p[k];
 const links=v.l.filter(([a,b])=>(a===k&&s.pp.includes(b))||(b===k&&s.pp.includes(a)));
 const lines=links.map(([a,b,type,label,prose])=>{
  const m=a===k?b:a;
  return `<details class="person-edge"><summary>${port(vi,m)}<b>${v.p[m].n}</b><span style="--hue:${hues[type]}">${label}</span>${I('down')}</summary><p>${prose}</p></details>`
 }).join('');
 const trail=p.eps.length>1&&currentThread()!==k;
 modal('info-dlg person-card',`${xBtn()}<div class="note-portrait">${port(vi,k)}<div><span>${p.title}</span><h2 id="dialogTitle">${p.n}</h2><em>${p.alias}</em></div></div>
 <details class="bio-note"><summary>人物小传<small>可能涉及后文</small>${I('down')}</summary><p>${p.desc}</p></details>
 ${lines?`<section class="person-links"><h3>与本篇人物的关系</h3>${lines}</section>`:''}
 <div class="dialog-actions"><a href="${toMap(vi,k)}" class="outline">${I('mesh')}人物关系图</a>${trail?`<a href="${toRead(vi,sj)}/via-${k}" class="outline" title="沿${p.n}的出场顺序读，共 ${p.eps.length} 篇">${I('book')}沿此人读</a>`:''}<button class="gilt" data-act="close">继续阅读</button></div>`)
}
function readPage(){
 const i=vi,j=sj,v=V[i],s=v.chapters[j],key=rkey(i,j),id=allStories.indexOf(lookup[key]),echo=echoFor(key),a=v.arc[s.part];
 const path=currentTrail();state.track=path;state.follow=currentThread();state.history=[key,...state.history.filter(k=>k!==key)].slice(0,allStories.length);save();
 const next=allStories[id+1],link=k=>{const c=allStories[k];return c?`<a href="${toRead(c.i,c.j)}"><small>${k>id?'下一篇':'上一篇'} · ${V[c.i].name} ${num(c.pos+1)}</small>${c.title}</a>`:`<a href="#home"><small>返回</small>神话总览</a>`};
 main.innerHTML=`<div class="reading-head wrap">${crumb(i,s.title)}
 <div class="typeset"><button data-act="toc" class="read-toc" aria-label="全卷目录" title="全卷目录">${I('list')}<span>目录</span></button><i></i>${btn('smaller','minus','减小字号')}<span>字</span>${btn('bigger','plus','增大字号')}<i></i><button data-act="paper"></button><i></i>${saveBtn(i,j,true)}</div></div>
 <div class="wrap reading">
  <div class="marginal">
   <div class="sticky-margin">
    ${artBtn(i,j,'folio')}
    ${path>=0?trailMargin(i,j,path):`<section class="toc"><div><a href="${toPart(i,s.part)}">${partName(s.part)} · ${a.title}</a><button data-act="toc" class="subtle">${I('list')}目录</button></div>
    <nav aria-label="本部故事">${a.ids.map(k=>`<a href="${toRead(i,k)}" ${k===j?'aria-current="page"':''}><small>${num(v.chapters[k].pos+1)}</small>${v.chapters[k].title}${done(i,k)?I('check'):''}</a>`).join('')}</nav></section>`}
   </div>
  </div>
  <article class="reading-article">
   <div class="chapter-meta"><a href="${toPart(i,s.part)}">${v.name} · ${partName(s.part)}</a>　 / 　第 ${s.pos+1} 篇　 · 　${s.tag}<button class="type-note" data-act="gloss" aria-pressed="${state.gloss}" title="显示或隐藏人名注。点击带虚线的人名，可看小传及本篇人物关系。">人名注<i></i></button></div>
   <h1>${s.title}</h1>
   <p class="subject">${s.aka}${path>=0?`<a class="trail-origin" href="${toTrail(i,path)}">${I('journey')}${v.trails[path].title}　${v.trails[path].ids.indexOf(j)+1} / ${v.trails[path].ids.length}${I('right')}</a>`:currentThread()!==-1?`<a class="trail-origin" href="${toMap(i,currentThread())}">${I('mesh')}${v.p[currentThread()].n}的故事${I('right')}</a>`:''}</p>
   ${a.ids[0]===j?`<details class="entry"><summary>${I('book')}${a.title} · 导读${I('down')}</summary><p>${a.intro}</p></details>`:''}
   <div class="prose">${proseMarkup(s)}</div>
   <div id="story-end">${rule}</div>
    ${path>=0?trailNav(i,j,path):currentThread()>=0?threadNav():`<div class="read-step"><button class="subtle" data-act="toc">${I('list')}全卷目录</button>${next?`<a href="${toRead(next.i,next.j)}">${i!==next.i?'下一卷 · '+V[next.i].name:next.part!==s.part?'下一部':'下一篇'}　${next.title} ${I('right')}</a>`:`<a href="#volume/${i}">回到卷首 ${I('right')}</a>`}</div>`}
   <section class="annotation"><h3>版本旁注</h3>${s.credit?`<a href="#quotes/${i}" class="text-credit">${I('scroll')}${s.credit.kind} · ${s.credit.source}</a>`:''}<p>${s.note}</p>
    <details><summary>${I('scroll')}典籍出处 <span>${s.ss.length} 条</span>${I('down')}</summary>${sourceCards(i,s.ss)}</details>
    ${treasures[i][0]===j?`<a class="object-ref" href="#sources/${i}/object">${I('archive')}藏品细读 · ${treasures[i][1]}${I('right')}</a>`:''}</section>
   <div class="cast-links"><h3>故事中的人物</h3>${personLinks(i,s.pp)}</div>
   ${pathLinks(i,j)}${peopleThreads(i,j)}
   ${echo?`<a class="echo" href="${toRead(echo.target.i,echo.target.j)}">
    ${plate(echo.target.i,echo.target.j)}<div><small>跨卷对读 · ${V[echo.target.i].name}《${echo.target.title}》</small><h3>${echo.title}</h3><p>${echo.text}</p></div>
   </a>`:''}
   <div class="adjacent">${link(id-1)}${link(id+1)}</div>
  </article>
 </div>`;
 readerPrefs();
 const toc=$('.toc nav'),current=$('.toc a[aria-current]');if(toc&&current)toc.scrollTop=current.getBoundingClientRect().top-toc.getBoundingClientRect().top-toc.clientHeight/2+20
}
function readerPrefs(){
 D.body.classList.toggle('paper',state.paper&&page==='read');
 if(page!=='read')return;
 const b=$('[data-act=paper]');
 b.innerHTML=I(state.paper?'moon':'sun')+'<span>'+(state.paper?'夜读':'纸色')+'</span>';
 b.title=b.ariaLabel=state.paper?'切换夜读模式':'切换纸色模式';
 $('[data-act=smaller]').disabled=state.size===0;
 $('[data-act=bigger]').disabled=state.size===3;
 $('.prose').style.setProperty('--prose-size',[1.0625,1.1875,1.3125,1.5][state.size]+'rem');
}
function trackProgress(){
 const el=$('#progress');
 if(page!=='read'){el.style.width='0';return}
 const prose=$('.prose');if(!prose)return;
 let box=prose.getBoundingClientRect();
 const val=box.bottom<innerHeight-16?1:Math.max(0,Math.min(1,(scrollY/(box.bottom+scrollY-innerHeight+16))));
 el.style.width=(val*100)+'%';
 if(val>=1&&!done(vi,sj)){state.visited.push(rkey(vi,sj));save();let e=$('.toc [aria-current]');if(e&&!e.querySelector('svg'))e.insertAdjacentHTML('beforeend',I('check'))}
}

function smallRow(s){
 const {i,j}=s;
 return `<div class="story-line"><a href="${toRead(i,j)}">
 ${plate(i,j)}<div class="sline-info"><small>${V[i].name} · ${num(s.pos+1)}　/　${s.tag}</small>
 <h3>${s.title} ${done(i,j)?'<em>已读</em>':''}</h3>
 <p>${s.aka}</p></div></a>${saveBtn(i,j)}</div>`
}
const topics='全部 创世 神权 英雄 远行 情缘 战争 王朝 变形 抉择 生死 终局'.split(' ');
const storyStep=20;
function storiesPage(){
 main.innerHTML=`<div class="wrap subpage library">
  ${panelTitle('故事索引','Story Index') + regionRow(vi,'stories')}
  <div class="select-bar topic-bar">
   <div class="topic">${topics.map(e=>`<button data-act="tag" data-tag="${e}">${e}</button>`).join('')}</div>
  </div>
  <div class="search-tools">${findField('story-find','篇名、人物或正文',storyQuery)}
   <span id="story-result" role="status"></span>
   <a class="subtle" href="#quotes${vi!==-1?'/'+vi:''}">${I('scroll')}神话选句</a>
   <button class="subtle" data-act="random">${I('die')}随机一篇</button>
  </div><div id="lines"></div>
 </div>`;
 $('#story-find').oninput=e=>{storyQuery=e.target.value;storyPage=0;showStories()};
 showStories()
}
const storyKey=new Map();
function matchStory(s,q){
 if(!q)return true;
 if(!storyKey.has(s.key)){
  const v=V[s.i];storyKey.set(s.key,compact([s.title,s.aka,s.prose,s.note,v.name,v.arc[s.part].title,...s.pp.flatMap(k=>nameForms(v.p[k]))].join('|')))
 }
 return storyKey.get(s.key).includes(q)
}
function filteredStories(){const q=compact(storyQuery);return allStories.filter(s=>(vi===-1||s.i===vi)&&(theme==='全部'||s.tag===theme)&&matchStory(s,q))}
function showStories(){
 $$('.topic button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag===theme));
 const list=filteredStories();$('[data-act=random]').disabled=!list.length;
 const total=Math.ceil(list.length/storyStep);
 storyPage=Math.max(0,Math.min(storyPage,total-1));
 $('#story-result').textContent='共 '+list.length+' 篇';
 $('#lines').innerHTML=list.length?`<div class="story-lines">${list.slice(storyPage*storyStep,(storyPage+1)*storyStep).map(smallRow).join('')}</div>${paginate(storyPage,total,'stories-pager')}`:empty('没有找到相关故事','可以改用另一个名字，或清除筛选。','<button class="outline" data-act="clear-story">清除筛选</button>')
}
function quotesPage(){
 const list=excerpts.filter(e=>vi===-1||e.s.i===vi);
 main.innerHTML=`<div class="wrap subpage quotes-page">${panelTitle('神话选句','Passages','共 '+list.length+' 处。古籍原文、译写与故事重述分别标明。点选一句，回到故事里。')+regionRow(vi,'quotes')}
 <div class="quotes">${list.map(({t,s})=>`<a href="${toRead(s.i,s.j)}/line-${s.lines.indexOf(t)}"><div>${plate(s.i,s.j)}</div><blockquote>「${esc(t)}」</blockquote><span class="line-credit">${s.credit.kind} · ${s.credit.source}</span><small>${V[s.i].name} · ${num(s.pos+1)}　${s.title}${I('right')}</small></a>`).join('')}</div></div>`
}
function savedPage(){
 const items=(savedTab===1?state.history:state.saved).map(k=>lookup[k]);
 const total=Math.ceil(items.length/storyStep);savedPageNo=Math.max(0,Math.min(savedPageNo,total-1));
 main.innerHTML=`<div class="wrap subpage library">
 ${panelTitle('我的书架','My Library',canStore?'收藏和阅读记录保存在当前浏览器。':'当前浏览器限制本地存储，本次阅读记录将在关闭后清除。')}
 <div class="tabs"><button data-act="saved-tab" data-i="0" aria-pressed="${!savedTab}">${I('save')}我的收藏 · ${state.saved.length}</button><button data-act="saved-tab" data-i="1" aria-pressed="${!!savedTab}">${I('history')}阅读记录 · ${state.history.length}</button></div>
 ${items.length?`<div class="story-lines">${items.slice(savedPageNo*storyStep,(savedPageNo+1)*storyStep).map(smallRow).join('')}</div>${paginate(savedPageNo,total,'saved-pager')}`:empty(savedTab?'还没翻开第一篇故事':'还没有收藏的故事',savedTab?'打开任意一篇，稍后就能从这里接着读。':'点故事旁的书签，可以把喜欢的篇章留在这里。','<a class="gilt" href="#stories">'+I('book')+'浏览故事</a>')}
 </div>`;
}
function empty(title,desc,extra=''){return `<section class="empty">${rule}<h3>${title}</h3><p>${desc}</p>${extra}</section>`}
function toggleSave(key){
 const now=!saved(key);
 state.saved=now?[key,...state.saved]:state.saved.filter(k=>k!==key);save();
 if(page==='saved'&&!savedTab)savedPage();else $$('button.save-it[data-key="'+key+'"]').forEach(b=>{
  b.classList.toggle('on',now);b.setAttribute('aria-pressed',now);b.title=now?'取消收藏':'收藏故事';b.setAttribute('aria-label',b.title);
  let label=$('span',b);if(label)label.textContent=now?'已收藏':'收藏'
 });
 say(now?'已收藏《'+lookup[key].title+'》':'已取消收藏')
}

const edges={'亲':'亲缘与婚姻','盟':'协作与关联','敌':'对抗与冲突'}, hues={'亲':'#ecc47f','盟':'#8fc9c4','敌':'#e58972'};
function graphPage(){
 const v=V[vi];
 main.innerHTML=`<div class="wrap subpage graph-page">
 ${panelTitle('人物关系图','Divine Genealogies')}
 ${regionRow(vi,'graph',false)}
 <div class="graph-heading"><h2><a href="#volume/${vi}">${volName(vi)}</a><small>${v.p.length} 位角色 · ${v.l.length} 组关系</small></h2>
 <div class="graph-views"><button data-act="map-type" data-i="0">${I('mesh')}核心群像</button><button data-act="map-type" data-i="1">${I('lens')}个人关系</button><button data-act="map-type" data-i="2">${I('list')}全部人物</button></div><button class="subtle trace-btn" data-act="trace">${I("search")}查两人关系</button></div>
 <div class="atlas">
 <section class="sky-panel">
 <div class="legend" aria-label="选择显示的连线">${['',...Object.keys(edges)].map(e=>`<button data-act="edge" data-type="${e}" ${e?'style="--hue:'+hues[e]+'"':''}>${e?'<span></span>'+edges[e]:'全部'}</button>`).join('')}</div>
 <div id="roster-tools">${findField("roster-find","查找本卷人物或称号",graphText)}<span id="roster-count" role="status"></span></div><div id="map-holder"></div>
 <div id="map-pages"></div><div class="graph-bar"><span id="map-tip"></span><div>${btn('map-minus','minus','缩小图谱')}<button class="zoom-value" data-act="map-reset" title="还原图谱" aria-label="还原图谱">100%</button>${btn('map-plus','plus','放大图谱')}</div></div>
 </section>
 <aside class="identity" id="identity" aria-label="人物详情"></aside>
 </div>
 <section class="graph-note"><p>${v.history}</p><a class="subtle" href="#sources/${vi}">${I('archive')}本卷典籍</a></section>
 </div>`;
 $('#roster-find').oninput=e=>{graphText=e.target.value;rosterPage=0;drawGraph()};drawGraph()
}
function drawGraph(keep=false){
 const i=vi,v=V[i],person=v.p[pi],panel=$('#map-holder');
 if(!panel)return;
 panel.style.setProperty('--graph-zoom',graphZoom);
 const sx=keep?panel.scrollLeft:0,sy=keep?panel.scrollTop:0;

 const linked=v.l.filter(l=>!graphFilter||l[2]===graphFilter),links=v.l.slice(0,v.coreLinks).filter(l=>!graphFilter||l[2]===graphFilter);
 const near=ls=>ls.filter(l=>l[0]===pi||l[1]===pi).map(([x,y,t,text])=>({id:x===pi?y:x,t,text}));
 const neighbors=near(links),ids=neighbors.map(n=>n.id),allNear=near(linked);
 graphList=graphMode===2;
 $$('.graph-views button').forEach(el=>el.setAttribute('aria-pressed',graphMode==el.dataset.i));
 $$('.legend button').forEach(el=>el.setAttribute('aria-pressed',graphFilter===el.dataset.type));
 $('#map-tip').textContent=graphList?'点选人物，查看小传与关系':(graphZoom>1||matchMedia('(max-width:700px)').matches?'滑动图谱，点标签看关系':graphMode===0?'核心 16 人 · 点头像选人，点标签读关系':'点头像换人，点连线标签读关系');
 $('.graph-bar>div').hidden=graphList;$('#roster-tools').hidden=!graphList;
 $('.legend').hidden=graphList;
 $('.graph-bar .zoom-value').textContent=Math.round(graphZoom*100)+'%';
 $('[data-act="map-minus"]').disabled=graphZoom<=1; $('[data-act="map-plus"]').disabled=graphZoom>=2;
 panel.className=graphList?'name-list':'map-scroller'+(graphMode===1?' orbit':'');
 $('#map-pages').innerHTML='';
 if(graphList){
   const q=compact(graphText);
   const subset=v.p.map((p,k)=>({p,k})).filter(({p})=>!q||compact([p.n,p.alias,p.title,...nameForms(p)].join('|')).includes(q));
   if(q)subset.sort((a,b)=>(compact(b.p.n)===q||nameForms(b.p).includes(q))-(compact(a.p.n)===q||nameForms(a.p).includes(q)));
   const total=Math.ceil(subset.length/14);
   rosterPage=Math.max(0,Math.min(rosterPage,total-1));
   $('#roster-count').textContent=subset.length+' 位';
   panel.innerHTML=subset.slice(rosterPage*14,(rosterPage+1)*14).map(({p,k})=>`<button data-act="pick" data-i="${k}" class="person-row" aria-pressed="${k===pi}">${port(i,k)}<span><b>${p.n}</b><small>${p.title}</small></span></button>`).join('')||empty('没有找到人物','试一试其他译名。');
   $('#map-pages').innerHTML=paginate(rosterPage,total,'roster-pager');
 }else if(graphMode===1){
   const size=6,total=Math.ceil(allNear.length/size);
   orbitPage=Math.max(0,Math.min(orbitPage,total-1));
   if(!allNear.length)panel.innerHTML=empty('没有这类关系','可以切换到其余类型。','<button class="outline" data-act="edge" data-type="">显示全部</button>');
   else{
    const batch=allNear.slice(orbitPage*size,(orbitPage+1)*size);
    panel.innerHTML=drawOrbit(i,pi,batch);enablePan(panel);
    panel.scrollLeft=keep?sx:(panel.scrollWidth-panel.clientWidth)/2;
    panel.scrollTop=keep?sy:(panel.scrollHeight-panel.clientHeight)/2;
    $('#map-pages').innerHTML=paginate(orbitPage,total,'orbit-pager','组')
   }
 }else{
   const width=900,height=620;
   const pts=v.points;
   const deg=v.p.slice(0,16).map((_,k)=>links.filter(a=>a[0]===k||a[1]===k).length);
   let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" style="width:${graphZoom*100}%" class="network" aria-label="${volName(i)}人物关系网络">
    <defs><clipPath id="head"><circle r="34"/></clipPath>
    <radialGradient id="aura"><stop offset="0" stop-color="#fac967" stop-opacity=".37"/><stop offset="1" stop-color="#fac967" stop-opacity="0"/></radialGradient></defs>`;
   const pathCenter=(a,b)=>v.track[v.l.findIndex(([c,d])=>c===a&&d===b||c===b&&d===a)];
   const getLine=(a,b,t,name,focus)=>{
     let [x,y]=pts[a],[u,w]=pts[b],[cx,cy]=pathCenter(a,b);
     return `<path d="M${x} ${y} Q${cx} ${cy} ${u} ${w}" fill="none" stroke="${hues[t]}" stroke-width="${focus?2.4:1.65}" stroke-opacity="${focus?.98:graphFilter?.65:.43}" stroke-dasharray="${t==='敌'?'6 4':t==='盟'?'2 4':'none'}" stroke-linecap="round"><title>${v.p[a].n} · ${name} · ${v.p[b].n}</title></path>`
   };
   for(const [a,b,t,n] of links)if(a!==pi&&b!==pi)svg+=getLine(a,b,t,n,false);
   const used=[],lines={};
   for(const {id} of neighbors){
    let [x,y]=pts[pi],[u,w]=pts[id],[cx,cy]=pathCenter(pi,id);
    lines[id]=Array.from({length:41},(_,j)=>{let t=j/40,s=1-t;return [s*s*x+2*s*t*cx+t*t*u,s*s*y+2*s*t*cy+t*t*w]})
   }
   const nodeHalf=v.p.slice(0,16).map(o=>Math.min(142,Math.max(58,(18)*o.n.length+16))/2);
   const placeLabel=(k,n,t)=>{
    let result,best=1e8;
    for(let f of [16,15]){
      const tw=f*n.length+12,th=f+7;
      for(let j=7;j<=33;j++){
       let [mx,my]=lines[k][j],[ax,ay]=lines[k][j-1],[bx,by]=lines[k][j+1],d=Math.hypot(ax-bx,ay-by)||1;
       for(const off of [0,6,-6,12,-12,19,-19,28,-28,38,-38,50,-50]){
        let cost=Math.abs(j-20)*.9+Math.abs(off)*1.7+(f===(16)?0:5);
        if(cost>=best)continue;
        const x=mx+off*(by-ay)/d,y=my+off*(ax-bx)/d;
        if(x-tw/2<3||x+tw/2>width-3||y-th/2<2||y+th/2>height-2)continue;
        if(used.some(([p,q,w,h])=>Math.abs(x-p)<(w+tw)/2+4&&Math.abs(y-q)<(h+th)/2+4))continue;
        if(pts.some(([p,q],m)=>{
           const ex=Math.max(0,Math.abs(x-p)-tw/2),ey=Math.max(0,Math.abs(y-q)-th/2);
           return ex*ex+ey*ey<(m===pi?47:42)**2||ex<nodeHalf[m]+4&&Math.abs(y-q-50)<th/2+19
        }))continue;
        for(const id of ids)if(id!==k&&lines[id].some(([p,q])=>Math.abs(x-p)<tw/2+5&&Math.abs(y-q)<th/2+4))cost+=120;
        if(cost<best){best=cost;result={x,y,tw,th,f,mx,my,off}}
       }
      }
    }
    if(!result)return '';
    let {x,y,tw,th,f,mx,my,off}=result;
    used.push([x,y,tw,th]);
    return `<g class="relation-tag" transform="translate(${x} ${y})" role="button" tabindex="0" data-act="bond" data-i="${k}" aria-label="查看${person.n}和${v.p[k].n}的关系，${n}">${Math.abs(off)>12?`<path d="M0 0L${mx-x} ${my-y}" stroke="${hues[t]}" stroke-width="1.2" pointer-events="none"/>`:''}<rect x="${-tw/2}" y="${-th/2}" width="${tw}" height="${th}" rx="4" fill="#101b20" stroke="${hues[t]}" stroke-opacity=".66"/><text text-anchor="middle" y="${f*.34}" font-size="${f}" fill="${hues[t]}">${n}</text></g>`
   };
   let annotations='';
   const capacity=id=>Math.hypot(pts[pi][0]-pts[id][0],pts[pi][1]-pts[id][1]);
   for(const {id,t,text} of neighbors.sort((a,b)=>capacity(a.id)-capacity(b.id))){svg+=getLine(pi,id,t,text,true);annotations+=placeLabel(id,text,t)}
   const renderNode=(o,k)=>{
     let [x,y]=pts[k],active=k===pi,rel=ids.includes(k);
     let lw=Math.min(142,Math.max(58,(18)*o.n.length+16)),fs=18,fit=o.n.length*fs>lw-12?`textLength="${lw-12}" lengthAdjust="spacingAndGlyphs"`:'';
     return `<g class="actor ${active?'active':''}" role="button" data-act="pick" data-i="${k}" tabindex="0" aria-label="${o.n}，${o.title}" aria-pressed="${active}" transform="translate(${x},${y})" opacity="${active||rel?1:deg[k]?.83:.45}">
     ${active?'<circle r="72" fill="url(#aura)"/><circle r="43" stroke="#d8b476" stroke-dasharray="1 4" stroke-width="2" fill="none"/>':''}
     <circle class="actor-border" r="37.5" fill="#0b1116" stroke="${active?'#ffe7a2':rel?'#ddbd86':'#827760'}" stroke-width="${active?3:1.55}"/>
     <image x="-34" y="-34" width="68" height="68" href="${url('p'+i+'_'+k)}" clip-path="url(#head)"/>
     <rect x="${-lw/2}" y="34" width="${lw}" height="${30}" rx="4" stroke="${active?'#e9cd90':rel?'#9b8059':'#465050'}" stroke-width="1" fill="${active?'#f0cf91':'#101b21'}"/>
     <text x="0" y="${55}" text-anchor="middle" font-size="${fs}" ${fit} font-weight="${active?700:500}" fill="${active?'#22190f':'#fff2d8'}">${o.n}</text>
     </g>`
   };
   svg+=annotations+v.p.slice(0,16).map(renderNode).join('')+'</svg>';
   panel.innerHTML=svg;
   panel.scrollLeft=sx;panel.scrollTop=sy;
   if(!keep&&(graphZoom>1||panel.scrollWidth>panel.clientWidth)){
    const [x,y]=pts[pi];panel.scrollTop=panel.scrollHeight*y/height-panel.clientHeight/2;
    panel.scrollLeft=panel.scrollWidth*x/width-panel.clientWidth/2
   }
   enablePan(panel);
 }

 const stories=person.eps.map(j=>`<a href="${toRead(i,j)}${person.eps.length>1?'/via-'+pi:''}">${I('book')}<small>${num(v.chapters[j].pos+1)}</small>${v.chapters[j].title}${I('right')}</a>`).join('');
 $('#identity').innerHTML=`<div class="bio-title"><button class="portrait-launch" data-act="face" data-i="${faceIndex(i,pi)}" title="放大${person.n}的肖像" aria-label="放大${person.n}的肖像">${port(i,pi)}</button><div><p>${person.title}</p><h3>${person.n}</h3><em>${person.alias}</em></div></div>
 <div class="bio-prose">${person.desc}<button class="subtle see-profile" data-act="${graphMode===1?'trace':'map-type'}" data-i="1">${graphMode===1?'从此人查关系':'展开个人关系图'}${I('right')}</button></div>
 <h4>${graphFilter?edges[graphFilter]:'直接关系'}<span>${allNear.length}</span></h4>
 <div class="connections">${allNear.map(({id,t,text})=>`<div class="connection" style="--hue:${hues[t]}"><button data-act="neighbor" data-i="${id}" title="切换到${v.p[id].n}">${port(i,id)}<b>${v.p[id].n}</b></button><button data-act="bond" data-i="${id}" aria-label="查看${person.n}与${v.p[id].n}的关系，${text}" title="阅读这段关系"><span>${text}</span>${I('right')}</button></div>`).join('')||'<p>该角色没有这一类关系。<button class="text-btn" data-act="edge" data-type="">显示全部</button></p>'}</div>
 <h4>相关故事<span>${person.eps.length}</span>${person.eps.length>1?`<a class="follow" href="${toRead(i,person.eps[0])}/via-${pi}">沿此人读${I('right')}</a>`:''}</h4>
 <div class="bio-stories">${stories}</div>`;
}
function bond(k){
 const v=V[vi],rel=v.l.find(([a,b])=>a===pi&&b===k||a===k&&b===pi);
 if(!rel)return;
 const [a,b,t,n,story]=rel;
 const scope=v.order.map(j=>{const s=v.chapters[j];return {s,j,d:Number(s.pp.includes(a))+Number(s.pp.includes(b))}}).filter(w=>w.d).sort((m,n)=>n.d-m.d);
 const references=scope.filter(w=>w.d===scope[0].d).slice(0,2);
 const head=q=>`<button data-act="focus-bond" data-i="${q}" title="在图谱中查看${v.p[q].n}">${port(vi,q)}<strong>${v.p[q].n}</strong></button>`;
 modal('bond-dlg',`${xBtn()}<div class="bond-meta">${volName(vi)}　·　${edges[t]}</div>
 <div class="linked" style="--hue:${hues[t]}">${head(a)}<div><h2 id="dialogTitle">${n}</h2>${rule}</div>${head(b)}</div>
 <p class="tie-story">${story}</p>
 <div class="bond-foot"><span>人物相关篇章</span><a class="subtle" href="#sources/${vi}">${I('archive')}本卷典籍</a></div>
 <div class="bond-chapters">${references.map(({s,j})=>`<a href="${toRead(vi,j)}">${plate(vi,j)}<span>${s.title}</span>${I('right')}</a>`).join('')}</div>
 <p class="bond-hint">点选上方头像，可在图谱中查看该人物</p>`)
}

function recordGraph(){
 const h=graphMode===0?'#graph/'+vi+'/core/'+pi:graphMode===2?'#graph/'+vi+'/list/'+pi:toMap(vi,pi);
 changePath(h);D.title=V[vi].p[pi].n+' · '+volName(vi)+'人物图谱｜万神纪';
 $('#primary a[aria-current]')?.setAttribute('href',h)
}
function mapType(which){
 graphMode=which;orbitPage=0;graphZoom=1;graphFilter='';
 if(which===0&&pi>15)pi=V[vi].chief;
 if(which===2){rosterPage=Math.floor(pi/14);graphText='';$('#roster-find').value=''}
 drawGraph();recordGraph();
 if($('.graph-heading').getBoundingClientRect().bottom<80)locate('.graph-heading')
}
function pick(k,fromButton,keyboard=false){
 const prev=graphMode;
 if(!V[vi].p[k])return;
 if(graphMode===2||k>=16||fromButton||pi===k)graphMode=1;
 pi=k;orbitPage=0;
 if(graphMode!==prev||graphMode===1){graphZoom=1;graphFilter=''}
 drawGraph(graphMode===0);recordGraph();
 if(keyboard)$('.actor[data-i="'+pi+'"]')?.focus({preventScroll:true});
 if(graphMode!==prev||fromButton&&$('#map-holder').getBoundingClientRect().top<10)locate('.graph-heading');
}
function enablePan(node){
 let down;
 node.onpointerdown=e=>{
  if(e.button!==0||e.target.closest('[data-act]'))return;
  if(node.scrollWidth<=node.clientWidth&&node.scrollHeight<=node.clientHeight)return;
  down={x:e.clientX,y:e.clientY,sy:node.scrollTop,sx:node.scrollLeft};
  node.setPointerCapture(e.pointerId);node.classList.add('moving')
 };
 node.onpointermove=e=>{if(!down)return;node.scrollLeft=down.sx+down.x-e.clientX;node.scrollTop=down.sy+down.y-e.clientY};
 node.onpointerup=node.onpointercancel=()=>{down=null;node.classList.remove('moving')}
}

function drawOrbit(i,k,batch){
 const v=V[i],w=900,h=600,cx=w/2,cy=h/2,len=batch.length;
 const pts={
  1:[[308,0]],2:[[-312,0],[312,0]],3:[[-315,-175],[-315,160],[315,0]],4:[[-315,-190],[315,-190],[-315,179],[315,179]],5:[[-315,-205],[315,-170],[-315,-6],[315,155],[-315,188]],6:[[-315,-204],[315,-204],[-315,-8],[315,-8],[-315,190],[315,190]]
 }[len];
 let body='',text='',faces='';
 const line=(id,x,y,color,act)=>{
  const who=v.p[id],r=act?(64):(49),fs=20,tw=Math.min(227,Math.max(80,who.n.length*fs+22)),th=fs+15;
  const fit=who.n.length*fs>tw-12?`textLength="${tw-12}" lengthAdjust="spacingAndGlyphs"`:'';
  return `<g class="actor ${act?'active':''}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-pressed="${act}" data-act="${act?'bio':'pick'}" data-i="${id}" aria-label="${who.n}，${who.title}">
  ${act?`<circle r="140" fill="url(#rays)"/><circle r="${r+13}" stroke="#d6ad6e" fill="none" stroke-dasharray="1 6" stroke-width="2.4"/>`:''}
  <circle class="actor-border" r="${r+4}" stroke="${color}" fill="#131a21" stroke-width="2.5"/>
  <image href="${url('p'+i+'_'+id)}" x="-${r}" y="-${r}" width="${2*r}" height="${2*r}" clip-path="url(#${act?'hub':'face'})"/>
  <rect x="${-tw/2}" y="${r-6}" width="${tw}" height="${th}" rx="4" stroke="${color}" fill="${act?'#f0cf91':'#121c24'}"/>
  <text text-anchor="middle" y="${r+th/2-6+fs*.35}" fill="${act?'#21180f':'#f8f2de'}" font-size="${fs}" ${fit}>${who.n}</text></g>`
 };
 batch.forEach(({id,t,text:n},u)=>{
   const [x,y]=pts[u],color=hues[t],fs=18,tw=Math.min(174,Math.max(72,n.length*fs+23)),th=fs+17;
   const ratio=.506;
   const fit=n.length*fs>tw-12?`textLength="${tw-12}" lengthAdjust="spacingAndGlyphs"`:'';
   const nx=x*ratio,ny=y*.535;
   body+=`<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="${color}" stroke-width="2.25" stroke-opacity=".8" stroke-dasharray="${t==='敌'?'8 5':t==='盟'?'2 5':'none'}"/>`;
   text+=`<g class="relation-tag" tabindex="0" role="button" data-act="bond" data-i="${id}" aria-label="${v.p[k].n}和${v.p[id].n}，${n}" transform="translate(${nx} ${ny})"><rect x="${-tw/2}" y="${-th/2}" rx="5" width="${tw}" height="${th}" fill="#101a21" stroke="${color}" stroke-opacity=".85"/><text text-anchor="middle" y="${fs*.34}" font-size="${fs}" ${fit} fill="${color}">${n}</text></g>`;
   faces+=line(id,x,y,color,false)
 });
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="width:${graphZoom*100}%" class="network" aria-label="${v.p[k].n}的直接关系">
 <defs><clipPath id="face"><circle r="${49}"/></clipPath><clipPath id="hub"><circle r="${64}"/></clipPath>
 <radialGradient id="rays"><stop offset="0" stop-color="#f9c965" stop-opacity=".36"/><stop offset="1" stop-color="#f9c965" stop-opacity="0"/></radialGradient></defs>
 <g transform="translate(${cx} ${cy})">${body+faces+line(k,0,0,'#f4d295',true)+text}</g></svg>`
}

function tracePath(v,start,end){
 const trail=new Map([[start,[]]]),q=[start];
 for(const a of q){
  if(a===end)return trail.get(a);
  for(const link of v.l){
   if(link[0]!==a&&link[1]!==a)continue;
   const b=link[0]===a?link[1]:link[0];
   if(trail.has(b))continue;
   trail.set(b,trail.get(a).concat([{a,b,link}]));q.push(b)
  }
 }
 return null
}
function trace(start=pi,end){
 const v=V[vi];
 if(end===undefined){
   const target=v.index===0&&start===0?10:v.l.find(([a,b])=>a===start||b===start);
   end=typeof target==='number'?target:target[0]===start?target[1]:target[0]
 }
 const opt=v.p.map(p=>p.n+' · '+p.title);
 modal('info-dlg route-dialog',`${xBtn()}<div class="kicker">${volName(vi)}</div><h2 id="dialogTitle">查两人关系</h2>
 <div class="who-pair">${selectHTML('from-person','起点',opt,start,'')}<button class="icon-button" data-act="swap" title="交换两人" aria-label="交换两人">⇄</button>${selectHTML('to-person','终点',opt,end,'')}</div>
 <div id="route-result" aria-live="polite"></div>`);
 $('#from-person').onchange=$('#to-person').onchange=renderPath;renderPath()
}
function renderPath(){
 const v=V[vi],a=Number($('#from-person').value),b=Number($('#to-person').value);
 const result=$('#route-result'),path=tracePath(v,a,b);
 if(!path){result.innerHTML=empty('两人之间暂无连线','本卷收录了不同地区或时代的故事，人物未必互有往来。');return}
 if(a===b){result.innerHTML=empty('选中了同一个人','请在上面选择另一个人物。');return}
 const who=k=>`<a href="${toMap(vi,k)}">${port(vi,k)}<div><b>${v.p[k].n}</b><small>${v.p[k].title}</small></div>${I('right')}</a>`;
 result.innerHTML=`<p>${path.length===1?'两人有直接关系。':'从现有图谱中找到一条较短的路线，途经 '+(path.length-1)+' 人。'}每一段都可单独查看，点头像可展开个人关系图。</p>
 <div class="kin-route">${who(a)}${path.map(({a,b,link:[,,kind,n,text]})=>`<a class="kin-edge" style="--hue:${hues[kind]}" href="${toMap(vi,a)}/${b}"><span>${n} ${I('right')}</span><p>${text}</p></a>${who(b)}`).join('')}</div>`
}

const treasures=[
 [2,'阿尔塔穆拉冥界陶瓶','约公元前 350 年','那不勒斯国家考古博物馆 · 81666',
 '在意大利南部出土的这只希腊式调酒器高约一米六。找找画面中央的宫殿。珀耳塞福涅与哈得斯并坐宴饮，离开母亲的少女，在这里已经是接待来客的冥后。',
 'https://www.getty.edu/news/ancient-vase-presents-a-whos-who-of-the-underworld/',
 'M24 12h32v4H24z M28 16v9c0 5-9 6-9 17s9 17 16 20v4h-6v3h22v-3h-6v-4c7-3 16-9 16-20s-9-12-9-17v-9 M26 28C14 43 7 9 19 11c8 1 5 11 1 9-2-1-2-4 0-4 M54 28c12 15 19-19 7-17-8 1-5 11-1 9 2-1 2-4 0-4 M23 33q17 4 34 0 M23 52q17 5 34 0 M27 40h4v5h-5 M37 48v-8h6v8 M49 40h5v5h-5 M31 57h18 M29 24h22'],
 [3,'《诗体埃达》王室抄本','约 1270 年','冰岛阿尔尼·马格努松研究所 · GKS 2365 4to',
 '这册羊皮手稿现存四十五叶，整整一帖八叶已经散失。幸好卷首的《女先知的预言》留了下来。读过斯诺里笔下的诸神黄昏，可以在这首诗里再听一遍预言者的声音。',
 'https://arnastofnun.is/is/flettibok-konungsbok-eddukvaeda',
 'M12 17Q27 12 40 20Q53 12 68 17v45q-15-4-28 4-13-8-28-4Z M40 20v46 M16 21q10-2 19 2v33q-9-4-19-1z M22 45V27l8 9-8 1 M22 37l9 11 M46 25l16-4 M46 31l16-4 M46 37l16-4 M46 43l16-4 M46 49l16-4 M46 55l9-2'],
 [3,'胡内弗《亡灵书》审判图','约公元前 1275 年','大英博物馆 · 1852,0525.1.3',
 '从左往右找一找阿努比斯。豺首神先牵着胡内弗的手，稍远处又俯身照看天平。同一位神在一张纸草上出现两次，领路与称心就有了先后。',
 'https://artsandculture.google.com/asset/page-from-the-book-of-the-dead-of-hunefer/-gFGdB-pjqRpeg?hl=en',
 'M40 17v45 M29 66h22l-4-4H33z M14 25h52 M40 17a5 5 0 1 0 0-10 5 5 0 1 0 0 10 M18 25 8 49q10 11 20 0zm44 0L52 49q10 11 20 0Z M9 49h18 M53 49h18 M34 25l6 8 6-8 M15 41c-3-5 1-7 3-3 3-4 6 0 3 4l-3 3z M60 46q-2-6 4-9t-4 9z'],
 [38,'《吉尔伽美什史诗》第十一泥版','公元前 7 世纪','大英博物馆 · K.3375',
 '这块出自尼尼微的泥版长约十五厘米。吉尔伽美什向幸存者追问长生的秘密，回答却从一场洪水说起。把眼光从泥版边缘移向一排排楔形笔画，那里曾装下一艘船和船上的众生。',
 'https://artsandculture.google.com/asset/the-flood-tablet-relating-part-of-the-epic-of-gilgamesh/wQGL1dmyVmXRYA',
 'M16 17Q17 10 28 10l28 2q10 1 10 9l-2 13-6 5 6 6-2 17q-3 6-10 6L28 69l-2-5-9-2q-5-5-1-45z M40 14v50 M22 20l3 10 2-10z M29 24l7 3-7-1z M46 21l11 3-11 1z M51 19l2 12 M21 36l12 2-12 2z M27 34l2 12 M47 35l3 10 2-10z M55 33v10 M23 51l3 9 1-9z M30 54l6 2-6 1z M45 52l12 3-12 1z M50 50l2 12'],
 [0,'曼迪《搅乳海图》','约 1780 至 1790 年','大都会艺术博物馆 · 1977.443.2',
 '顺着蛇身寻找山的底座。蛇能牵，山能转，可海底托得住整座山吗？画中那只容易被忽略的龟是毗湿奴的化身。只要把它拿走，众神的工程就会沉入海中。',
 'https://www.metmuseum.org/art/collection/search/37989',
 'M10 58q8-6 15 0t15 0t15 0t15 0 M10 65q8-5 15 0t15 0t15 0t15 0 M26 54q14-13 28 0z M29 46l4-20 4-3 3-13 4 11 4 2 3 23 M14 28Q10 26 9 30c-1 4 4 5 10 5h30c6 0 7-6 1-6H30c-8 0-9 11 1 11h26q11 1 14 6 M40 12V6 M21 17h7m-4-4v8 M55 14h7m-3-3v6'],
 [0,'阿斯塔那墓出土伏羲女娲绢画','唐代 · 618 至 907 年','新疆维吾尔自治区博物馆 · 阿斯塔那 19 号墓',
 '1964 年，考古人员在吐鲁番发现这幅长逾两米的绢画。女娲手里握着规，伏羲手中拿着矩。二人头上是日，尾下是月。读过补天，再看女娲的这双手，仿佛还能见她丈量天地。',
 'https://www.chnmuseum.cn/portals/0/web/zt/202306jrhj/',
 'M40 21a6 6 0 1 0 0-12 6 6 0 1 0 0 12 M19 45l16-16-4-4-16 16 17 17 4-4-13-13 M42 54l12-24 10 24 M54 31a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M45 41q9 5 18 0 M37 60c2 6 7 7 12 4-4 10-17 6-12-4Z M20 15v6m-3-3h6 M58 11v6m-3-3h6 M14 58v5m-3-2h6 M62 60v4m-2-2h4'],
 [1,'天照走出岩户','19 世纪后期','阿姆斯特丹梵高博物馆 · n0527V1962',
 '这幅东京彩色木版画高一米多，宽却不足二十四厘米。试着在这样一条窄长的纸面上安排洞口、天光与众神。故事里的一瞬，在版画上可以让目光从上到下走很久。',
 'https://www.vangoghmuseum.nl/en/japanese-prints/collection/n0527V1962',
 'M12 62h56 M11 62l3-13 10-7 4-17 9-9 19 2 1 10 9 14 3 20 M22 62l4-10 9-4 1-10 12-6 8 7 4 23 M45 44a6 6 0 1 0 .1 0 M44 58v8 M36 52l-6 3 M53 53l9 4 M29 24L19 14 M36 13l-2-5 M53 12l6-5 M61 27l8-3 M21 35l-10-2'],
 [3,'《列王纪》中的父子决斗','约 1610 年','大都会艺术博物馆 · 1985.404.1',
 '这页用金、墨和颜料画成的手稿，被归入印度德干地区的比贾布尔。波斯语史诗从伊朗传到南亚，画家留下了父亲终于认出儿子的那一幕。臂环比名字早到，认出它的人却晚了一步。',
 'https://www.metmuseum.org/art/collection/search/453265',
 'M16 31a24 14 0 1 0 48 0 24 14 0 1 0-48 0 M16 31l3 18q3 12 21 12t21-12l3-18 M22 36q6-11 18-11t18 11 M18 44q3 6 12 7 M62 44q-3 6-12 7 M31 52l9-10 9 10-9 11Z M37 52l3-4 3 4-3 4z M40 8v6 M37 11h6'],
 [3,'《伦斯特之书》','12 世纪','都柏林圣三一学院图书馆 · MS 1339',
 '这部爱尔兰语手稿收录了民族起源的叙事，也保存了《夺牛长征》的一个重要版本。库丘林和费迪亚德在渡口熬过的几个夜晚，和一整个民族从何而来的故事，靠同一本书传了下来。',
 'https://www.tcd.ie/library/exhibitions/directors-choice/book-of-leinster/',
 'M19 10h43v53H19q-4 0-4 4V14q0-4 4-4 M62 68H18c-4 0-4-5 0-5 M22 10v53 M28 16h28v41H28z M35 36c-13-9 5-20 10-10l5 9c9 16-8 20-12 12L33 37c-9-16 8-20 12-12l7 10 M48 36c13 9-5 20-10 10l-5-9 M32 20h3 M49 53h3'],
 [19,'《波波尔·乌》双语抄本','约 1700 至 1715 年','芝加哥纽伯里图书馆 · 美国国会图书馆数字影像',
 '请留意手稿页面中间的空白。希梅内斯用拉丁字母抄录基切语，在旁边写下西班牙语译文。我们今天读到玉米做人的故事，也读到了它怎样跨过两种语言，穿过殖民时代。',
 'https://www.loc.gov/item/2021668226/',
 'M17 11h46v58H17z M40 17v46 M24 22l9-1 M24 28h10 M23 34l11-1 M24 40h10 M24 46l9 1 M24 53h10 M23 59h8 M46 22l10-1 M46 28h10 M46 34l10-1 M46 40h10 M46 46l8 1 M46 53h10 M46 59h6']
];
function museumCard(i){
 const [j,title,date,credit,body,href,shape]=treasures[i];
 return `<section class="treasure" id="object"><div class="stamp" aria-hidden="true"><svg viewBox="0 0 80 80" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55" fill="none"><path d="${shape}"/></svg></div>
 <div class="museum-id"><span>藏品细读　·　${date}</span><h3>${title}</h3><p>${credit}</p></div>
 <div class="museum-note"><p>${body}</p><div><a class="subtle" href="${esc(href)}" target="_blank" rel="noopener noreferrer">查看藏品资料 <svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
 <a class="subtle" href="${toRead(i,j)}">${I('book')}${V[i].chapters[j].title}</a></div></div></section>`
}

let faces=false,currentFaces=false,refPage=0;
const portraitSet=V.flatMap((v,i)=>v.p.map((p,k)=>({i,j:k,key:'p'+i+'_'+k,title:p.n})));
const faceIndex=(i,k)=>portraitSet.findIndex(a=>a.i===i&&a.j===k);
const artNow=()=>currentFaces?portraitSet[currentArt]:gallery[currentArt];
function galleryPage(){
 main.innerHTML=`<div class="wrap subpage gallery-page">
 ${panelTitle('插画长廊','Gallery of Myths','十幅卷首画，'+allStories.length+' 幅故事画，'+actorCount+' 幅人物像。点开一幅画，可以从这儿读起。')+regionRow(vi,'gallery')}
 <div class="picture-kinds tabs"><button data-act="pictures" data-i="0" aria-pressed="${!faces}">${I('image')}故事画</button><button data-act="pictures" data-i="1" aria-pressed="${faces}">${I('mesh')}人物像</button></div>
 <div id="picture-list"></div></div>`;
 showGallery()
}
function showGallery(){
 const all=vi===-1,step=faces?24:16;
 $('#picture-list').innerHTML=V.filter(v=>all||v.index===vi).map(v=>{
  const i=v.index,views=faces?v.p.map((_,k)=>k):v.order,len=views.length;
  if(!all)artPage=Math.max(0,Math.min(Math.ceil(len/step)-1,artPage));
  const ids=all?Array.from({length:faces?6:4},(_,k)=>views[Math.floor(k*len/(faces?6:4))]):views.slice(artPage*step,(artPage+1)*step);
  const dest=all?'#gallery/'+i+(faces?'/faces':''):faces?'#graph/'+i+'/list':'#volume/'+i;
  if(!faces&&(all||!artPage))ids.unshift(-1);
  return `<section class="art-group" id="gallery-volume-${i}"><div class="shelf-top"><h2><a href="#volume/${i}">${volName(i)}</a></h2><div class="hairline"></div><a class="subtle" href="${dest}">${all?'全部 '+(faces?len:len+1)+' 幅'+I('right'):faces?I('mesh')+'人物图谱':I('book')+'阅读本卷'}</a></div>
  <div class="gallery-set ${faces?'portraits-set':ids[0]!==-1?'no-cover':''}">${ids.map(j=>faces?`<figure><button class="art-open" data-act="face" data-i="${faceIndex(i,j)}" aria-label="放大肖像 · ${v.p[j].n}">${port(i,j)}<i>${I('closeup')}</i></button><figcaption>${v.p[j].n}</figcaption></figure>`:`<figure>${artBtn(i,j)}<figcaption>${j===-1?'卷首 · '+v.cover:`<a href="${toRead(i,j)}"><small>${num(v.chapters[j].pos+1)}</small> ${v.chapters[j].title}</a>`}</figcaption></figure>`).join('')}</div>
  ${all?'':paginate(artPage,Math.ceil(len/step),'art-pager')}</section>`
 }).join('')
}
function showSources(){
 const v=V[vi];
 main.innerHTML=`<div class="wrap subpage source-page">
 ${panelTitle('典籍溯源','Texts & Traditions','点书名查阅外部资料，需联网。点书名下的相关篇目，回到对应故事。')+regionRow(vi,'sources',false)}
 <div class="source-layout">
  <div class="source-cover">${artBtn(vi,-1)}<h2>${volName(vi)}</h2><p>${v.history}</p><a class="subtle" href="#volume/${vi}">${I('book')}阅读本卷</a></div>
  <div class="source-list">
   ${museumCard(vi)}
   <div id="ref-tools">${findField('ref-find','书名、篇目或说明',sourceQuery)}${selectHTML('ref-arc','按部查找',v.arc.map(a=>a.title),sourcePart,'全部书目')}</div>
   <div id="references"></div>
   <details class="materials"><summary>${I('image')}本卷插画说明与绘制提示词 ${I('down')}</summary>
     <p>本站用内置 imagegen 工具按卷绘制全景、叙事组画和人物像。服饰、容貌与建筑均为艺术想象。下列为实际使用的英文提示词，组画按方格分成独立画幅。</p>
     ${promptBook[vi].map(([label,prompt])=>`<details><summary>${esc(label)} ${I('down')}</summary><p lang="en">${esc(prompt)}</p></details>`).join('')}
   </details>
  </div>
 </div></div>`;
 $('#ref-find').oninput=e=>{sourceQuery=e.target.value;refPage=0;listSources()};
 $('#ref-arc').onchange=e=>{sourcePart=Number(e.target.value);refPage=0;listSources()};
 listSources()
}
const refStep=16;
function listSources(){
 const v=V[vi],q=compact(sourceQuery),ids=sourcePart===-1?v.s.map((_,k)=>k):[...new Set(v.arc[sourcePart].ids.flatMap(j=>v.chapters[j].ss))];
 const src=ids.filter(k=>!q||compact([v.s[k].title,v.s[k].era,v.s[k].desc,...v.chapters.filter(c=>c.ss.includes(k)).map(c=>c.title)].join('|')).includes(q));
 const n=Math.ceil(src.length/refStep);refPage=Math.max(0,Math.min(n-1,refPage));
 $('#references').innerHTML=src.length?`<div class="ref-num">共 ${src.length} 条参读资料</div>${sourceCards(vi,src.slice(refPage*refStep,(refPage+1)*refStep))}${paginate(refPage,n,'ref-pager')}`:empty('没有匹配的资料','请换个篇名或关键词。')
}
let lastFocus=null;
function modal(cls,html){
 if(!dialog.open)lastFocus=D.activeElement;
 dialog.className=cls;dialog.innerHTML=html;
 D.body.classList.add('modal-on');
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function closeModal(){
 if(dialog.open)dialog.close();
 D.body.classList.remove('modal-on');dialog.innerHTML='';
 if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null
}
const xBtn=()=>btn('close','close','关闭','','dismiss');
function showAbout(){
 modal('info-dlg',`${xBtn()}<div class="about-logo">${$('.brand svg').outerHTML}</div>
 <h2 id="dialogTitle">关于万神纪</h2>
 <p>全书十卷，共 ${allStories.length} 篇中文故事。你可以从第一篇顺着读，也能打开一卷目录，挑一个想认识的人，沿着他的亲人、同伴与对手读下去。</p>
 <h3>故事从哪里来</h3><p>正文为文学重述，场景、对白与心理描写含有想象。每篇末尾有版本旁注和出处。同一人物有时会在不同地方留下矛盾的结局。目录的先后是为了方便阅读。书写年代帮助我们了解文本如何流传，不能据此断定神话事件发生的年代。</p>
 <h3>书里的「　」</h3><p>直角引号标出少量选句，包含古汉语原文、古典诗句的中文译写和叙述者的文字。具体版本和出处请看故事下的旁注。</p>
 <h3>怎样跨篇读</h3><p>“故事脉络”里有 ${nPaths} 条选读路线。可以顺着一段婚姻、一次约定或者一件传家宝，跳过中间的篇章。读故事时，键盘左右方向键可以翻篇，按斜线键可以检索。选“按目录读”即可回到全卷原来的顺序。</p>
 <h3>读到陌生人名时</h3><p>点正文里带虚线的人名，可以看肖像、称号和他与本篇其他人物的关系。小传可能提前讲到人物的结局，点开后才会显示。想连续读完一个人的故事，可选“沿此人读”。篇首的“人名注”开关可以隐藏虚线。</p>
 <h3>如何读图</h3><p>十卷共收 ${actorCount} 位人物、${relCount} 组关系。每卷先看 16 人的核心群像，切到“全部人物”可查全卷名录。点头像看小传，点连线上的文字读两人的关系。每条线突出一项关键联系，也会提到正文之外的相关传统。个人关系图会随所选人物改变。连线多时可换页。两人关系查询会沿已收录的关系寻找路径。不同传统的角色未必彼此相连。</p>
 <h3>画面与阅读</h3><p>全书插画和肖像由 AI 创作，绘制提示词收在每卷“典籍溯源”末尾。“藏品细读”旁的小图标用于标记主题，点开藏品资料可看实物或手稿。收藏、阅读足迹和字号偏好仅保存在本地浏览器。</p>
 <div class="dialog-actions"><a href="#sources" class="outline">${I('archive')}查看典籍</a><button class="gilt" data-act="close">返回阅读</button></div>`)
}
function lightbox(n,face=false){
 currentFaces=face;currentArt=n;const col=face?portraitSet:gallery;
 let onlyVol=(['volume','gallery','read','sources','graph','paths'].includes(page)&&vi>=0);
 artSet=col.map((x,k)=>k).filter(k=>!onlyVol||col[k].i===vi);
 if(page==='home')artSet=gallery.map((_,k)=>k).filter(k=>gallery[k].j===-1);
 if(!artSet.includes(n))artSet=[n];
 modal('viewer',`<div class="view-head"><div><span id="art-vol"></span><h2 id="dialogTitle"></h2></div><div class="view-tools">
 ${btn('art-minus','minus','缩小插画')}<button class="zoom-value" data-act="art-fit" aria-label="还原画面">100%</button>${btn('art-plus','plus','放大插画')}${xBtn()}</div></div>
 <div class="painting"><div id="canvas"></div>${btn('art-prev','left','上一幅插画')}${btn('art-next','right','下一幅插画')}</div>
 <div class="view-foot"><div id="art-note"></div><a class="outline" id="art-jump"></a></div>`);
 renderArt()
}
function renderArt(){
 const a=artNow(),v=V[a.i],panel=$('#canvas');
 $('#dialogTitle').textContent=a.title;
 $('#art-vol').textContent=volName(a.i)+'　·　'+(artSet.indexOf(currentArt)+1)+' / '+artSet.length;
 const jump=$('#art-jump');
 jump.href=currentFaces?toMap(a.i,a.j):a.j===-1?'#volume/'+a.i:currentTrail()>=0&&a.i===vi&&v.trails[currentTrail()].ids.includes(a.j)?along(a.i,currentTrail(),a.j):toRead(a.i,a.j);
 jump.innerHTML=currentFaces?I('mesh')+'查看关系':I('book')+(a.j===-1?'阅读本卷':'阅读故事');
 $('#art-note').textContent=currentFaces?v.p[a.j].title+' · '+v.p[a.j].desc:a.j===-1?v.lead:v.chapters[a.j].prose.split('\n')[0];
 panel.innerHTML=`<img alt="${esc(a.title)}" src="${url(a.key)}" draggable="false">`;
 artZoom=1;zoomArt(1);enablePan(panel);$('img',panel).onload=e=>{if(e.target.isConnected)zoomArt(artZoom)};
}
function zoomArt(scale){
 let el=$('#canvas'),im=$('img',el);
 if(!im)return;
 let cx=(el.scrollLeft+el.clientWidth/2)/el.scrollWidth,cy=(el.scrollTop+el.clientHeight/2)/el.scrollHeight;
 artZoom=Math.max(1,Math.min(scale,3));
 $('.viewer .zoom-value').textContent=Math.round(100*artZoom)+'%';
 $('[data-act=art-plus]').disabled=artZoom>=3;$('[data-act=art-minus]').disabled=artZoom<=1;
 const a=artNow();let ratio=im.naturalWidth?im.naturalWidth/im.naturalHeight:a.j==-1?2.41:1;
 let w=Math.min(el.clientHeight*ratio,el.clientWidth)*artZoom;
 im.style.width=Math.floor(w)+'px';im.style.height=Math.floor(w/ratio)+'px';
 el.style.cursor=artZoom>1?'grab':'zoom-in';
 el.scrollLeft=el.scrollWidth*cx-el.clientWidth/2;el.scrollTop=el.scrollHeight*cy-el.clientHeight/2;
}
function stepArt(dir){currentArt=artSet[(artSet.indexOf(currentArt)+dir+artSet.length)%artSet.length];renderArt()}
const compact=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[\s·’'ʼ\-《》]/g,'').replaceAll('ð','d').replaceAll('þ','th');
const nameVariants={
 '阿佛洛狄忒':'阿芙罗狄蒂 阿芙洛狄忒 阿佛洛狄特 阿芙洛狄特 维纳斯 爱神','阿耳忒弥斯':'阿尔忒弥斯 阿提密斯 狄安娜','赫拉克勒斯':'海格力斯 赫拉克里斯 赫拉克利斯 赫拉克勒斯的十二项功绩 大力神','俄狄浦斯':'俄底浦斯 俄狄普斯 俄狄浦斯王','奥德修斯':'奥德赛 奥狄修斯 奥德修士 尤利西斯','墨涅拉俄斯':'墨涅劳斯','西西弗斯':'西西弗 薛西弗斯','俄耳甫斯':'俄耳浦斯 奥菲欧 俄耳非','普绪克':'普赛克 普西克','厄洛斯':'爱罗斯 丘比特 小爱神','珀耳修斯':'帕尔修斯 珀尔修斯 英仙座','狄俄尼索斯':'狄奥尼索斯 迪奥尼索斯 酒神','赫淮斯托斯':'赫菲斯托斯 火神 工匠神','伊阿宋':'杰森 伊阿孙','阿瑞斯':'阿瑞斯 战神','赫斯提亚':'赫斯蒂亚 炉灶女神','忒修斯':'特修斯 忒修士','美杜莎':'墨杜萨 梅杜莎','卡俄斯':'混沌 卡奥斯','伊卡洛斯':'伊卡罗斯','忒提斯':'忒狄斯','阿里阿德涅':'阿里阿德妮 阿里阿德娜','珀涅罗珀':'佩涅洛佩 佩内洛普 佩涅洛普',
 '雅典娜':'帕拉斯 智慧女神','赫拉':'天后 朱诺','宙斯':'众神之王 朱庇特','黄帝':'轩辕 轩辕氏','杨戬':'二郎神','唐僧':'玄奘 唐三藏','许宣':'许仙','白娘子':'白素贞 白蛇','孙悟空':'齐天大圣 美猴王 孙行者',
 '克洛诺斯':'克罗诺斯 克洛诺 Cronus','盖娅':'盖亚 该亚','赫尔墨斯':'赫耳墨斯 赫尔梅斯','得墨忒耳':'德墨忒尔 得墨忒尔 德墨忒耳','珀耳塞福涅':'珀尔塞福涅 珀耳塞福妮 泊瑟芬','哈得斯':'哈迪斯 哈德斯 冥王','阿喀琉斯':'阿基里斯 阿喀琉士 阿基琉斯 阿基利斯 阿基里士','赫克托耳':'赫克托尔 赫克托','普里阿摩斯':'普里阿莫斯','波塞冬':'波赛冬 波塞顿',
 '奥丁':'Odin','索尔':'托尔 雷神 Thor','弗丽嘉':'弗丽格 弗里嘉','芬里尔':'芬利尔 芬里厄','巴德尔':'巴尔德尔 Balder Baldur','霍德尔':'霍德 Hoder','赫尔':'海拉 Hela','耶梦加得':'尘世巨蟒 耶梦加德 世界之蛇','苏尔特':'苏尔特尔 史尔特尔 Surt','海姆达尔':'海姆达 Heimdall',
 '拉':'拉神 Re','伊西斯':'伊希斯','奥西里斯':'欧西里斯 奥赛里斯','阿努比斯':'阿奴比斯','赛特':'塞特 Set','荷鲁斯':'何鲁斯','托特':'图特','玛阿特':'玛特','阿佩普':'阿波菲斯 Apophis',
 '马尔杜克':'玛尔杜克','伊南娜':'伊南纳 伊什塔尔','埃阿':'恩基','沙玛什':'乌图 Utu','吉尔伽美什':'吉尔伽美修 吉尔加美什 吉尔迦美什','恩奇都':'恩基杜 恩启都','洪巴巴':'芬巴巴 胡姆巴巴',
 '毗湿奴':'毗瑟奴 毗湿努 Vishnu','湿婆':'Shiva','吉祥天女':'拉克希米 吉祥女神 Lakshmi','悉多':'西塔','黑天':'克里希纳 奎师那 克利须那 Krishna','罗波那':'罗婆那 拉瓦纳','阿周那':'阿尔朱那','哈奴曼':'哈努曼 神猴',
 '女娲':'娲皇 Nuwa','羿':'射日 大羿 神射手','后羿':'有穷氏 有穷后羿','禹':'大禹 夏禹','嫦娥':'姮娥','女魃':'旱魃 魃','西王母':'瑶池金母',
 '伊邪那岐':'伊奘诺尊 伊邪那歧','伊邪那美':'伊奘冉尊','天照大神':'天照 天照大御神','须佐之男':'素戋呜尊 须佐之男命','月读命':'月读 月夜见尊','天宇受卖':'天钿女命','八岐大蛇':'八歧大蛇','迩迩艺命':'琼琼杵尊',
 '霍尔莫兹德':'阿胡拉马兹达 奥尔木兹德 AhuraMazda','阿赫里曼':'安格拉曼纽','西摩格':'西穆尔格 西摩尔格 Simurgh','鲁斯塔姆':'罗斯塔姆 鲁斯坦 Rustam','苏赫拉布':'索赫拉布 Suhrab',
 '鲁格':'卢格 Lug','莫莉甘':'莫里甘 莫瑞甘','库丘林':'库丘兰 库夫林 Cuchulain','梅芙':'梅布 Maeve','费迪亚德':'弗迪亚 Ferdiad','斯卡哈':'斯卡萨',
 '羽蛇':'羽蛇神','血月':'伊什基克 Ixquic','胡纳普':'胡那普','伊什巴兰克':'伊斯巴兰克','卡马佐茨':'死亡蝙蝠'
};
const nameForms=p=>[p.n,...p.alias.split(/ · |、|，|[\/；]/),...(nameVariants[p.n]||'').split(' ')].filter(Boolean).map(compact);
const dictionary=[],bondsByName=new Map(),personIndex=[];
for(let v of V){
 const i=v.index;
 const add=(title,desc,key,to,type,details,terms=[])=>dictionary.push({title,desc,key,to,type,main:compact(title),terms,more:[v.name,v.en,...details].map(compact).join('|')});
 add(volName(i),v.zone+' · '+v.sub,'c'+i+'_0','#volume/'+i,'分卷',[v.zone,v.sub,v.history,v.cover,v.intro,v.preface]);
 v.arc.forEach((a,k)=>add(a.title,volName(i)+' · '+partName(k),'s'+i+'_'+a.ids[0],toPart(i,k),'分部',[a.intro]));
 v.trails.forEach((r,k)=>add(r.title,volName(i)+' · '+r.ids.length+' 篇','s'+i+'_'+r.ids[pathArt[i][k]],toTrail(i,k),'脉络',[r.lead,...r.steps.map(x=>x.text)]));
 v.p.forEach((p,k)=>personIndex.push({i,k,p,terms:nameForms(p)}));
 v.p.forEach((p,k)=>add(p.n,volName(i)+' · '+p.title,'p'+i+'_'+k,toMap(i,k),'人物',[p.title,p.alias,p.desc,nameVariants[p.n]||''],nameForms(p)));
 for(const [a,b,,label] of v.l){
  const rec={title:v.p[a].n+'与'+v.p[b].n,desc:volName(i)+' · '+label,key:'p'+i+'_'+a,to:toMap(i,a)+'/'+b,type:'关系'};
  for(let x of nameForms(v.p[a]))for(let y of nameForms(v.p[b])){
   bondsByName.set(x+y,rec);bondsByName.set(y+x,rec)
  }
 }
 v.order.forEach(k=>{const s=v.chapters[k];add(s.title,v.name+' · '+s.aka,'s'+i+'_'+k,toRead(i,k),'故事',[s.aka,s.prose,s.note,s.tag,...s.pp.flatMap(u=>nameForms(v.p[u]))])});
 v.s.forEach((s,k)=>add(s.title,v.name+' · '+s.era,'s'+i+'_'+v.cv,'#sources/'+i+'/'+k,'典籍',[s.era,s.desc]));
 const [j,t,d,h,desc]=treasures[i];
 add(t,v.name+' · '+d,'s'+i+'_'+j,'#sources/'+i+'/object','藏品',[d,h,desc])
}
function indirect(q){
 const variant=compact(q.replace(/的?关系[？?]?$/,'')).replace(/[、，,\/+&×]/g,'');
 if(variant.length<2)return;
 for(let a of personIndex)for(let first of a.terms){
  if(!first||!variant.startsWith(first))continue;
  const rest=variant.slice(first.length).replace(/^[与及和]/,'');
  if(!rest)continue;
  const b=personIndex.find(b=>b.i===a.i&&a.k!==b.k&&b.terms.includes(rest));if(!b)continue;
  return {title:a.p.n+'与'+b.p.n,desc:volName(a.i)+' · 在图谱中查找联系',key:'p'+a.i+'_'+a.k,to:toMap(a.i,a.k)+'/to-'+b.k,type:'关系'}
 }
}
function search(){
 modal('search-box',`<div class="search-title"><h2 id="dialogTitle">检索万神纪</h2>${xBtn()}</div>
 <label class="search-in">${I('search')}<input id="find" type="search" autocomplete="off" maxlength="70" placeholder="搜索地区、人物、故事或典籍" aria-label="搜索词"></label>
 <div id="matches"></div>`);
 const input=$('#find');input.focus();
 input.oninput=()=>results(input.value);
 input.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'||e.key==='ArrowDown'){let a=$('#matches a');if(a){e.preventDefault();e.key==='Enter'?a.click():a.focus()}}};
 results('')
}
function results(q,limit=36){
 const search=compact(q),root=$('#matches');
 const pairKey=search.replace(/的?关系[？?]?$/,'').replace(/[、，,\/+&×]/g,'');
 const pair=bondsByName.get(pairKey)||bondsByName.get(pairKey.replace(/[与及]/g,''))||bondsByName.get(pairKey.replace('和',''))||(search?indirect(q):null);
 const items=!search?dictionary.filter(e=>['宙斯','奥丁','伊西斯','女娲','吉尔伽美什','哈奴曼'].includes(e.title)):
   dictionary.map(e=>({...e,rank:e.main===search?6:e.terms.includes(search)?5:e.main.startsWith(search)?4:e.main.includes(search)?3:e.more.includes(search)?1:0})).filter(e=>e.rank).sort((a,b)=>b.rank-a.rank);
 if(pair)items.unshift(pair);
 root.innerHTML=`<div class="match-label" role="status">${!search?'可同时输入两个人名查关系，例如「奥丁 芬里尔」':items.length+' 条结果'}</div>`+
 (items.length?items.slice(0,limit).map(item=>`<a href="${item.to}">${img(item.key)}<span><b>${item.title}</b><small>${item.desc}</small></span><em>${item.type}</em>${I('right')}</a>`).join(''):empty('没有找到匹配项','试试“冥界”“预言”或另一种译名。'));
 if(items.length>limit)root.insertAdjacentHTML('beforeend','<button data-act="more-find" class="more-find" data-i="'+(limit+36)+'">再显示 '+Math.min(items.length-limit,36)+' 条</button>');if(limit===36)root.scrollTop=0
}

const routeTitles={paths:'故事脉络',home:'世界神话图鉴',quotes:'神话选句',stories:'故事索引',saved:'我的书架',graph:'人物关系图',gallery:'插画长廊',sources:'典籍溯源'};
const historyPos=new Map();
let historyId=1,activeId=1,urlNow='',scrollTimer=0,previousPage='';
function changePath(hash){
 try{history.replaceState({key:activeId},'',hash);urlNow=hash}catch{}
}
const capture=()=>({y:scrollY,h:heroIdx,cp:currentPair,theme,sv:savedTab,storyQuery,storyPage,savedPageNo,artPage,faces,sourcePart,sourceQuery,refPage,orbitPage,graphText,rosterPage,graphFilter,graphZoom});
function galleryURL(face){return '#gallery'+(vi<0?face?'/all':'':'/'+vi)+(face?'/faces':'')}
function go(hash){
 if(dialog.open)closeModal();
 if((location.hash||'#home')===hash){
    if(hash==='#home'){heroIdx=0;setHero(0)}
    if(hash==='#stories'){theme='全部';storyPage=0;storyQuery='';storiesPage()}
    if(page==='volume'&&hash.split('/').length>2){locate('#volume-contents');return}
    if(page==='sources'&&$('.located'))$('.located').scrollIntoView({block:'center',behavior:timed()});
    else toTop();
    return
 }
 historyPos.set(activeId,capture());
 activeId=++historyId;
 try{history.pushState({key:activeId},'',hash)}catch{location.hash=hash;return}
 render()
}

function render(restore=null){
 if(dialog.open)closeModal();
 previousPage=page;
 const [route,a,b,other]=(location.hash.slice(1)||'home').split('/');
 const hasV=/^\d+$/.test(a)&&!!V[+a];
 page=['home','volume','read','graph','stories','gallery','sources','saved','quotes','paths'].includes(route)?route:'home';
 vi=hasV?+a:['stories','gallery','quotes'].includes(page)?-1:0;
 const v=V[vi];
 sj=/^\d+$/.test(b)&&v?.chapters[+b]?+b:(v?.order[0]??0);
 part=page==='volume'&&/^\d+$/.test(b)&&v?.arc[+b]?+b:0;
 graphMode=page!=='graph'?0:b==='list'?2:/^\d+$/.test(b)&&v?.p[+b]?1:0;
 const actor=graphMode===1?b:other;
 pi=/^\d+$/.test(actor)&&v?.p[+actor]?+actor:v?.chief||0;
 if(graphMode===0&&pi>=16)pi=v.chief;
 graphList=graphMode===2;
 urlNow=location.hash;
 if(restore){heroIdx=restore.h;theme=restore.theme;savedTab=restore.sv;currentPair=restore.cp;storyQuery=restore.storyQuery}
 else{
  if(page==='home'&&previousPage!=='home')heroIdx=0;
  if(page!=='stories'||previousPage!=='stories'){theme='全部';storyQuery=''}
  if(page==='saved')savedTab=0
 }
 graphZoom=restore?.graphZoom||1;graphFilter=restore?.graphFilter||'';orbitPage=restore?.orbitPage||0;graphText=restore?.graphText||'';rosterPage=restore?.rosterPage??(graphMode===2?Math.floor(pi/14):0);
 storyPage=restore?.storyPage||0;artPage=restore?.artPage||0;savedPageNo=restore?.savedPageNo||0;faces=b==='faces';
 sourceQuery=restore?.sourceQuery||'';sourcePart=restore?.sourcePart??-1;refPage=restore?.refPage??(page==='sources'&&/^\d+$/.test(b)&&v.s[+b]?Math.floor(+b/refStep):0);
 const title=page==='paths'?v.trails[currentTrail()].title+' · '+volName(vi):page==='read'?v.chapters[sj].title:page==='volume'?volName(vi):page==='graph'?v.p[pi].n+' · '+volName(vi)+'人物图谱':routeTitles[page];
 D.title=(page==='home'?'万神纪 · '+title:title+'｜万神纪');
 D.body.classList.toggle('paper',page==='read'&&state.paper);
 D.body.dataset.page=page;
 header();
 switch(page){
  case 'paths':pathsPage();break;case 'home':home();break;case 'volume':volumePage(vi);break;case 'read':readPage();break;
  case 'graph':graphPage();break;case 'stories':storiesPage();break;case 'saved':savedPage();break;
  case 'sources':showSources();break;case 'gallery':galleryPage();break;case 'quotes':quotesPage();break
 }
 if(page==='gallery'&&faces)$$('.regions a').forEach(a=>a.href=a.hash==='#gallery'?'#gallery/all/faces':a.hash+'/faces');
 for (const active of $$('.part-index nav [aria-current],.parts-path nav [aria-current]')){
   const strip=active.parentElement;
   if(strip.scrollWidth>strip.clientWidth){
     const dx=active.getBoundingClientRect().left-strip.getBoundingClientRect().left;
     strip.scrollLeft+=dx-(strip.clientWidth-active.offsetWidth)/2;
   }
 }
 const item=$('.regions [aria-current]');
 if(item){const rail=$('.region-scroller');let diff=item.getBoundingClientRect().left-rail.getBoundingClientRect().left;if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft+=diff-(rail.clientWidth-item.offsetWidth)/2}
 main.focus({preventScroll:true});
 window.scrollTo({top:restore?.y||0,behavior:'instant'});
 if(page==='sources'&&b){
   const hit=b==='object'?$('#object'):/^\d+$/.test(b)?D.getElementById('reference-'+b):null;
   if(hit){hit.classList.add('located');if(!restore)locate(hit,'center')}
 }
 if(!restore&&page==='volume'&&b!==undefined)locate('#volume-contents');
 if(page==='read'&&other?.startsWith('line-')){
  const line=$$('.prose .excerpt')[+other.slice(5)];if(line){line.classList.add('flash-line');if(!restore)locate(line,'center')}
 }
 if(page==='graph'&&graphMode===1&&other!==undefined){
  let draw=other.startsWith('to-'),k=Number(draw?other.slice(3):other);
  if(Number.isInteger(k)&&v.p[k]){
    changePath(toMap(vi,pi));if(draw)trace(pi,k);else bond(k)
  }
 }
 trackProgress()
}
function action(button,e){
 let a=button.dataset.act,k=Number(button.dataset.i);
 if(button.disabled||!a)return;
 switch(a){
 case 'toc':showTOC();break;
 case 'gloss':toggleGloss();break;
 case 'name-card':
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  e.preventDefault();showNameCard(k);break;
 case 'toc-all':{const set=$$('.toc-list details'),open=set.some(d=>!d.open);set.forEach(d=>d.open=open);button.innerHTML=open?'全部收起 '+I('up'):'全部展开 '+I('down');$('.toc-list').scrollTop=0;break}
 case 'stories-pager':storyPage=k;showStories();locate('.search-tools');break;
 case 'saved-pager':savedPageNo=k;savedPage();locate('.tabs');break;
 case 'art-pager':artPage=k;showGallery();locate('.art-group');break;
 case 'pictures':if(faces!==!!k)go(galleryURL(!!k));break;
 case 'face':lightbox(k,true);break;
 case 'ref-pager':refPage=k;listSources();locate('#ref-tools');break;
 case 'more-find':{let q=$('#find').value,offset=$('#matches').scrollTop;results(q,k);$('#matches').scrollTop=offset;break}
 case 'clear-story':storyPage=0;theme='全部';storyQuery='';storiesPage();break;
 case 'roster-pager':rosterPage=k;drawGraph();locate('.graph-heading');break;
 case 'orbit-pager':orbitPage=k;drawGraph(true);break;
 case 'trace':trace();break;
 case 'swap':{let a=$('#to-person'),b=$('#from-person'),x=a.value;a.value=b.value;b.value=x;renderPath();break}
 case 'bio':locate('#identity','nearest',timed());break;
 case 'close':closeModal();break;
 case 'about':showAbout();break;
 case 'search':search();break;
 case 'prev-slide':setHero(heroIdx-1);break;
 case 'next-slide':setHero(heroIdx+1);break;
 case 'view-hero':lightbox(artIndex(heroIdx));break;
 case 'tiles':case 'rows':state.grid=a==='tiles';save();showShelf();break;
 case 'save':toggleSave(button.dataset.key);break;
 case 'next-pair':currentPair=(currentPair+1+Math.floor(Math.random()*(echoes.length-1)))%echoes.length;renderPair();break;
 case 'saved-tab':savedTab=k;savedPageNo=0;savedPage();break;
 case 'random':{const list=filteredStories();let r=list[Math.floor(Math.random()*list.length)];if(r)go(toRead(r.i,r.j));break}
 case 'tag':theme=button.dataset.tag;storyPage=0;showStories();break;
 case 'top':toTop();break;
 case 'paper':state.paper=!state.paper;readerPrefs();save();break;
 case 'smaller':case 'bigger':state.size=Math.min(3,Math.max(0,state.size+(a==='smaller'?-1:1)));readerPrefs();save();trackProgress();break;
 case 'edge':
 graphFilter=button.dataset.type;orbitPage=0;drawGraph(true);break;
 case 'map-type':mapType(k);break;
 case 'map-plus':case 'map-minus':case 'map-reset':graphZoom=a==='map-reset'?1:Math.max(1,Math.min(2,graphZoom+(a==='map-plus'?.25:-.25)));drawGraph();break;
 case 'neighbor':case 'pick':pick(k,a==='neighbor',e.detail===0||e.type==='keydown');break;
 case 'bond':bond(k);break;
 case 'focus-bond':closeModal();pick(k,true,e.detail===0);break;
 case 'art':lightbox(k);break;
 case 'art-fit':zoomArt(1);break;
 case 'art-plus':case 'art-minus':zoomArt(artZoom+(a==='art-plus'?.5:-.5));break;
 case 'art-prev':case 'art-next':stepArt(a==='art-next'?1:-1);break
 }
}
D.addEventListener('click',e=>{
 if(e.target===dialog){let box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeModal();return}
 const act=e.target.closest('[data-act]');
 if(act){action(act,e);return}
 if(e.target.closest('#canvas img')&&artZoom===1){zoomArt(2);return}
 let a=e.target.closest('a[href^="#"]');
 if(a&&!e.metaKey&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){
   e.preventDefault();if(a.hash==='#content'){main.focus();return}
   go(a.hash)
 }
});
D.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(dialog.open){
   if(e.key==='Escape'){e.preventDefault();closeModal()}
   else if(dialog.classList.contains('viewer')){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stepArt(e.key==='ArrowRight'?1:-1)}
    if(e.key==='+'||e.key==='=')zoomArt(artZoom+.5);if(e.key==='-')zoomArt(artZoom-.5)
   }else if(e.target.closest('#matches')&&['ArrowDown','ArrowUp'].includes(e.key)){
     e.preventDefault();let next=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling;
     if(next?.matches('a'))next.focus();else if(e.key==='ArrowUp')$('#find').focus()
   }
   return;
 }
 if(e.target.matches('input,select,textarea,[contenteditable]'))return;
 if(page==='read'&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.target.matches('button')&&!window.getSelection()?.toString()){
   let t=nextReading(e.key==='ArrowLeft'?-1:1);
   if(t){e.preventDefault();go(t)}return
 }
 if(e.key==='/'){e.preventDefault();search();return}
 if((e.key==='Enter'||e.key===' ')&&e.target.closest('.actor,.relation-tag')){e.preventDefault();action(e.target.closest('.actor,.relation-tag'),e);return}
 if(page==='home'&&scrollY<250&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setHero(heroIdx+(e.key==='ArrowLeft'?-1:1))}
});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
window.addEventListener('scroll',()=>{if(page==='read'&&!scrollTimer)scrollTimer=requestAnimationFrame(()=>{scrollTimer=0;trackProgress()})},{passive:true});
window.addEventListener('resize',()=>{if(dialog.open&&$('#canvas'))zoomArt(artZoom);trackProgress()});
history.scrollRestoration='manual';
window.addEventListener('popstate',e=>{
 historyPos.set(activeId,capture());
 activeId=e.state?.key??++historyId;render(historyPos.get(activeId))
});
window.addEventListener('hashchange',()=>{if(urlNow!==location.hash)render()});
changePath(location.hash||'#home');
function senseInk(){
 if(matchMedia('(forced-colors: active)').matches)return;
 const el=D.createElement('span');
 el.style.cssText='color-scheme:only light;color:CanvasText;background:Canvas;position:absolute;visibility:hidden';
 D.body.appendChild(el);
 let s=getComputedStyle(el),l=x=>(x.match(/\d+/g)||[]).slice(0,3).reduce((a,b)=>a+Number(b),0);
 if(l(s.backgroundColor)<287&&l(s.color)>478)D.documentElement.classList.add('edge-reversed');
 el.remove();
}
senseInk();
render();

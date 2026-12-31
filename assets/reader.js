'use strict';
(() => {
 const back=document.getElementById('back');
 const selected=new URLSearchParams(location.search);
 const url=new URL(back.href);
 if(['城市','历史','神话','艺术','棋艺','科技'].includes(selected.get('group')))url.searchParams.set('group',selected.get('group'));
 if(selected.get('view')==='list')url.searchParams.set('view','list');
 back.href=url;
 const full=document.getElementById('full');
 const frame=document.querySelector('iframe');
 function openSeparately(){location.href='app.html'}
 full.onclick=async()=>{
  if(!document.fullscreenEnabled||!frame.requestFullscreen)return openSeparately();
  try{await frame.requestFullscreen();frame.focus()}catch{openSeparately()}
 };
 if(!document.fullscreenEnabled){full.title='单独打开';full.setAttribute('aria-label',full.title)}
 frame.addEventListener('load',()=>{if(document.activeElement===document.body)frame.focus()});
})();

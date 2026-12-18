const menu=document.querySelector('.bb02'), links=[...menu.querySelectorAll('a')];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const states=new Map();
function set(a,mode){
 const state=states.get(a);
 clearTimeout(state.timer);
 a.className=mode;
 const duration={arriving:825,play:1110,pressed:560}[mode];
 if(duration)state.timer=setTimeout(()=>set(a,'rest'),duration);
}
function queue(a,mode,delay){
 const state=states.get(a);clearTimeout(state.timer);
 if(mode==='arriving')set(a,'waiting');
 state.timer=setTimeout(()=>set(a,mode),delay);
}
const io=new IntersectionObserver(entries=>{
 const shown=entries.filter(e=>e.isIntersecting);
 shown.forEach(({target:a},i)=>{
  io.unobserve(a);
  const ready=[...a.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}));
  Promise.all(ready).then(()=>{if(a.classList.contains('waiting'))queue(a,'arriving',i*115)});
 });
},{threshold:.15});
// Accent paths use the original 100 กั 100 artboard coordinate system.
const effects={
 dog:'<g class="love"><path fill="#e77c66" stroke="none" d="M19 26C15 22 7 17 10 12Q14 7 19 13Q25 6 29 12C32 17 24 23 19 26Z"/></g>',
 cat:'<g class="purr"><path d="M15 36Q10 31 15 25M20 38Q16 34 20 30M80 20Q86 24 84 29M85 17Q93 23 90 31"/></g>',
 snack:'<g class="treat"><path fill="#f2c585" d="M40 15C34 14 34 8 39 8C39 2 46 3 46 9L55 9C56 3 63 3 63 9C69 10 67 17 62 16C60 21 54 19 55 15L45 15C45 20 38 20 40 15Z"/></g>',
 meal:'<g class="steam"><path d="M39 26C31 19 46 16 39 9M51 23C43 16 58 13 51 5M63 26C55 19 70 16 63 9"/></g>',
 can:'<g class="bubbles"><circle cx="46" cy="23" r="3.6"/><circle cx="51" cy="15" r="2.7"/><circle cx="42" cy="11" r="1.6"/></g>',
 care:'<g class="shield"><path fill="#d7efea" d="M50 3Q56 8 63 8Q64 24 50 30Q36 24 37 8Q44 8 50 3Z"/><path class="check" d="M43 16L48 21L57 11"/></g>'
};
links.forEach((a,i)=>{
 states.set(a,{timer:null});a.style.setProperty('--pace',(3.1+i*.27)+'s');
 const art=a.querySelector('.art');
 const type=Object.keys(effects).find(key=>art.classList.contains(key));
 if(type)art.insertAdjacentHTML('beforeend','<svg class="reaction" aria-hidden="true" viewBox="0 0 100 100">'+effects[type]+'</svg>');
 set(a,'waiting');io.observe(a);
 const react=()=>{if(!a.matches('.pressed,.waiting,.arriving'))set(a,'play')};
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')react()});
 a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))react()});
 a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0||reduced.matches)return;
  e.preventDefault();if(menu.dataset.leaving)return;
  menu.dataset.leaving='yes';set(a,'pressed');
  setTimeout(()=>location.assign(a.href),385);
 });
});
addEventListener('pageshow',()=>{delete menu.dataset.leaving});
document.querySelector('#replay').onclick=()=>links.forEach((a,i)=>queue(a,'arriving',115*i));
document.querySelector('#demo').onclick=()=>links.forEach((a,i)=>queue(a,'pressed',330*i));

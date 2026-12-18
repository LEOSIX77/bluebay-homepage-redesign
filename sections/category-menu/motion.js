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
// Accent paths use the original 100 x 100 artboard coordinate system.
const effects={
 dog:'<g class="love"><path fill="#e77c66" stroke="none" d="M20 25C17 22 11 19 13 15C14 12 18 12 20 15C22 11 27 12 27 16C27 20 23 23 20 25Z"/></g>',
 cat:'<g class="contented"><path d="M43.9 44.6Q46.3 41.3 49 43.7M57.1 42.2Q59.4 38.9 62.1 41.3"/><path class="cheeks" d="M42 47.2l-.6 1.4m2.4-1.7-.6 1.4M62 44.5l-.6 1.4m2.5-1.8-.6 1.4"/></g>',
 snack:'<g class="treat"><path fill="#f2c585" d="M40 15C34 14 34 8 39 8C39 2 46 3 46 9L55 9C56 3 63 3 63 9C69 10 67 17 62 16C60 21 54 19 55 15L45 15C45 20 38 20 40 15Z"/></g><g class="bite bite-left"><rect x="24" y="15" width="9" height="9" rx="2" fill="#e39662"/><path d="M26.5 19v-1.5h3" stroke="#ffe2b3"/></g><g class="bite bite-right"><rect x="69" y="12" width="7.5" height="7.5" rx="1.7" fill="#edb378"/><path d="M71 15.5V14h2" stroke="#fff0cd"/></g>',
 meal:'<g class="steam"><path d="M42 26C36 20 47 18 42 12"/><path d="M51 24C44 17 57 14 51 7"/><path d="M60 26C54 21 65 18 60 13"/></g>',
 can:'<g class="bubbles"><circle cx="46" cy="23" r="3.6"/><circle cx="51" cy="15" r="2.7"/><circle cx="42" cy="11" r="1.6"/></g>',
 care:'<g class="shield"><path fill="#d7efea" d="M50 6Q55 10 60 10Q60 22 50 27Q40 22 40 10Q45 10 50 6Z"/><path class="check" d="M45 16L49 20L55 13"/></g>'
};
links.forEach((a,i)=>{
 states.set(a,{timer:null});a.style.setProperty('--pace',(3.1+i*.27)+'s');
 const art=a.querySelector('.art');
 const type=Object.keys(effects).find(key=>art.classList.contains(key));
 const host=type==='cat'?art.querySelector('.body'):art;
 if(type)host.insertAdjacentHTML('beforeend','<svg class="reaction" aria-hidden="true" viewBox="0 0 100 100">'+effects[type]+'</svg>');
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

const menu=document.querySelector('.bb02'), links=[...menu.querySelectorAll('a')];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const states=new Map();
function set(a,mode){
 const state=states.get(a);
 clearTimeout(state.timer);
 a.className=mode;
 const duration={arriving:825,play:1110,pressed:425}[mode];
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
links.forEach((a,i)=>{
 states.set(a,{timer:null});a.style.setProperty('--pace',(3.1+i*.27)+'s');
 for(let j=0;j<9;j++){
  const dot=document.createElement('i'),angle=Math.PI*(1.08+j*.105);
  dot.className='spark';dot.setAttribute('aria-hidden','true');
  const unit=j%2===0?6:3;
  for(const [label,r] of [['s',22],['e',41+j%3*5]]){
   dot.style.setProperty('--'+label+'x',Math.cos(angle)*r*100/unit+'%');
   dot.style.setProperty('--'+label+'y',Math.sin(angle)*r*100/unit+'%');
  }
  a.append(dot);
 }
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
document.querySelector('#demo').onclick=()=>links.forEach((a,i)=>queue(a,'pressed',135*i));

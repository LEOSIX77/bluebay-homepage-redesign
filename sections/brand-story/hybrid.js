(() => {
 const section=document.querySelector('#hybrid');
 const stage=section.querySelector('.bb-product-stage');
 const products=[...section.querySelectorAll('.bb-product')];
 const enters=products.map(p=>p.querySelector('.bb-product-enter'));
 const halo=section.querySelector('.bb-product-halo');
 const art=section.querySelector('.bb-reference-art');
 gsap.registerPlugin(ScrollTrigger);
 const mm=gsap.matchMedia();
 mm.add({desktop:'(min-width:701px)',mobile:'(max-width:700px)',reduced:'(prefers-reduced-motion:reduce)'},context=>{
  const {desktop,reduced}=context.conditions;
  section.dataset.mode=reduced?'static':desktop?'orbit':'assembly';
  if(reduced)return;
  if(!desktop){
   const tl=gsap.timeline({scrollTrigger:{id:'bb-hybrid-assembly',trigger:section,pin:true,pinSpacing:true,
    start:()=>section.offsetHeight>innerHeight?'bottom bottom':'top top',
    end:()=>'+='+Math.max(900,innerHeight*1.35),scrub:true,invalidateOnRefresh:true,
    onUpdate:s=>section.dataset.assembly=s.progress.toFixed(3)}});
   tl.fromTo(section.querySelectorAll('.bb-product-halo,.bb-product-ground,.bb-reference-art'),{opacity:0},{opacity:1,duration:.2,stagger:.025},.03);
   enters.forEach((el,i)=>tl.fromTo(el,{opacity:0,x:(i%2?1:-1)*55,y:i<3?-70:65,rotation:(i%2?1:-1)*8,scale:.9},
    {opacity:1,x:0,y:0,rotation:0,scale:1,duration:.27,ease:'power2.out'},.2+i*.085));
   tl.to({},{duration:.15},.95);
   return;
  }
  let raf=0,last=0,time=0,visible=true,w=stage.clientWidth,h=stage.clientHeight;
  let tx=0,ty=0,px=0,py=0;
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const move=e=>{if(!fine.matches)return;const r=stage.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;};
  const leave=()=>{tx=ty=0;};
  stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',leave);
  const resize=new ResizeObserver(()=>{w=stage.clientWidth;h=stage.clientHeight;});resize.observe(stage);
  const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting;});observer.observe(stage);
  const order=['s30','oil','cat','s30-chicken','coat','milk'];
  const items=products.map((el,i)=>{const key=order.find(k=>el.classList.contains('bb-product--'+k));return {el,enter:enters[i],key,phase:order.indexOf(key)*Math.PI/3};});
  function frame(now){
   const dt=last?Math.min((now-last)/1000,.05):0;last=now;
   if(visible&&!document.hidden){
    time+=dt;px+=(tx-px)*.07;py+=(ty-py)*.07;
    items.forEach(({el,enter,key,phase})=>{
     const angle=time*Math.PI*2/34+phase,z=Math.cos(angle)*215,depth=(z+215)/430,scale=740/(740-z);
     const bag=['s30','s30-chicken','cat'].includes(key);
     const x=w*.50+Math.sin(angle)*w*.285*scale+px*(depth-.45)*38;
     const y=h*.43+z*.25+Math.sin(angle*2)*8+py*(depth-.45)*23;
     el.style.left='0';el.style.top='0';
     el.style.width=w*(key==='s30'?.285:bag?.245:.225)+'px';el.style.height=h*(key==='s30'?.74:bag?.66:.4)+'px';
     el.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
     el.style.zIndex=String(Math.round(z+250));el.style.opacity=String(.76+depth*.24);
     enter.style.transform=`perspective(800px) rotateY(${Math.sin(angle)*-21+px*4}deg) rotateZ(${Math.sin(angle)*-4}deg)`;
    });
    halo.style.transform=`translate(${-px*9}px,${-py*6}px)`;
    art.style.transform=`translate(${px*5}px,${py*3}px)`;
   }
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  return ()=>{
   cancelAnimationFrame(raf);resize.disconnect();observer.disconnect();
   stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',leave);
   [...products,...enters,halo,art].forEach(el=>el.removeAttribute('style'));
  };
 });
 document.fonts.ready.then(()=>ScrollTrigger.refresh());
 addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
})();

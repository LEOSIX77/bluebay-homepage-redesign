(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.min(1,Math.max(0,n));
 document.querySelectorAll('.bb-compare').forEach(section=>{
  const stage=section.querySelector('.bb-product-stage');
  const type=section.dataset.variant;
  const products=[...section.querySelectorAll('.bb-product')];
  const slides=[...section.querySelectorAll('.bb-slide')];
  let visible=false,hovered=false,focused=false,index=0,timer=null,time=0,last=0;
  const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((slide,i)=>slide.hidden=i!==index);};
  const sync=()=>{
   const stop=!visible||document.hidden||reduced.matches;
   section.dataset.paused=String(stop);
   clearInterval(timer);timer=null;
   if(type==='spotlight'&&!stop&&!hovered&&!focused)timer=setInterval(()=>show(index+1),5000);
   if(reduced.matches&&type==='space')products.forEach(product=>{product.removeAttribute('style');product.querySelector('.bb-product-enter').removeAttribute('style');});
  };
  if(type==='spotlight'){
   const manual=n=>{show(n);sync();};
   section.querySelector('.bb-next').addEventListener('click',()=>manual(index+1));
   section.querySelector('.bb-prev').addEventListener('click',()=>manual(index-1));
   stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();manual(index+(e.key==='ArrowRight'?1:-1));}});
  }
  stage.addEventListener('mouseenter',()=>{hovered=true;sync();});
  stage.addEventListener('mouseleave',()=>{hovered=false;sync();});
  stage.addEventListener('focusin',()=>{focused=true;sync();});
  stage.addEventListener('focusout',e=>{if(!stage.contains(e.relatedTarget)){focused=false;sync();}});
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
  if('IntersectionObserver'in window){
   section.classList.add('bb-motion-ready');
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)section.classList.add('bb-is-visible');sync();},{threshold:.1}).observe(stage);
  }else{visible=true;section.classList.add('bb-is-visible');}
  if(type==='space'){
   const order=['s30','oil','cat','s30-chicken','coat','milk'];
   function orbit(now){
    const dt=last?Math.min((now-last)/1000,.05):0;last=now;
    if(visible&&!document.hidden&&!reduced.matches){
     time+=dt;
     const w=stage.clientWidth,h=stage.clientHeight;
     products.forEach(product=>{
      const key=order.find(k=>product.classList.contains('bb-product--'+k));
      const phase=order.indexOf(key)*Math.PI/3;
      const angle=time*Math.PI*2/30+phase;
      const depth=Math.cos(angle)*145;
      const scale=650/(650-depth);
      const bag=['s30','s30-chicken','cat'].includes(key);
      const x=w*.50+Math.sin(angle)*w*.30*scale;
      const y=h*.45+depth*.24+Math.sin(angle*2)*5;
      product.style.left=x+'px';product.style.top=y+'px';
      product.style.width=w*(key==='s30'?.29:bag?.25:.23)+'px';
      product.style.height=h*(key==='s30'?.78:bag?.69:.42)+'px';
      product.style.transform=`translate(-50%,-50%) scale(${scale})`;
      product.style.zIndex=String(Math.round(depth+200));
      product.style.opacity=String(.84+.16*(depth+145)/290);
      product.querySelector('.bb-product-enter').style.transform=`perspective(700px) rotateY(${Math.sin(angle)*-24}deg) rotateZ(${Math.sin(angle)*-5}deg)`;
     });
    }
    requestAnimationFrame(orbit);
   }
   requestAnimationFrame(orbit);
  }
  if(type==='cluster'){
   gsap.registerPlugin(ScrollTrigger);
   const mm=gsap.matchMedia();
   mm.add('(prefers-reduced-motion: no-preference)',()=>{
    const bg=section.querySelectorAll('.bb-product-halo,.bb-product-ground,.bb-reference-art,.bb-wave--bottom');
    const copy=section.querySelector('.bb-copy');
    const promises=section.querySelector('.bb-promises');
    const enters=products.map(p=>p.querySelector('.bb-product-enter'));
    const tl=gsap.timeline({scrollTrigger:{
     id:'bb-cluster-assembly',trigger:section,pin:true,pinSpacing:true,
     start:()=>section.offsetHeight>innerHeight?'bottom bottom':'top top',
     end:()=>'+='+Math.max(1400,innerHeight*2),scrub:true,invalidateOnRefresh:true,
     onUpdate:self=>section.dataset.assembly=self.progress.toFixed(3)
    }});
    tl.fromTo(bg,{opacity:0},{opacity:1,duration:.2,stagger:.025},.04)
      .fromTo(copy,{opacity:0,y:20},{opacity:1,y:0,duration:.22},.08);
    enters.forEach((el,i)=>{
     const direction=i%2===0?-1:1;
     tl.fromTo(el,{opacity:0,x:direction*65,y:i<3?-85:75,rotation:direction*10,scale:.88},
      {opacity:1,x:0,y:0,rotation:0,scale:1,duration:.26,ease:'power2.out'},.24+i*.085);
    });
    tl.fromTo(promises,{opacity:0,y:16},{opacity:1,y:0,duration:.17},.82);
    tl.to({},{duration:.16},.99);
    section.dataset.assembly='0';
    return ()=>{section.dataset.assembly='1';};
   });
   document.fonts.ready.then(()=>ScrollTrigger.refresh());
   addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
  }
  sync();
 });
})();

// Scroll-led geometric assembly: no cloned content, scroll hijacking or canvas rendering.
(() => {
 if(!('IntersectionObserver' in window))return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const chapterIds=['impact','global','portfolio','beyond','brands','partnerships','ratecard'];
 const selectors=[
  '.audience-head','.audience-stat','.audience-foot','.global-head','.global-report',
  '.featured-head','.featured-rail','.featured-foot','.beyond-head','.beyond-rail','.beyond-foot',
  '.brand-head','.campaign-highlights-head','.campaign-highlight','.brand-group-head','.brand-tile',
  '.growth-head','.growth-step','.growth-milestone','.growth-brief','.rate-head',
  '.rate-section','.rate-foot','.finale-contact-head','.finale-direct','.finale-socials','.finale-footer'
 ];
 const pieces=[...document.querySelectorAll(selectors.join(','))].map((el,i)=>({el,i,x:0,y:0,active:false}));
 const seams=chapterIds.map((id,k)=>{
  const section=document.getElementById(id);if(!section)return null;
  const el=document.createElement('div');el.className='puzzle-seam';el.setAttribute('aria-hidden','true');
  for(let i=0;i<16;i++)el.append(document.createElement('i'));
  section.append(el);return {el,k,tiles:[...el.children]};
 }).filter(Boolean);
 const pmap=new Map(pieces.map(p=>[p.el,p])),smap=new Map(seams.map(s=>[s.el,s])),near=new Set(),nearSeams=new Set();
 const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
 const seed=n=>Math.sin(n*127.1+13.7)*43758.5453%1;
 let frame=0;
 function request(){if(!frame)frame=requestAnimationFrame(render)}
 function clear(p){if(!p.active)return;p.el.style.removeProperty('translate');p.el.style.removeProperty('rotate');p.el.style.removeProperty('scale');p.el.style.removeProperty('opacity');p.x=p.y=0;p.active=false}
 function render(){
  frame=0;const H=innerHeight,W=innerWidth,phone=W<=700;
  if(motion.matches){pieces.forEach(clear);seams.forEach(s=>s.tiles.forEach(t=>t.style.opacity=0));return}
  const writes=[],tiles=[];
  for(const p of near){
   if(p.el.matches(':focus-within')){writes.push([p,0,0,0,1,1]);continue}
   const r=p.el.getBoundingClientRect(),center=(r.top+r.bottom)/2-p.y,half=p.el.offsetHeight/2,top=center-half,bottom=center+half;
   // Finish assembling by the lower edge of the readable zone. Only disperse
   // after the block has mostly passed above the normal reading area.
   const range=Math.min(H*.39,phone?200:300);
   const entry=ease((H-top)/range),exit=ease((H*.10-bottom)/Math.max(85,H*.15));
   const exitStart=ease((H*.23-bottom)/Math.max(90,H*.22));
   const out=Math.max(1-entry,exitStart);
   if(out<.006){writes.push([p,0,0,0,1,1]);continue}
   const dir=p.i%2?1:-1,stagger=.62+Math.abs(seed(p.i+2))*.38;
   const x=dir*(phone?25:86)*out*stagger;
   const y=((1-entry)*(phone?65:120)-Math.max(exit,exitStart)*(phone?36:70))*stagger;
   const turn=dir*(phone?2.1:4.2)*out;
   writes.push([p,x,y,turn,1-out*.035,1-out*.16]);
  }
  for(const s of nearSeams){
   const r=s.el.getBoundingClientRect();
   const progress=clamp((H-r.top)/(H+r.height));
   const spread=Math.abs(progress-.5)*2;
   const amount=ease(spread),visibility=ease((H-r.top)/120)*ease((r.bottom+50)/95);
   for(let i=0;i<(phone?10:16);i++){
    const t=s.tiles[i],col=i%(phone?5:8),row=i<(phone?5:8)?0:1;
    const dir=(col%2?1:-1)*(row?1:-1);
    const px=dir*(phone?9:18)*amount*(.4+Math.abs(seed(i+s.k+8)));
    const py=(row?1:-1)*(phone?8:14)*amount*(.6+Math.abs(seed(i*3+1)));
    const rot=dir*(phone?11:16)*amount;
    tiles.push([t,px,py,rot,1-amount*.22,visibility*(.95-amount*.38)]);
   }
  }
  for(const [p,x,y,r,scale,o] of writes){
   if(!x&&!y&&!r){clear(p);continue}
   p.active=true;p.x=x;p.y=y;p.el.style.translate=x.toFixed(1)+'px '+y.toFixed(1)+'px';p.el.style.rotate=r.toFixed(2)+'deg';p.el.style.scale=scale.toFixed(3);p.el.style.opacity=o.toFixed(3)
  }
  for(const [t,x,y,r,s,o] of tiles){t.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+r.toFixed(1)+'deg) scale('+s.toFixed(3)+')';t.style.opacity=o.toFixed(3)}
 }
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   const p=pmap.get(e.target);
   if(e.isIntersecting)near.add(p);else{near.delete(p);clear(p)}
  }request();
 },{rootMargin:'100px 0px 100px 0px',threshold:0});
 pieces.forEach(p=>{p.el.classList.add('puzzle-piece');observer.observe(p.el)});
 const seamObserver=new IntersectionObserver(entries=>{
  for(const e of entries){const s=smap.get(e.target);if(e.isIntersecting)nearSeams.add(s);else{nearSeams.delete(s);s.tiles.forEach(t=>t.style.opacity=0)}}request()
 },{rootMargin:'100px 0px',threshold:0});
 seams.forEach(s=>seamObserver.observe(s.el));
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request,{passive:true});
 motion.addEventListener?.('change',request);request();
})();

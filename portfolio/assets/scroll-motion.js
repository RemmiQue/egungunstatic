// Reversible viewport-driven choreography, not a scroll hijacker.
// A single scheduled frame, bounded to nearby elements, and no persistent animation loop.
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!('IntersectionObserver' in window))return;
  // Only section headings move. Video cards, rates, campaign tiles and contact actions stay stationary.
  const nodes=[...document.querySelectorAll('.audience-head h2,.global-head h2,.featured-head h2,.beyond-head h2,.brand-head h2,.growth-head h2,.rate-head h2,.finale-contact-head h3')];
  const near=new Set(),state=new WeakMap();
  const pinned=[
    {track:document.querySelector('.finale-track'), layers:[['.finale-top',32],['.finale-image',65],['.finale-bottom',37]]}
  ].filter(a=>a.track).map(a=>({...a,layers:a.layers.map(([selector,depth])=>[a.track.querySelector(selector),depth]).filter(([el])=>el)}));
  const nearbyPinned=new Set();
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n)};
  const light=document.documentElement.classList.contains('phone-motion');
  let scheduled=0,lastY=window.scrollY,lastTime=performance.now(),velocity=0;
  function clear(el){el.style.translate='';el.style.opacity='';state.delete(el)}
  function request(){if(!scheduled)scheduled=requestAnimationFrame(paint)}
  function paint(t){
    scheduled=0;
    const y=window.scrollY,dt=Math.max(16,t-lastTime),dy=y-lastY;
    const goal=clamp(dy/dt,-2.8,2.8);velocity+=(goal-velocity)*.26;
    lastY=y;lastTime=t;
    if(reduced.matches||document.body.classList.contains('motion-off')){
      near.forEach(clear);pinned.forEach(a=>a.layers.forEach(([el])=>clear(el)));return;
    }
    const vh=innerHeight, writes=[],layerWrites=[];let settling=false;
    for(const a of nearbyPinned){
      const r=a.track.getBoundingClientRect();
      const entry=ease((vh-r.top)/(vh*.84));
      const leave=ease((vh-r.bottom)/(vh*.8));
      for(const [el,depth] of a.layers){
        const lift=(1-entry)*depth-leave*depth*.38;
        layerWrites.push([el,lift, .36+.64*entry]);
      }
    }
    // Read together, then write together. Do not read transformed positions without compensating.
    for(const el of near){
      const initial=state.get(el),old=initial||{x:0,y:0,o:1},r=el.getBoundingClientRect(),top=r.top-old.y;
      const head=el.matches('h2,h3'),stat=el.matches('.stat-value'),image=el.matches('img'),tile=el.matches('.brand-tile,.rate-line');
      const arrive=ease((vh-top)/(Math.min(vh*.42, Math.max(130,r.height*.65+95))));
      const exit=ease((-top-r.height*.42)/Math.max(120,r.height*.66));
      const range=image?8:stat?26:head?(light?22:54):tile?27:42;
      const yOffset=image?Math.max(-7,Math.min(7,(1-arrive)*8-exit*6-velocity*1.5)):(1-arrive)*range-exit*range*.23+(light?0:(head?velocity*-4:velocity*-2))*(1-exit);
      const xOffset=head?(1-arrive)*(light?-9:-21):tile?(1-arrive)*10:0;
      const opacity=image||stat?1:Math.max(light?.82:.72,1-(1-arrive)*(light?.18:.28)-exit*.025);
      const f=light?1:.27,x=initial?old.x+(xOffset-old.x)*f:xOffset,y=initial?old.y+(yOffset-old.y)*f:yOffset,o=initial?old.o+(opacity-old.o)*f:opacity;
      settling=settling||Math.abs(x-xOffset)>.15||Math.abs(y-yOffset)>.15||Math.abs(o-opacity)>.008;
      writes.push([el,x,y,o,image]);
    }
    for(const [el,lift,opacity] of layerWrites){el.style.translate='0 '+lift.toFixed(1)+'px';el.style.opacity=opacity.toFixed(3)}
    for(const [el,x,y,o,image] of writes){el.style.translate=x.toFixed(1)+'px '+y.toFixed(1)+'px';if(!image)el.style.opacity=o.toFixed(3);state.set(el,{x,y,o})}
    if(!light&&(near.size||nearbyPinned.size)&&(Math.abs(velocity)>.035||settling))request();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){if(e.isIntersecting)near.add(e.target);else{near.delete(e.target);clear(e.target)}}
    request();
  },{rootMargin:'100px 0px 100px 0px',threshold:0});
  nodes.forEach(el=>observer.observe(el));
  const stageObserver=new IntersectionObserver(entries=>{
    for(const e of entries){
      const a=pinned.find(x=>x.track===e.target);
      if(!a)continue;
      if(e.isIntersecting)nearbyPinned.add(a);
      else{nearbyPinned.delete(a);a.layers.forEach(([el])=>clear(el))}
    }request();
  },{rootMargin:'100px 0px',threshold:0});
  pinned.forEach(a=>stageObserver.observe(a.track));
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',request,{passive:true});
  reduced.addEventListener?.('change',request);
  document.querySelector('.motion')?.addEventListener('click',request);
})();

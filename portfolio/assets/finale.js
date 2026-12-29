(()=>{
 const track=document.querySelector('.finale-track'),stage=track.querySelector('.finale-stage'),wrapper=stage.querySelector('.finale-image'),img=wrapper.querySelector('img'),title=stage.querySelector('.finale-title');
 const effect=window.createPortraitFold(img,wrapper);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.min(1,Math.max(0,x));
 let frame=0;function update(){
  frame=0;const r=track.getBoundingClientRect();
  if(r.top>innerHeight||r.bottom<0)return;
  const p=clamp(-r.top/Math.max(1,track.offsetHeight-stage.offsetHeight));
  const off=reduced.matches||document.body.classList.contains('motion-off');
  const q=clamp((p+.16)/.86);
  effect.paint(off?0:1-q,!off,true);
  title.style.opacity=String(off?1:.76+.24*q);
  title.style.translate=off?'none':'0 '+((1-q)*-18)+'px';
 }
 function request(){if(!frame)frame=requestAnimationFrame(update)}
 window.addEventListener('scroll',request,{passive:true});
 window.addEventListener('resize',request,{passive:true});
 img.addEventListener('load',request,{once:true});
 document.querySelector('.motion')?.addEventListener('click',request);
 reduced.addEventListener?.('change',request);
 request();
})();

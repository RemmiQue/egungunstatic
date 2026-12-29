// One composited light follows both touch and mouse without changing native scroll.
(()=>{
 const light=document.createElement('div');light.className='night-spotlight';light.setAttribute('aria-hidden','true');document.body.append(light);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let tx=0,ty=0,x=0,y=0,radius=0,raf=0,active=false,hideTimer=0,lastTouch=0;
 function size(){radius=light.offsetWidth/2;if(active){x=tx;y=ty;draw()}}
 function draw(){light.style.transform='translate3d('+(x-radius).toFixed(1)+'px,'+(y-radius).toFixed(1)+'px,0)'}
 function tick(){raf=0;if(!active)return;const factor=reduced.matches?1:.64;x+=(tx-x)*factor;y+=(ty-y)*factor;const more=Math.abs(tx-x)+Math.abs(ty-y)>.6;if(!more){x=tx;y=ty}draw();if(more)raf=requestAnimationFrame(tick)}
 function update(cx,cy){clearTimeout(hideTimer);if(!Number.isFinite(cx)||!Number.isFinite(cy))return;tx=cx;ty=cy;if(!active){active=true;x=tx;y=ty;draw();light.classList.add('is-lit')}if(!raf)raf=requestAnimationFrame(tick)}
 function hide(){clearTimeout(hideTimer);active=false;light.classList.remove('is-lit');if(raf)cancelAnimationFrame(raf);raf=0}
 function touch(e){lastTouch=performance.now();const t=e.touches[0];if(t)update(t.clientX,t.clientY)}
 function release(e){lastTouch=performance.now();if(e.touches?.length)return;hideTimer=setTimeout(hide,230)}
 window.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&performance.now()-lastTouch>500)update(e.clientX,e.clientY)},{passive:true});
 window.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')update(e.clientX,e.clientY)},{passive:true});
 window.addEventListener('touchstart',touch,{passive:true});window.addEventListener('touchmove',touch,{passive:true});
 window.addEventListener('touchend',release,{passive:true});window.addEventListener('touchcancel',release,{passive:true});
 document.addEventListener('mouseout',e=>{if(!e.relatedTarget)hide()},{passive:true});
 window.addEventListener('blur',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
 window.addEventListener('resize',size,{passive:true});size();
})();

/* Reusable scroll-driven portrait planes. The same effect runs under file:// and HTTPS. */
window.createPortraitFold=function(image,wrapper){
 const n=8,layer=document.createElement('div');
 layer.className='portrait-fold';layer.setAttribute('aria-hidden','true');
 const planes=[];
 for(let i=0;i<n;i++){
  const left=i/n*100,right=(i+1)/n*100;
  const skew=2.5;
  const lTop=i===0?0:left-skew,lBottom=i===0?0:left+skew;
  const rTop=i===n-1?100:right-skew,rBottom=i===n-1?100:right+skew;
  const plane=document.createElement('img');
  plane.src=image.getAttribute('src');plane.alt='';plane.draggable=false;
  plane.className='fold-plane';
  plane.style.clipPath='polygon('+lTop+'% 0%, '+rTop+'% 0%, '+rBottom+'% 100%, '+lBottom+'% 100%)';
  plane.style.transformOrigin=(left+right)/2+'% 50%';
  layer.append(plane);planes.push(plane);
 }
 wrapper.append(layer);
 let w=0,h=0;
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 function resize(){
  if(!image.naturalWidth||!image.naturalHeight)return;
  const scale=Math.min(image.clientWidth/image.naturalWidth,image.clientHeight/image.naturalHeight);
  if(scale<=0)return;
  w=image.naturalWidth*scale;h=image.naturalHeight*scale;
  layer.style.width=w+'px';layer.style.height=h+'px';
 }
 if(image.complete)resize();
 else image.addEventListener('load',resize,{once:true});
 window.addEventListener('resize',resize,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(wrapper);
 let wasActive=false;
 function paint(progress,enabled=true,holdEnd=false){
  const q=clamp(progress);
  if(!w||!h)resize();
  const active=enabled&&w>0&&q>.007&&q<.996;
  if(active!==wasActive){layer.classList.toggle('active',active);wasActive=active}
  if(!active){image.style.opacity=enabled&&q>=.996&&!holdEnd?'0':'1';return}
  image.style.opacity='0';
  const spread=smooth(q/.63),escape=smooth((q-.44)/.56);
  for(let i=0;i<n;i++){
   const side=(i-(n-1)/2)/((n-1)/2),sign=i%2===0?-1:1;
   // Alternating vertical lift creates the feel of unfolding a series of hinged panels.
   const distance=spread*w*.16,away=escape*Math.max(innerWidth,w)*.61;
   const x=side*(distance+away);
   const y=sign*(spread*h*.12+escape*h*.37)+side*spread*h*.07;
   const turn=sign*spread*54+sign*escape*18;
   const twist=sign*spread*5+side*escape*32;
   const s=1-escape*.22;
   planes[i].style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,'+(spread*24*(1-Math.abs(side))).toFixed(1)+'px) rotateY('+turn.toFixed(2)+'deg) rotateZ('+twist.toFixed(2)+'deg) scale('+s.toFixed(3)+')';
   planes[i].style.opacity=String(1-smooth((q-.74)/.26));
  }
 }
 return {paint,resize};
};

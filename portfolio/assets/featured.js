(() => {
 const rail=document.querySelector('.featured-rail'),prev=document.querySelector('.featured-prev'),next=document.querySelector('.featured-next');
 const cards=[...rail.querySelectorAll('.feature-card')];
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-off');
 function load(image){if(image.src)return;image.addEventListener('load',()=>image.classList.add('ready'),{once:true});image.src='https://i.ytimg.com/vi/'+image.dataset.thumb+'/hqdefault.jpg'}
 const images=cards.map(c=>c.querySelector('img'));
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load(e.target);io.unobserve(e.target)}}),{rootMargin:'200px',threshold:0});images.forEach(i=>io.observe(i))}else images.forEach(i=>{i.loading='lazy';load(i)});
 function update(){prev.disabled=rail.scrollLeft<=3;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-3}
 function step(dir){const start=cards[0].offsetLeft,positions=cards.map(c=>c.offsetLeft-start),left=rail.scrollLeft,max=rail.scrollWidth-rail.clientWidth;
   const target=dir>0?(positions.find(x=>x>left+5)??max):([0,...positions].reverse().find(x=>x<left-5)??0);
   rail.scrollTo({left:Math.min(max,Math.max(0,target)),behavior:reduced()?'auto':'smooth'});
 }
 prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
 rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
 rail.addEventListener('keydown',e=>{if(e.target===rail&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
 // Native swipe on touch, drag on desktop. Do not open an interview after a drag.
 let drag=null,skip=false;
 rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:rail.scrollLeft,id:e.pointerId,moved:false};skip=false});
 rail.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>8&&!drag.moved){drag.moved=true;rail.classList.add('dragging');rail.setPointerCapture(e.pointerId)}if(drag.moved){e.preventDefault();rail.scrollLeft=drag.left-dx}});
 function end(){if(!drag)return;skip=drag.moved;drag=null;rail.classList.remove('dragging');update()}
 rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',end);rail.addEventListener('lostpointercapture',end);
 rail.addEventListener('click',e=>{if(skip){e.preventDefault();e.stopPropagation();skip=false}},true);
 update();
})();

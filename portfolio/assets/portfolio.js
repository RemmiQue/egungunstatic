(() => {
  // Selected uploads from the verified official channel; no channel API or players.
  const entries=[
    ['aXfiSbSAONc','Nons Miraj','Hunt Game 2.0'],
    ['V3UWH1QZN8I','Portable','Music & culture'],
    ['05PYIftI8OU','DJ Chicken','Lifestyle'],
    ['po8O5REEWE8','Kolu','Comedy & culture'],
    ['D0LEcNo-Fag','Behind the scenes','A day shooting with Davido'],
    ['Ml8YHefWKHg','Luxury watches','Collector interview'],
    ['CkdYZKiMxKQ','Scott Iguma','Lagos real estate'],
    ['a_YqriK11rQ','Geh Geh','Lifestyle conversation'],
    ['XrZKZANfbRI','Samuel Banks','Digital creators'],
    ['wFAsYv-7GJQ','Osenigbolahan','Real estate conversation'],
    ['JIIibZoGgdI','South Africa','24 hours of shooting'],
    ['2nHDP3A3tPA','Dubai','Wildlife experience']
  ];
  const rail=document.querySelector('.beyond-rail'),prev=document.querySelector('.beyond-prev'),next=document.querySelector('.beyond-next');
  const motionOff=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-off');
  const photos=[];
  entries.forEach(([id,title,context])=>{
    const item=document.createElement('a');item.className='beyond-item';item.href='https://www.youtube.com/watch?v='+id;item.target='_blank';item.rel='noopener noreferrer';item.setAttribute('aria-label','Watch '+title+' — '+context+' on YouTube');
    item.draggable=false;const still=document.createElement('div');still.className='beyond-still';
    const fallback=document.createElement('span');fallback.textContent=context;
    const image=document.createElement('img');image.alt=title+' — '+context;image.decoding='async';image.referrerPolicy='no-referrer';image.draggable=false;image.dataset.video=id;
    image.addEventListener('load',()=>image.classList.add('ready'));still.append(fallback,image);
    const meta=document.createElement('div');meta.className='beyond-meta';const label=document.createElement('span');label.textContent=title;
    const action=document.createElement('small');action.textContent='Watch';meta.append(label,action);item.append(still,meta);rail.append(item);photos.push(image);
  });
  const load=image=>{if(!image.hasAttribute('src'))image.src='https://i.ytimg.com/vi/'+image.dataset.video+'/hqdefault.jpg'};
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){load(e.target);io.unobserve(e.target)}})},{root:null,rootMargin:'140px 130px',threshold:0});
    photos.forEach(i=>io.observe(i));
  } else photos.forEach(i=>{i.loading='lazy';load(i)});
  function update(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-3}
  function step(d){const item=rail.querySelector('.beyond-item');rail.scrollBy({left:d*(item?.offsetWidth||300),behavior:motionOff()?'auto':'smooth'})}
  prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
  rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
  let drag=null,skipClick=false;
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:rail.scrollLeft,id:e.pointerId,moved:false};skipClick=false});
  rail.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>7&&!drag.moved){drag.moved=true;rail.classList.add('dragging');rail.setPointerCapture(e.pointerId)}if(drag.moved){e.preventDefault();rail.scrollLeft=drag.left-dx}});
  function finish(){if(!drag)return;skipClick=drag.moved;drag=null;rail.classList.remove('dragging');update()}
  rail.addEventListener('pointerup',finish);rail.addEventListener('pointercancel',finish);rail.addEventListener('lostpointercapture',finish);
  rail.addEventListener('click',e=>{if(skipClick){e.preventDefault();e.stopPropagation();skipClick=false}},true);
  update();
})();

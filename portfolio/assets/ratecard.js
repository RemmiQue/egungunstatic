(() => {
  // Fixed international prices approved by the portfolio owner.
  const singles=[
    ['Instagram',5000,18200,18400],['Snapchat',1400,5200,5300],
    ['TikTok',4300,15600,15800],['Facebook',3600,13000,13100],
    ['Instagram Story',1400,5200,5300],['YouTube',3600,13000,13100],
    ['All Platforms Combo',8600,31300,31500]
  ];
  const packages=[
    ['One Month',14300,52100,52600,'2 video posts'],
    ['Three Months',28600,104200,105100,'6 video posts'],
    ['Six Months',50100,182300,184000,'12 video posts'],
    ['Nine Months',71600,260500,262800,'18 video posts'],
    ['Twelve Months',93000,338600,341600,'24 video posts']
  ];
  const appearance=[['Single Event',7200,26000,26300,'Live appearance, meet & greet, stage moment']];
  const section=document.querySelector('.rates'),switches=[...section.querySelectorAll('.rate-switch button')],name=section.querySelector('.rate-currency-name'),names={USD:'US Dollar',QAR:'Qatari Riyal',AED:'UAE Dirham'},codes=['USD','QAR','AED'],rows=[];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),motion=()=>!reduce.matches&&!document.body.classList.contains('motion-off');
  const format=new Intl.NumberFormat('en-US',{maximumFractionDigits:0});
  function add(container,items,type){
    for(const [label,usd,qar,aed,detail] of items){
      const row=document.createElement('div');row.className='rate-line'+(type==='singles'&&label==='All Platforms Combo'?' rate-combo':'')+(type==='appearance'?' rate-appearance':'');
      const title=document.createElement('div');title.className='rate-line-name';title.textContent=label;
      if(detail){const sub=document.createElement('span');sub.className='rate-detail';sub.textContent=detail;title.append(sub)}
      const number=document.createElement('div');number.className='rate-number';
      const price=document.createElement('span');price.className='rate-price';price.textContent=format.format(usd);
      const code=document.createElement('span');code.className='rate-code';code.textContent='USD';
      number.append(price,code);row.append(title,number);container.append(row);
      rows.push({row,price,code,values:[usd,qar,aed]});
    }
  }
  add(section.querySelector('.rate-singles'),singles,'singles');add(section.querySelector('.rate-packages'),packages,'packages');add(section.querySelector('.rate-appearance-list'),appearance,'appearance');
  let selected='USD';
  function choose(currency){
    if(!codes.includes(currency)||selected===currency)return;selected=currency;
    const k=codes.indexOf(currency);switches.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.currency===currency)));
    name.textContent=names[currency];
    rows.forEach(({row,price,code,values})=>{
      row.classList.remove('is-switching');price.textContent=format.format(values[k]);code.textContent=currency;
      if(motion()&&!document.documentElement.classList.contains('phone-motion')){row.classList.add('is-switching')}
    });
  }
  switches.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.currency)));
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(motion())e.target.classList.add('is-revealed');observer.unobserve(e.target)}}),{threshold:.2});
    rows.forEach(({row})=>observer.observe(row));
  }
  let px=0,py=0,tx=0,ty=0,frame=0;
  function tick(){frame=0;if(!motion()){px=py=tx=ty=0}else{px+=(tx-px)*.15;py+=(ty-py)*.15}section.style.setProperty('--rate-x',px*45+'px');section.style.setProperty('--rate-y',py*30+'px');if(Math.abs(tx-px)>.01||Math.abs(ty-py)>.01)request()}
  function request(){if(!frame)frame=requestAnimationFrame(tick)}
  function point(x,y){if(!motion()||document.documentElement.classList.contains('phone-motion'))return;tx=Math.max(-1,Math.min(1,x/innerWidth*2-1));ty=Math.max(-1,Math.min(1,y/innerHeight*2-1));request()}
  section.addEventListener('pointermove',e=>point(e.clientX,e.clientY),{passive:true});section.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)point(t.clientX,t.clientY)},{passive:true});
  section.addEventListener('pointerleave',()=>{tx=ty=0;request()},{passive:true});section.addEventListener('touchend',()=>{tx=ty=0;request()},{passive:true});
  document.querySelector('.motion')?.addEventListener('click',request);reduce.addEventListener?.('change',request);
})();

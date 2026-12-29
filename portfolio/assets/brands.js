(() => {
  const brands=[
    {name:'Monica Nigeria',industry:'Fintech',kind:'Endorsement',group:'endorsements',style:'tech',desc:'I featured Monica Nigeria in my conversation with Brain Jotter.',link:'https://www.facebook.com/egunguncomic/videos/haaaaa-so-brain-jotter-knows-about-monicanigeria-wowmonicanigeria-don-dey-cast-o/705951932227463/',action:'Watch campaign'},
    {name:'M_J Autos',industry:'Automotive',kind:'Endorsement',group:'endorsements',style:'',desc:'My automotive brand partnership with M_J Autos.',link:'https://www.instagram.com/m_jautos/',action:'Visit brand'},
    {name:'Platnova',industry:'Fintech',kind:'Endorsement',group:'endorsements',style:'tech',desc:'My work with Platnova includes its business app launch.',link:'https://www.youtube.com/watch?v=2xIT9q7G2GQ',action:'Watch launch coverage'},
    {name:'Oxford Street Luxury',industry:'Luxury fashion',kind:'Promotional content',group:'campaigns',style:'serif',desc:'A retail sales promotion featured on my official channel.',id:'_EPoAVcif_8'},
    {name:'Olusesi Technology',industry:'Technology',kind:'Promotional content',group:'campaigns',style:'tech',desc:'A gadget retailer promotion featured on my official channel.',id:'6Futm4rb9as'},
    {name:'JT Rides Nigeria',industry:'Transport',kind:'Promotional content',group:'campaigns',style:'',desc:'A promotional feature introducing the transport business.',id:'FFVALHpaJOE'},
    {name:'J White Furniture',industry:'Interiors',kind:'Promotional content',group:'campaigns',style:'serif',desc:'A furniture promotion published on my official Facebook page.',link:'https://www.facebook.com/egunguncomic/videos/your-home-deserves-nothing-but-elegance-contact-j_whitefurniture-to-upgrade-your/976114938676053/',action:'Watch campaign'},
    {name:'Mike Clover',industry:'Retail',kind:'Promotional content',group:'campaigns',style:'serif',desc:'A retail feature at The Mall, Oniru, Lagos.',id:'jz_8pQlY9tM'},
    {name:'Curve Closet',industry:'Fashion',kind:'Promotional content',group:'campaigns',style:'',desc:'A fashion retailer feature with contact information shared on my official channel.',id:'Rm7FQrQrElI'},
    {name:'Franck Muller',industry:'Luxury watches',kind:'Editorial interview',group:'editorial',style:'serif',desc:'Exclusive interview with global CEO Nicholas Rudaz. This is an editorial feature, not a confirmed endorsement.',id:'ik9cIG1aHmA',link:'https://www.vanguardngr.com/2026/11/egungun-of-lagos-interviews-franck-muller-global-ceo-nicholas-rudaz/'}
  ];
  const section=document.querySelector('.brands'),dialog=document.querySelector('.brand-dialog'),kind=dialog.querySelector('.brand-dialog-kind'),name=dialog.querySelector('.brand-dialog-name'),desc=dialog.querySelector('.brand-dialog-description'),media=dialog.querySelector('.brand-dialog-media'),proof=dialog.querySelector('.brand-proof'),close=dialog.querySelector('.brand-close');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),off=()=>reduce.matches||document.body.classList.contains('motion-off');
  let lastButton=null,frame=0,px=0,py=0,tx=0,ty=0;
  const buttons=brands.map(b=>{
    const button=document.createElement('button');button.type='button';button.className='brand-tile';button.setAttribute('aria-label',b.name+' — '+b.kind+', '+b.industry+'; view details');
    const title=document.createElement('span');title.className='brand-word '+b.style;title.textContent=b.name;
    const label=document.createElement('span');label.className='brand-kind';label.textContent=b.industry;
    button.append(title,label);section.querySelector('.brand-wall.'+b.group).append(button);
    button.addEventListener('click',()=>{
      lastButton=button;kind.textContent=b.kind+' · '+b.industry;name.textContent=b.name;desc.textContent=b.desc;
      if(b.id){media.hidden=false;media.alt=b.name+' video thumbnail';media.src='https://i.ytimg.com/vi/'+b.id+'/hqdefault.jpg'}else{media.hidden=true;media.removeAttribute('src')}
      proof.href=b.link||'https://www.youtube.com/shorts/'+b.id;proof.textContent=b.action||(b.link?'Read source':'Watch campaign');dialog.showModal();
    });
    button.addEventListener('pointermove',e=>{const r=button.getBoundingClientRect();button.style.setProperty('--spot-x',((e.clientX-r.left)/r.width*100)+'%');button.style.setProperty('--spot-y',((e.clientY-r.top)/r.height*100)+'%')},{passive:true});
    return button;
  });
  close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastButton?.focus({preventScroll:true}));
  media.addEventListener('error',()=>media.hidden=true);
  const clamp=v=>Math.max(0,Math.min(1,v));
  function paint(){
    frame=0;if(document.documentElement.classList.contains('phone-motion'))return;
    const r=section.getBoundingClientRect();
    if(r.top>innerHeight+100||r.bottom<-100)return;
    const enabled=!off();section.classList.toggle('js-motion',enabled);
    if(enabled){buttons.forEach(button=>{const r=button.getBoundingClientRect();const n=clamp((innerHeight-r.top)/(Math.min(r.height,170)+40));button.style.setProperty('--brand-show',String(n*n*(3-2*n)))})}
    px+=(tx-px)*.14;py+=(ty-py)*.14;section.style.setProperty('--brand-x',(enabled?px*55:0)+'px');section.style.setProperty('--brand-y',(enabled?py*32:0)+'px');
    if(Math.abs(px-tx)>.01||Math.abs(py-ty)>.01)request();
  }
  function request(){if(!frame)frame=requestAnimationFrame(paint)}
  function point(x,y){if(off()||document.documentElement.classList.contains('phone-motion'))return;tx=clamp(x/innerWidth)*2-1;ty=clamp(y/innerHeight)*2-1;request()}
  section.addEventListener('pointermove',e=>point(e.clientX,e.clientY),{passive:true});
  section.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)point(t.clientX,t.clientY)},{passive:true});
  section.addEventListener('pointerleave',()=>{tx=ty=0;request()},{passive:true});section.addEventListener('touchend',()=>{tx=ty=0;request()},{passive:true});
  window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);document.querySelector('.motion')?.addEventListener('click',request);reduce.addEventListener?.('change',request);request();
})();

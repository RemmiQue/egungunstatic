(()=>{
  const nav=document.querySelector('.section-menu'),btn=nav.querySelector('button'),panel=nav.querySelector('.section-menu-panel');
  const open=()=>btn.getAttribute('aria-expanded')==='true';
  function toggle(show,focus=false){btn.setAttribute('aria-expanded',String(show));panel.hidden=!show;if(focus)btn.focus()}
  btn.addEventListener('click',()=>toggle(!open()));
  document.addEventListener('pointerdown',e=>{if(open()&&!nav.contains(e.target))toggle(false)},{passive:true});
  document.addEventListener('keydown',e=>{if(open()&&e.key==='Escape'){toggle(false,true)}});
  panel.addEventListener('click',e=>{
    const a=e.target.closest('a');if(!a)return;
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(a.hasAttribute('download')){toggle(false);return;}
    if(!a.getAttribute('href').startsWith('#'))return;
    const target=document.querySelector(a.getAttribute('href'));if(!target)return;
    e.preventDefault();toggle(false);let y=0;for(let node=target;node;node=node.offsetParent)y+=node.offsetTop;
    history.pushState(null,'',a.getAttribute('href'));
    window.scrollTo({top:y,behavior:'instant'});
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
  });
})();

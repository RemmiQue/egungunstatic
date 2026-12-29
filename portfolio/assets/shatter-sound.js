(()=>{
 const button=document.querySelector('.shatter-sound');if(!button)return;
 const label=button.querySelector('span');let ctx,buffer,enabled=false,played=false,source=null,previous=0,loading=null;
 const update=()=>{button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'Mute shatter sound':'Enable shatter sound');label.textContent=enabled?'Sound on':'Sound off'};
 button.addEventListener('click',async()=>{
   if(enabled){enabled=false;try{source?.stop()}catch{}update();return}
   const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext){label.textContent='Sound unavailable';return}
   try{
     ctx??=new AudioContext();await ctx.resume();enabled=true;update();
     loading??=fetch('assets/shatter-sound.mp3').then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()}).then(a=>ctx.decodeAudioData(a));
     buffer=await loading;
   }catch{enabled=false;update();label.textContent='Sound unavailable'}
 });
 window.addEventListener('portrait-progress',e=>{
   const p=e.detail;
   if(p<.025){played=false}
   if(enabled&&buffer&&!played&&p>=.055&&previous<.055&&p<.5&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     played=true;
     try{source=ctx.createBufferSource();source.buffer=buffer;const gain=ctx.createGain();gain.gain.value=.35;source.connect(gain).connect(ctx.destination);source.start()}catch{}
   }
   previous=p;
 });
})();

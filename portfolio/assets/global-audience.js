(()=>{
 const chart=document.querySelector('.global-chart');
 if(!chart||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){chart.classList.add('global-reveal');observer.disconnect()}},{threshold:.35});
 observer.observe(chart);
})();

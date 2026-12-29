(() => {
 const key='eagle-tech-language', arabic=document.documentElement.lang==='ar';
 // A remembered Arabic preference follows the visitor when they return via the default URL.
 try {
  if(!arabic && localStorage.getItem(key)==='ar') {
    const dest=location.pathname.endsWith('/portfolio/')?'/ar/portfolio/':location.pathname==='/'?'/ar/':null;
    if(dest){ location.replace(dest+location.search+location.hash); return; }
  }
  localStorage.setItem(key,arabic?'ar':'en');
 }catch(e){}
 document.querySelectorAll('[data-language]').forEach(link=>{
  link.addEventListener('click',()=>{try{localStorage.setItem(key,link.dataset.language)}catch(e){}});
 });
})();

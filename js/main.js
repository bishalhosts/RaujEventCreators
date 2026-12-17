document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.main-nav');
  if(toggle&&nav){
    const homeLink=document.createElement('a');
    homeLink.href='index.html';
    homeLink.textContent='Home';
    nav.insertBefore(homeLink,nav.firstChild);
    toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&nav.classList.contains('open')){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
        toggle.setAttribute('aria-label','Open navigation');
        toggle.focus();
      }
    });
  }
  const current=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.main-nav a').forEach(a=>{if(a.getAttribute('href')===current){a.classList.add('active');a.setAttribute('aria-current','page')}});
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduceMotion){
    document.body.classList.add('motion-ready');
  }
  const revealEls=document.querySelectorAll('.home-intro .wrap,.feature-band,.home-work .wrap,.closing-cta,.inner-copy,main > section.section-pad .wrap,.service-card,.why-card,.pillar,.process article,.gallery-card,.story-row,.contact-detail,.inquiry-form');
  if('IntersectionObserver'in window&&!reduceMotion){
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});
    const siblingIndexes=new Map();
    revealEls.forEach(el=>{
      const parent=el.parentElement;
      const index=siblingIndexes.get(parent)||0;
      siblingIndexes.set(parent,index+1);
      el.style.setProperty('--reveal-delay',`${Math.min(index,5)*80}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });
  }
});

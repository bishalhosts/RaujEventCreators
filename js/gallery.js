document.addEventListener('DOMContentLoaded',()=>{
 const buttons=[...document.querySelectorAll('.filter-btn')],cards=[...document.querySelectorAll('.gallery-card')];
 buttons.forEach(btn=>btn.addEventListener('click',()=>{const f=btn.dataset.filter;buttons.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});cards.forEach(card=>{card.hidden=f!=='all'&&card.dataset.category!==f})}));
 const box=document.getElementById('lightbox');if(!box)return;
 const img=box.querySelector('img'),title=box.querySelector('.lightbox-title'),close=box.querySelector('.lightbox-close');let last=null;
 cards.forEach(card=>card.addEventListener('click',()=>{last=card;const source=card.querySelector('img');img.src=source.currentSrc||source.src;img.alt=source.alt;title.textContent=card.dataset.title||source.alt;box.classList.add('open');document.body.style.overflow='hidden';close.focus()}));
 function shut(){box.classList.remove('open');document.body.style.overflow='';img.src='';if(last)last.focus()}
 close.addEventListener('click',shut);box.addEventListener('click',e=>{if(e.target===box)shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open'))shut()});
});

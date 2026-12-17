document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#inquiry-form');if(!form)return;
 const status=document.querySelector('#form-status');const submit=form.querySelector('button[type="submit"]');let pending=false;let timeoutId=null;
 form.addEventListener('submit',e=>{
  const endpoint=form.getAttribute('action')||'';
  if(endpoint.includes('PASTE_YOUR_DEPLOYED_WEB_APP_ID')){e.preventDefault();status.textContent='The contact form is ready. The site owner must add the deployed Google Apps Script Web App URL before submissions can be delivered.';return;}
  if(!form.reportValidity()){e.preventDefault();return;}
  pending=true;submit.disabled=true;submit.textContent='Sending…';status.textContent='Sending your enquiry securely to the RECC team…';
  clearTimeout(timeoutId);timeoutId=setTimeout(()=>{if(!pending)return;pending=false;submit.disabled=false;submit.innerHTML='Send enquiry <span aria-hidden="true">→</span>';status.textContent='We could not confirm delivery. Please call or email RECC directly.';},30000);
 });
 window.addEventListener('message',event=>{
  const host=(()=>{try{return new URL(event.origin).hostname}catch(_){return ''}})();
  if(!host.endsWith('googleusercontent.com')&&!host.endsWith('script.google.com'))return;
  const data=event.data;if(!pending||!data||data.type!=='recc-form-result')return;
  clearTimeout(timeoutId);pending=false;submit.disabled=false;submit.innerHTML='Send enquiry <span aria-hidden="true">→</span>';
  status.textContent=String(data.message||'The form response was received.');
  if(data.ok)form.reset();
 });
});

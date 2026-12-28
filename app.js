const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const copy=document.getElementById('copy'),status=document.getElementById('copy-status');
copy.addEventListener('click',async()=>{const email='camilleaserrano130998@gmail.com';try{await navigator.clipboard.writeText(email);copy.textContent='Email copied!';status.textContent='Email address copied.';setTimeout(()=>copy.textContent='Copy email address',2200)}catch{copy.textContent=email;status.textContent='Copy the displayed email address manually.'}});
document.getElementById('print').addEventListener('click',()=>window.print());

const menu=document.getElementById('menu-toggle'),nav=document.getElementById('navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const filters=[...document.querySelectorAll('.filter')],categories=[...document.querySelectorAll('.category')];
function setFilter(value){filters.forEach(b=>{const active=b.dataset.filter===value;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});categories.forEach(c=>c.hidden=value!=='all'&&c.dataset.category!==value)}
filters.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
document.querySelectorAll('[data-filter-link]').forEach(a=>a.addEventListener('click',()=>setFilter(a.dataset.filterLink)));
const category=document.getElementById('quote-category'), form=document.getElementById('quote-form');
document.querySelectorAll('[data-quote]').forEach(b=>b.addEventListener('click',()=>{category.value=b.dataset.quote;document.getElementById('quote').scrollIntoView({behavior:'smooth'});form.elements.name.focus({preventScroll:true})}));
document.querySelectorAll('[data-service-link]').forEach(a=>a.addEventListener('click',()=>{category.value=a.dataset.serviceLink}));
let lastRequest='';
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form), name=data.get('name'),organization=data.get('organization'),email=data.get('email'),area=data.get('category'),requirements=data.get('requirements');const subject='Quote inquiry — '+area+' — '+organization;lastRequest='Hello GU Consulting,\n\nI would like to request a quotation or discuss the following requirements.\n\nName: '+name+'\nOrganization: '+organization+'\nEmail: '+email+'\nCategory: '+area+'\nRequirements:\n'+requirements+'\n\nThank you.';document.getElementById('quote-status').hidden=false;window.location.href='mailto:info@theguconsulting.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lastRequest)});
document.getElementById('copy-request').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText(lastRequest);status.textContent='Inquiry copied.'}catch{const box=document.createElement('textarea');box.value=lastRequest;box.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(box);box.select();const ok=document.execCommand('copy');box.remove();status.textContent=ok?'Inquiry copied.':'Copy was unavailable; use your email draft.'}});
document.getElementById('year').textContent=new Date().getFullYear();

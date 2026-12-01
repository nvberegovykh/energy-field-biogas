const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{const nav=document.querySelector('.nav nav');const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav nav').classList.remove('open')));

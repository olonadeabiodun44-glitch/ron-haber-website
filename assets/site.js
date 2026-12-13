{
// ===== Replace with Ron's real WhatsApp number: country code + number, digits only =====
const WA_NUMBER='10000000000';
window.waLink=t=>'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t);
const page=document.body.dataset.page;
const $=id=>document.getElementById(id);

// nav
const navLinks=[['index.html','Home','home'],['services.html','Services & Work','services'],['book.html','Book','book']];
document.body.insertAdjacentHTML('afterbegin',`<div class="pt" id="pt"></div>
<nav id="nav"><div class="wrap">
 <a href="index.html" class="logo"><b>SHANTI<i>/</i>WAVES</b><small>Ron Haber · Producer &amp; DJ</small></a>
 <div class="links" id="links">${navLinks.map(l=>`<a href="${l[0]}" class="${l[2]===page?'on':''}">${l[1]}</a>`).join('')}</div>
 <a href="book.html" class="btn">Book a session <span class="ar">→</span></a>
 <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
</div></nav>`);
const nav=$('nav'),burger=$('burger'),links=$('links');
const solid=()=>nav.classList.toggle('solid',scrollY>40||links.classList.contains('open'));
addEventListener('scroll',solid,{passive:true});solid();
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);solid()};

// footer
document.querySelector('main').insertAdjacentHTML('afterend',`<footer><div class="wrap">
 <div class="fgrid">
  <div><a href="index.html" class="logo"><b style="font-size:26px">SHANTI<i>/</i>WAVES</b></a><p style="margin-top:16px;max-width:320px">Production, studio sessions and DJ sets by Ron Haber. Made in New York City.</p></div>
  <div><h4>Pages</h4>${navLinks.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}</div>
  <div><h4>Services</h4><a href="services.html#studio">Studio sessions</a><a href="services.html#beats">Custom beats</a><a href="services.html#mix">Mix &amp; master</a><a href="services.html#dj">DJ bookings</a></div>
  <div><h4>Connect</h4><a href="https://www.instagram.com/shantiwaves/">Instagram</a><a href="https://www.instagram.com/bringdebrinx/">BRiNX</a><a href="https://linktr.ee/bringdebrinx">Listen</a><a href="#" data-wa="Hi Ron! I found your website.">WhatsApp</a></div>
 </div>
 <div class="fbot"><span>© ${new Date().getFullYear()} Shanti Waves · Ron Haber</span><span>Studio based in New York, NY</span></div>
</div></footer>`);

// whatsapp widget
document.body.insertAdjacentHTML('beforeend',`<div class="wa" id="wa">
 <div class="wa-box" role="dialog" aria-label="WhatsApp chat with Ron">
  <div class="wa-top"><img src="img/brinx_live.jpg" alt=""><div><b>Ron · Shanti Waves</b><small>Online · replies fast</small></div><button class="wa-x" id="waX" aria-label="Close chat">×</button></div>
  <div class="wa-body" id="waBody"></div>
  <div class="quick" id="quick">${['Book a studio session','Get a custom beat','Mix & master my track','Book BRiNX for an event'].map(q=>`<button type="button">${q}</button>`).join('')}</div>
  <form class="wa-in" id="waForm"><input id="waMsg" placeholder="Type a message" aria-label="Message"><button aria-label="Send on WhatsApp"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z" fill="#fff"/></svg></button></form>
 </div>
 <div class="wa-tip" id="waTip">Questions? Chat with Ron</div>
 <button class="wa-fab" id="waFab" aria-label="Chat on WhatsApp"><svg width="32" height="32" viewBox="0 0 32 32"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.9 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6.1C4.9 9.8 9.9 4.9 16 4.9s11.1 4.9 11.1 10.9-5 10.5-11.1 10.5zm6.1-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2 3.5 1.4 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.7-.4z"/></svg><span class="badge" id="badge">1</span></button>
</div>`);
const wa=$('wa'),body=$('waBody');let greeted=false;
const now=()=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const typing=t=>setTimeout(()=>{const d=document.createElement('div');d.className='typing';d.innerHTML='<i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i>';body.append(d)},t);
const say=(txt,t)=>setTimeout(()=>{body.querySelector('.typing')?.remove();const b=document.createElement('div');b.className='bub';b.append(txt);const s=document.createElement('small');s.textContent=now();b.append(s);body.append(b);requestAnimationFrame(()=>b.classList.add('in'))},t);
const openWa=()=>{wa.classList.add('open');$('badge').style.display='none';$('waTip').classList.remove('show');if(!greeted){greeted=true;typing(150);say('Hey, Ron here 👋',1100);typing(1400);say('Want to book studio time, get a beat made, or book BRiNX for your event? Send me a message and I\'ll get back to you.',2600)}};
$('waFab').onclick=()=>wa.classList.contains('open')?wa.classList.remove('open'):openWa();
$('waX').onclick=()=>wa.classList.remove('open');
const go=t=>{const a=document.createElement('a');a.href=waLink(t);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
$('quick').onclick=e=>{const b=e.target.closest('button');if(b)go("Hi Ron! I'm interested in: "+b.textContent)};
$('waForm').onsubmit=e=>{e.preventDefault();go($('waMsg').value.trim()||'Hi Ron!');$('waMsg').value=''};
document.addEventListener('click',e=>{const a=e.target.closest('[data-wa]');if(a){e.preventDefault();go(a.dataset.wa)}});
setTimeout(()=>{if(!greeted)$('waTip').classList.add('show')},4000);
setTimeout(()=>$('waTip').classList.remove('show'),11000);

// page transitions
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"],a[href*=".html#"]');if(!a||reduce||e.metaKey||e.ctrlKey||a.target)return;
 const u=new URL(a.href,location.href);if(u.pathname===location.pathname)return;e.preventDefault();$('pt').classList.add('go');setTimeout(()=>location.href=a.href,480)});
addEventListener('pageshow',e=>{if(e.persisted)$('pt').classList.remove('go')});

// reveals
window.revealObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealObs.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -40px 0px'});
window.observeAll=()=>document.querySelectorAll('.rv:not(.in),.wipe:not(.in)').forEach(el=>revealObs.observe(el));
observeAll();

// parallax
const px=[...document.querySelectorAll('[data-px]')];
if(!reduce&&px.length){const f=()=>px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-(+el.dataset.px)}px) scale(1.08)`});addEventListener('scroll',f,{passive:true});f()}

// ===== Free 15-minute sound chat popup =====
{
const KEY='sw_soundchat_seen';
let seen=false;try{seen=!!localStorage.getItem(KEY)}catch(e){}
if(!seen&&page!=='book'){
 document.body.insertAdjacentHTML('beforeend',`<div class="pop" id="pop" role="dialog" aria-modal="true" aria-labelledby="popT" aria-hidden="true">
  <div class="pop-bg" data-close></div>
  <div class="pop-card">
   <button class="pop-x" data-close aria-label="Close">×</button>
   <div class="pop-img"><img src="img/late_set.jpg" alt="Ron Haber DJing a late set in New York">
    <div class="pop-eq" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>
    <div class="pop-plate"><b>Ron Haber</b><span>Producer &amp; DJ · BRiNX · New York</span><small><i></i>Free sound chats open</small></div>
   </div>
   <div class="pop-body">
    <div class="pop-brand" style="--i:0">SHANTI<em>/</em>WAVES</div>
    <div class="pop-tag" style="--i:1">Free 15-minute sound chat</div>
    <h3 id="popT" style="--i:2">Let's talk about your sound.</h3>
    <p style="--i:3">Not sure which service you need? Tell Ron about your track and get honest advice from a working producer and DJ, before you spend anything.</p>
    <ol style="--i:4"><li>Share your idea, demo or references</li><li>Get advice on sound, direction and next steps</li><li>Pick the right service, only if it fits</li></ol>
    <a class="btn pop-wa" id="popGo" target="_blank" rel="noopener" style="--i:5"><svg width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3z"/></svg>Book my free chat</a>
    <div class="pop-fine" style="--i:6">Via WhatsApp · No cost · No commitment</div>
    <button class="pop-no" data-close style="--i:7">No thanks, I'm just looking</button>
   </div>
  </div></div>`);
 const pop=$('pop');let shown=false,last=null;
 $('popGo').href=waLink("Hi Ron! I'd like to book the free 15-minute sound chat about my track.");
 const remember=()=>{try{localStorage.setItem(KEY,'1')}catch(e){}};
 const open=()=>{if(shown||wa.classList.contains('open'))return;shown=true;remember();last=document.activeElement;pop.classList.add('show');pop.setAttribute('aria-hidden','false');setTimeout(()=>pop.querySelector('.pop-x').focus(),400);removeEventListener('scroll',onScroll)};
 const close=()=>{pop.classList.remove('show');pop.setAttribute('aria-hidden','true');last?.focus?.()};
 pop.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()});
 $('popGo').addEventListener('click',()=>setTimeout(close,200));
 document.addEventListener('keydown',e=>{if(!pop.classList.contains('show'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...pop.querySelectorAll('button,a')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
 const onScroll=()=>{const h=document.documentElement;if(scrollY/(h.scrollHeight-innerHeight)>.5)open()};
 addEventListener('scroll',onScroll,{passive:true});
 setTimeout(open,20000);
 window.showSoundChat=()=>{shown=false;open()};
}
}
}

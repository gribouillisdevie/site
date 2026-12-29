// bouton « partager » des fiches : le message et le prénom restent dans le lien, rien n'est enregistré
(function(){
const pg=document.getElementById('pg');if(!pg)return;
const slug=location.pathname.split('/').pop().replace(/(-test)?(\.html)?$/,''),en=()=>document.documentElement.lang==='en',T=(a,b)=>en()?b:a;
const st=document.createElement('style');st.textContent=`
.ptg{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;margin:12px 0 26px;border:0;background:none;color:#5c4638;font:600 1rem 'Quicksand',sans-serif;cursor:pointer}
.ptg img{width:34px;height:auto;transition:transform .25s}.ptg:hover img{transform:scale(1.15) rotate(-6deg)}.ptg span{border-bottom:1.5px solid #d9c4a6;padding-bottom:2px}
.pdl{border:0;border-radius:18px;padding:26px 24px 24px;width:min(92vw,430px);max-height:92vh;overflow:auto;background:#fbf8f4;color:#2b2420;margin:auto;font-family:'Quicksand',sans-serif;box-shadow:0 24px 60px rgba(60,35,15,.3)}
.pdl::backdrop{background:rgba(60,42,30,.5)}
.pdl h2{font-family:'Playwrite FR Trad',cursive;font-weight:300;font-size:1.3rem;line-height:1.8;text-align:center;margin:0;padding-bottom:.55em}
.pdl .co{display:block;width:62px;margin:0 auto 4px}.pdl>p{text-align:center;color:#5b4a3e;font-size:.92rem;line-height:1.5;margin:2px 0 16px}
.pdl label.r{display:flex;align-items:center;gap:12px;min-height:52px;padding:8px 14px;border:1.5px solid #e2d5c4;border-radius:12px;background:#fff;margin-bottom:8px;cursor:pointer;font-weight:600;font-size:.96rem;line-height:1.35}
.pdl label.r:has(:checked){border-color:#5c4638;background:#f6efe5}.pdl input[type=radio]{accent-color:#5c4638;width:18px;height:18px;flex:none;margin:0}
.pdl textarea,.pdl input[type=text]{display:block;box-sizing:border-box;width:100%;border:1px solid #cdbba6;border-radius:10px;background:#fff;color:#2b2420;font:500 1rem/1.5 'Quicksand',sans-serif;padding:11px 13px;margin:0 0 10px}
.pdl textarea{height:92px;resize:none}.pdl [hidden]{display:none!important}
.pdl .go{width:100%;min-height:50px;border:0;border-radius:999px;background:#5c4638;color:#fff;font:600 1rem 'Quicksand',sans-serif;cursor:pointer;margin-top:4px}
.pdl .ch{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}.pdl .ch a,.pdl .ch button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1.5px solid #5c4638;border-radius:999px;background:none;color:#5c4638;font:600 .9rem 'Quicksand',sans-serif;text-decoration:none;cursor:pointer}
.pdl .vo{display:block;text-align:center;margin-top:14px;color:#5c4638;font-size:.9rem}.pdl .fx{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;background:none;font-size:1.6rem;line-height:1;color:#7d6857;cursor:pointer}`;
document.head.append(st);
const d=document.createElement('dialog');d.className='pdl';d.setAttribute('aria-labelledby','pdt');document.body.append(d);
let c='1',tx='',nom='';
const lien=()=>{const q=new URLSearchParams({p:slug});if(c==='3'){q.set('t',tx.trim())}else q.set('m',c);if(nom.trim())q.set('s',nom.trim());return new URL('pour-toi.html'+(en()?'?lang=en':'')+'#'+q,location.href).href.replace(/\+/g,'%20')};
const msg=()=>T('Une petite surprise pour toi, ouvre l’enveloppe :','A little surprise for you, open the envelope:');
function maj(){const v=d.querySelector('.vo');v.href=lien();d.querySelector('.ch').hidden=true;d.querySelector('textarea').hidden=c!=='3';d.querySelector('.ch button').textContent=T('copier le lien','copy the link')}
function ouvre(){d.innerHTML=`<button class="fx" type="button" aria-label="${T('fermer','close')}">×</button><img class="co" src="img/frise/coeurs.png" alt=""><h2 id="pdt">${T('partager','share')}</h2><p>${T('Une enveloppe s’ouvre, avec votre mot et cette création à l’intérieur.','An envelope opens, with your note and this creation inside.')}</p>
<label class="r"><input type="radio" name="pm" value="1">${T('J’ai pensé à toi','I thought of you')}</label><label class="r"><input type="radio" name="pm" value="2">${T('Je fais passer le message…','Just dropping a hint…')}</label><label class="r"><input type="radio" name="pm" value="3">${T('Écrire mon message','Write my own message')}</label>
<textarea maxlength="160" aria-label="${T('votre message','your message')}" placeholder="${T('votre message','your message')}"></textarea><input type="text" maxlength="24" autocomplete="off" aria-label="${T('votre prénom','your name')}" placeholder="${T('votre prénom (facultatif)','your name (optional)')}">
<button class="go" type="button">${T('envoyer','send')}</button><div class="ch" hidden><a class="wa" target="_blank" rel="noopener">WhatsApp</a><a class="ma">${T('e-mail','email')}</a><button type="button">${T('copier le lien','copy the link')}</button></div><a class="vo" target="_blank" rel="noopener">${T('voir ce que la personne recevra','see what they will receive')}</a>`;
d.querySelector(`[value="${c}"]`).checked=true;d.querySelector('textarea').value=tx;d.querySelector('input[type=text]').value=nom;maj();d.showModal()}
d.addEventListener('input',e=>{const x=e.target;if(x.type==='radio'){c=x.value;maj();if(c==='3')d.querySelector('textarea').focus()}else{if(x.tagName==='TEXTAREA')tx=x.value;else nom=x.value;maj()}});
d.addEventListener('click',async e=>{const x=e.target;if(x===d||x.closest('.fx'))return d.close();
if(x.closest('.go')||x.closest('.vo')){if(c==='3'&&!tx.trim()){e.preventDefault();d.querySelector('textarea').focus();return}}
if(x.closest('.go')){const u=lien();if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text:msg(),url:u})}catch(_){}return}
const h=d.querySelector('.ch');h.hidden=false;h.querySelector('.wa').href='https://wa.me/?text='+encodeURIComponent(msg()+' '+u);h.querySelector('.ma').href='mailto:?subject='+encodeURIComponent(T('Une petite surprise pour toi','A little surprise for you'))+'&body='+encodeURIComponent(msg()+'\n\n'+u);h.scrollIntoView({block:'nearest'})}
const b=x.closest('.ch button');if(b){const u=lien();try{await navigator.clipboard.writeText(u)}catch(_){const t=document.createElement('textarea');t.value=u;d.append(t);t.select();document.execCommand('copy');t.remove()}b.textContent=T('lien copié','link copied')}});
function pose(){const i=pg.querySelector('.info');if(!i||i.querySelector('.ptg'))return;const a=i.querySelector('.voirmur')||i.querySelector('.cta-note')||i.querySelector('.cta');if(!a)return;if(a.classList.contains('cta-note'))a.style.marginBottom='6px';const b=document.createElement('button');b.type='button';b.className='ptg';b.innerHTML=`<span>${T('partager','share')}</span><img src="img/frise/coeurs.png" alt="">`;b.onclick=ouvre;a.after(b)}
new MutationObserver(pose).observe(pg,{childList:true});pose();
})();

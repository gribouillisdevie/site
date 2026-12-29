// compteur de visites GoatCounter : sans cookies ; les prénoms et messages des liens (après le #) ne sont jamais envoyés
(function(){
if(!/(^|\.)gribouillisdevie\.(fr|com)$/.test(location.hostname))return;
window.goatcounter={path:()=>location.pathname.replace(/\/index\.html$/,'/')};
const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://gribouillisdevie.goatcounter.com/count';document.head.append(s);
const ici=(location.pathname.split('/').pop()||'accueil').replace('.html','')||'accueil';
const ev=(n,t)=>{try{window.goatcounter.count&&window.goatcounter.count({path:n,title:t,event:true})}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a,button');if(!a)return;const h=a.href||'';
if(/etsy\.com/.test(h))ev('clic-etsy/'+ici,'Clic vers Etsy : '+ici);
else if(/amazon\./.test(h))ev('clic-amazon/'+ici,'Clic vers Amazon : '+ici);
else if(a.closest('.pdl')&&a.classList.contains('go'))ev('partager/'+ici,'Partage : '+ici);
else if(a.dataset.e==='go')ev('envoyer-affiche','Affiche envoyée avec prénoms');
else if(a.dataset.l==='go')ev('envoyer-liste','Liste de cadeaux envoyée');
else if(a.id==='env')ev('enveloppe-ouverte/'+ici,'Enveloppe ouverte : '+ici)},true);
})();

// Choix de la langue du produit (indépendant de la langue du site)
(function(){
  var q=new URLSearchParams(location.search),pick=q.get('l')==='en'||q.get('f')==='en_'?'en':q.get('l')==='fr'?'fr':null;
  var site=function(){return document.documentElement.lang==='en'?'en':'fr'};
  var st=document.createElement('style');
  st.textContent='.lgs{display:flex;gap:10px;margin-bottom:20px}.lgs button{border:1.2px solid var(--line);background:#fff;border-radius:999px;padding:9px 22px;cursor:pointer;font:500 .92rem Quicksand,sans-serif;color:var(--soft)}.lgs button.on{background:#6b5444;border-color:#6b5444;color:#fff}.lg-n{font-size:.88rem;text-align:center;margin:0 0 10px;color:#6b5444;font-weight:600}';
  document.head.appendChild(st);
  var lettre=function(p){return p.cat==='lettres'&&!p.livre||p.lettre};
  window.LG={
    get:function(){return pick||site()},
    set:function(l){pick=l},
    // la bonne annonce (ou les bonnes photos) selon le format et la langue
    id:function(p,f){var en=LG.get()==='en';
      if(en&&f==='pdf'&&lettre(p)&&p.en_)return p.en_;
      if(en&&f==='pdf'&&p.pden)return p.pden;
      if(en&&p.pen&&f!=='imp')return p.pen;
      return p[f==='amz'?'papier':f]},
    photos:function(p,f){if(f==='amz'&&p.phamz&&LG.get()==='fr')return p.phamz;var d=window.ETSY&&(ETSY[LG.id(p,f)]||ETSY[p.papier]);return d?d[1]:[]},
    html:function(){var l=LG.get(),s=site()==='en';
      return '<p class="fmt-l">'+(s?'choose the language of your product':'choisissez la langue du produit')+'</p><div class="lgs" role="group">'+
        [['fr',s?'French':'français'],['en',s?'English':'anglais']].map(function(x){return '<button data-l="'+x[0]+'" class="'+(l===x[0]?'on':'')+'" aria-pressed="'+(l===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'},
    // rappel quand la langue se choisit encore sur Etsy
    rappel:function(p,f){
      if(f==='amz'||p.amz)return '';
      var id=LG.id(p,f),own=(f!=='imp'&&p.pen)||(f==='pdf'&&(p.pden||(lettre(p)&&p.en_)));
      if(own)return '';
      var en=LG.get()==='en',s=site()==='en',menu=f==='imp'||p.pl||p.q||(f==='papier'&&!p.livre);
      var n=s?(en?'English':'French'):(en?'anglais':'français');
      return '<p class="lg-n">'+(menu?(s?'On Etsy, select “'+n+'” in the language menu.':'Sur Etsy, sélectionnez « '+n+' » dans le menu Langue.'):(s?'On Etsy, write “'+n+'” with your order details.':'Sur Etsy, indiquez « '+n+' » avec votre commande.'))+'</p>'},
    // les textes « ce que vous recevez » dans la langue choisie
    txt:function(a){var en=LG.get()==='en',s=site()==='en';
      return a.map(function(x){
        if(!s){
          x=x.replace(/^En français \(version anglaise disponible aussi\)$/,en?'En anglais':'En français');
          x=x.replace(/En français ou en anglais(, au choix)?/,en?'En anglais':'En français').replace(/, aussi en anglais/,en?', en anglais':', en français');
          if(en)x=x.replace(/(en PDF|format A4), en français/,'$1, en anglais').replace('Les planches A4 (4 cartes','Les planches A4 et format US (4 cartes').replace('un fichier A6 pour','un fichier 4 x 6 pouces pour');
        }else{
          x=x.replace(/^In English \([^)]*French[^)]*\)$/,en?'In English':'In French');
          x=x.replace(/In (English or in French|French or in English|English or French)(, your choice)?/,en?'In English':'In French').replace(/, also in (English|French)/,en?', in English':', in French');
          if(!en)x=x.replace(/(as a PDF|PDF book), in English/,'$1, in French').replace('US Letter and A4 sheets','A4 sheets').replace('a 4x6 print shop file','an A6 print shop file');
        }
        return x})}
  };
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.lgs button');if(!b)return;
    pick=b.dataset.l;window.LGchange&&window.LGchange();
    var u=new URLSearchParams(location.search);u.set('l',pick);if(u.get('f')==='en_')u.set('f','pdf');history.replaceState(null,'','?'+u);
    var n=document.querySelector('.lgs button[data-l="'+pick+'"]');n&&n.focus({preventScroll:true})});
})();

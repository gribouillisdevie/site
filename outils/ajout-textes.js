// Ajoute aux pages produits existantes (ex. bebe.html) les textes détaillés de outils/textes-produits.js,
// les données produit pour Google, et une description sur chaque photo.
// Modifie les pages en place, sans rien changer d'autre. On peut le relancer : il remplace son propre bloc.
//   node outils/ajout-textes.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://gribouillisdevie.fr';
const TEXTES = require('./textes-produits.js');

const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['etsy-data.js', 'catalog.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const { P } = ctx.window;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const num = x => parseFloat(String(x).replace(',', '.'));
const between = (s, a, b) => new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?' + b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\n?', 'g');

const CSS = `<style id="plus-css">
  .plus{max-width:760px;margin:60px auto 10px;color:#3d3a37}
  .plus h2{font-family:'Playwrite FR Trad',cursive;font-weight:300;font-size:clamp(1.2rem,2.4vw,1.6rem);line-height:1.8;margin:34px 0 10px}
  .plus p,.plus li{font-size:.98rem;line-height:1.7}
  .plus ul,.plus ol{padding-left:20px}.plus li{margin:5px 0}
  .plus dt{font-weight:600;margin-top:14px}.plus dd{margin:4px 0 0;color:#6f6862}
  html[lang=en] .plus{display:none}
</style>`;

let n = 0;
for (const [slug, tx] of Object.entries(TEXTES)) {
  const file = path.join(ROOT, `${slug}.html`);
  const p = P.find(x => x.slug === slug);
  if (!p || !fs.existsSync(file)) throw new Error('Produit ou page introuvable : ' + slug);
  let html = fs.readFileSync(file, 'utf8');

  // On retire ce que ce script a pu ajouter avant.
  html = html.replace(between(html, '<!--plus-->', '<!--/plus-->'), '').replace(/<style id="plus-css">[\s\S]*?<\/style>\n?/, '');

  const url = `${SITE}/${slug}.html`;
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const img = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];

  const prix = [p.prix, p.pimp, p.pp, p.pd].filter(Boolean).map(num);
  if (!prix.length) prix.push(24, 10);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: cap(p.fr), description: desc.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&'), url,
    brand: { '@type': 'Brand', name: 'Gribouillis de vie' },
    offers: { '@type': 'AggregateOffer', priceCurrency: 'EUR', lowPrice: Math.min(...prix).toFixed(2), highPrice: Math.max(...prix).toFixed(2), offerCount: prix.length, availability: 'https://schema.org/InStock' }
  };
  if (img) ld.image = img.replace(/&amp;/g, '&');
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: tx.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) };
  const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
  const head = `<!--plus--><script type="application/ld+json">${json(ld)}</script>\n<script type="application/ld+json">${json(faq)}</script>\n${CSS}<!--/plus-->\n`;

  const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
  const section = `<!--plus--><section class="plus" lang="fr">
    <h2>en détail</h2>
    ${tx.intro.map(x => `<p>${esc(x)}</p>`).join('\n    ')}
    <h2>ce que vous recevez</h2>
    <ul>${li(tx.contenu)}</ul>
    <h2>comment ça marche</h2>
    <ol>${li(tx.usage)}</ol>
    <h2>vos questions</h2>
    <dl>${tx.faq.map(([q, r]) => `<dt>${esc(q)}</dt><dd>${esc(r)}</dd>`).join('')}</dl>
  </section><!--/plus-->\n`;

  if (html.split('</head>').length !== 2 || html.split('</div></main>').length !== 2) throw new Error('Structure inattendue : ' + slug);
  html = html.replace('</head>', head + '</head>').replace('</div></main>', section + '</div></main>');

  // Une description sur chaque photo de la galerie.
  html = html.replace("`<img src=\"${etsyImg(m,'340x270')}\" alt=\"\" loading=\"lazy\">`", "`<img src=\"${etsyImg(m,'340x270')}\" alt=\"${tt(p)} · photo ${i+1}\" loading=\"lazy\">`")
             .replace("document.getElementById('mw').innerHTML=media(d[1][idx]);", "document.getElementById('mw').innerHTML=media(d[1][idx],en?p.en:p.fr);");

  // Titre choisi pour Google (sinon raccourci quand il dépasse ce que Google affiche).
  if (tx.titre) html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(tx.titre)} | Gribouillis de vie</title>`);
  else html = html.replace(/<title>([^<]*)<\/title>/, (m, t) => {
    if (t.length <= 66) return m;
    const court = t.replace(/ · [^·|]*\| Gribouillis de vie$/, ' | Gribouillis de vie');
    return `<title>${court.length < t.length ? court : t}</title>`;
  });

  fs.writeFileSync(file, html);
  n++;
}
console.log(`${n} pages complétées.`);

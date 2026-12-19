// Génère une vraie page par produit (ex. bebe.html) à partir de outils/modele-produit.html,
// pour que Google voie un titre, une description et une adresse officielle propres à chaque produit.
// À relancer après chaque modification du catalogue :  node outils/pages-produits.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://gribouillisdevie.fr';
const today = new Date().toISOString().slice(0, 10);

const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['etsy-data.js', 'catalog.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const { P, CATS, ETSY, etsyImg } = ctx.window;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const strip = s => String(s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

const tpl = fs.readFileSync(path.join(__dirname, 'modele-produit.html'), 'utf8');
const urls = [`${SITE}/`];

for (const p of P) {
  const lettre = p.cat === 'lettres';
  const c = CATS.find(x => x.id === p.cat), s = c.subs && c.subs.find(x => x.id === p.sub);
  const url = `${SITE}/${p.slug}.html`;
  const genre = p.genre ? p.genre : p.ouv ? 'lettres à imprimer avec enveloppes' : p.pl ? 'lot de cartes étapes imprimées' : p.q ? 'jeu de cartes à questions' : p.sub === 'chasse' ? 'chasse au trésor à imprimer' : p.lot ? 'coffret affiches et cartes à imprimer' : p.cartes ? 'cartes étapes à imprimer' : p.livre ? "livre d'énigmes à imprimer" : lettre ? 'lettres à écrire' : (p.cat === 'voyage' ? 'affiche voyage' : 'affiche personnalisée');
  const title = `${cap(p.fr)} · ${genre} | Gribouillis de vie`;
  const suite = p.suite ? p.suite : p.ouv ? `20 lettres en PDF à imprimer (${p.prix} €), avec enveloppes et étiquettes, aussi en anglais.` : p.pl ? `Lot de cartes A6 imprimées (${p.prix} €), en français ou en anglais, livraison offerte en France.` : p.q ? `Jeu de 105 cartes imprimé en France (${p.prix} €), en français ou en anglais, livraison offerte en France.` : p.imp ? `Jeu de cartes A6 imprimé (${p.pimp} €), livraison offerte en France, ou PDF à imprimer (${p.prix} €), aussi en anglais.` : p.sub === 'chasse' ? `Jeu PDF à imprimer (${p.prix} €), versions 4-7 et 7-10 ans incluses, aussi en anglais.` : p.lot ? `Coffret PDF personnalisé (${p.prix} €), en français ou en anglais.` : p.cartes ? `Jeu de cartes A6 en PDF à imprimer (${p.prix} €), aussi en anglais.` : p.livre ? `Livre PDF à imprimer (${p.prix} €), solutions incluses.` : lettre
    ? `Lettres imprimées livrées en France (${p.pp} €) ou PDF à imprimer (${p.pd} €).`
    : 'Affiche A3 imprimée, livraison offerte en France (24 €), ou PDF à imprimer (10 €).';
  const desc = `${strip(p.dfr)} ${suite}`;
  const d = ETSY[p.papier] || ETSY[p.pdf];
  const img = d && d[1] && d[1][0] ? etsyImg(d[1][0], '794xN') : '';
  const img0 = img && !/^https?:/.test(img) ? `${SITE}/${img}` : img;
  const lead = (ETSY[p.papier] && ETSY[p.papier][0]) || p.dfr;

  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="product">`,
    `<meta property="og:site_name" content="Gribouillis de vie">`,
    `<meta property="og:title" content="${esc(cap(p.fr))}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url}">`,
    img0 ? `<meta property="og:image" content="${esc(img0)}">` : ''
  ].filter(Boolean).join('\n');

  // Contenu visible tout de suite (Google le lit sans attendre le script) ; le script le remplace ensuite.
  const statique = `<div class="info"><p class="tag">${esc(c.fr)}${s ? ' · ' + esc(s.fr) : ''}</p><h1>${esc(p.fr)}</h1><p class="lead">${esc(strip(lead))}</p></div>`;

  let html = tpl
    .replace('<title>Gribouillis de vie</title>', head)
    .replace('<div class="pgrid" id="pg"></div>', `<div class="pgrid" id="pg">${statique}</div>`)
    .replace("const slug=new URLSearchParams(location.search).get('p');", `const slug='${p.slug}';`)
    .replace("history.replaceState(null,'','?p='+p.slug+'&f='+fmt)", "history.replaceState(null,'','?f='+fmt)")

  if (p.cat === 'livres' && p.sub !== 'chasse') {
    const enq = `<section class="enq" id="enquete">
    <span class="badge" data-fr="mini-enquête à résoudre" data-en="mini mystery to solve">mini-enquête à résoudre</span>
    <h2 data-fr="qui a mangé le dernier biscuit ?" data-en="who ate the last cookie?">qui a mangé le dernier biscuit ?</h2>
    <p class="clue" data-fr="Indice d'Inspecteur Gribouille : le coupable a des miettes sur <b>tous ses bras</b>… et il en a beaucoup ! Clique sur le suspect." data-en="Inspector Gribouille's clue: the culprit has crumbs on <b>all of its arms</b>… and it has lots of them! Tap the suspect.">Indice d'Inspecteur Gribouille : le coupable a des miettes sur <b>tous ses bras</b>… et il en a beaucoup ! Clique sur le suspect.</p>
    <div class="sus">
      <button data-s="ok" style="background:#dfe0cb"><img src="img/i-poulpe.png" alt=""><span data-fr="le poulpe" data-en="the octopus">le poulpe</span></button>
      <button data-s="no" style="background:#efe2cc"><img src="img/i-lune.png" alt=""><span data-fr="la lune" data-en="the moon">la lune</span></button>
      <button data-s="no" style="background:#f3e4d6"><img src="img/i-soleil.png" alt=""><span data-fr="le soleil" data-en="the sun">le soleil</span></button>
    </div>
    <p class="ans" id="enq-ans" data-fr="Alors, inspecteur ? Qui est le coupable ?" data-en="So, inspector? Who is the culprit?">Alors, inspecteur ? Qui est le coupable ?</p>
    <script>document.querySelector('.sus').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;document.querySelectorAll('.sus button').forEach(function(x){x.classList.toggle('pick',x===b)});var en=document.documentElement.lang==='en',a=document.getElementById('enq-ans');a.textContent=b.dataset.s==='ok'?(en?'Well done, inspector! Eight arms, eight times more crumbs. The book is full of mysteries like this one.':'Bravo, inspecteur ! Huit bras, huit fois plus de miettes. Le livre contient plein d\\'autres enquêtes comme celle-ci.'):(en?'Not at all! Look closely: who has the most arms?':'Pas du tout ! Regarde bien : qui a le plus de bras ?')});</script>
  </section>`;
    html = html.replace('</div></main>', enq + '\n</div></main>');
  }
  if (!html.includes(`const slug='${p.slug}'`) || !html.includes('rel="canonical"')) throw new Error('Modèle modele-produit.html inattendu pour ' + p.slug);
  fs.writeFileSync(path.join(ROOT, `${p.slug}.html`), html);
  urls.push(url);
}

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');
console.log(`${P.length} pages produits créées, sitemap mis à jour.`);

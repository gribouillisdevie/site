window.__upd = async (k, pdfs) => {
  const S = ms => new Promise(r => setTimeout(r, ms));
  const B = 'https://gribouillisdevie.fr/tmp-9b41e7d2/';
  const clk = el => { const b = el.shadowRoot?.querySelector('button') || el; b.click(); };
  const log = [];
  let n = 0;
  while (document.querySelectorAll('[data-testid=image-delete-button]').length && n < 30) { clk(document.querySelector('[data-testid=image-delete-button]')); n++; await S(500); }
  log.push('del ' + n);
  const names = [k + '_1.jpg', k + '_s1.jpg', k + '_s2.jpg', k + '_2.jpg', 'verso_s.jpg', k + '_3.jpg', k + '_4.jpg'];
  const files = [];
  for (const nm of names) { const b = await (await fetch(B + nm, { cache: 'no-store' })).blob(); files.push(new File([b], 'cartes_etapes_' + nm, { type: 'image/jpeg' })); }
  let dt = new DataTransfer(); files.forEach(f => dt.items.add(f));
  let inp = document.querySelector('input[name=listing-media-upload]') || document.querySelector('#field-listingImages input[type=file]');
  inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
  log.push('photos ' + files.length);
  for (const r of document.querySelectorAll('[data-testid=digital_file_action_remove]')) { clk(r); await S(500); }
  const pf = [];
  for (const nm of pdfs) { const b = await (await fetch(B + nm, { cache: 'no-store' })).blob(); pf.push(new File([b], nm, { type: 'application/pdf' })); }
  dt = new DataTransfer(); pf.forEach(f => dt.items.add(f));
  inp = document.querySelector('#field-digitalFiles input[type=file]');
  inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
  log.push('pdfs ' + pf.map(f => f.size).join(','));
  return log;
};
'ok'

window.__fill = async (D) => {
  const S = ms => new Promise(r => setTimeout(r, ms));
  const log = [];
  const setv = (el, v) => {
    const p = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(p, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  };
  const clk = el => { const b = el.shadowRoot?.querySelector('button') || el; b.click(); };
  if (!D.skipPhotos) {
  // video
  for (const v of document.querySelectorAll('[data-testid=video-delete-button]')) { clk(v); await S(800); }
  // photos
  let n = 0;
  while (document.querySelectorAll('[data-testid=image-delete-button]').length && n < 30) { clk(document.querySelector('[data-testid=image-delete-button]')); n++; await S(500); }
  log.push('photos deleted ' + n);
  const files = [];
  for (const u of D.photos) { const b = await (await fetch(u, { cache: 'no-store' })).blob(); files.push(new File([b], u.split('/').pop(), { type: 'image/jpeg' })); }
  const dt = new DataTransfer(); files.forEach(f => dt.items.add(f));
  const inp = document.querySelector('input[name=listing-media-upload]') || document.querySelector('#field-listingImages input[type=file]'); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
  log.push('photos uploaded ' + files.length);
  }
  // digital files
  if (!D.keepFiles) for (const r of document.querySelectorAll('[data-testid=digital_file_action_remove]')) { clk(r); await S(600); }
  log.push('files left ' + document.querySelectorAll('[data-testid=digital_file_action_remove]').length);
  setv(document.getElementById('listing-title-input'), D.title);
  setv(document.getElementById('listing-description-textarea'), D.desc);
  setv(document.getElementById('listing-price-input'), D.price);
  // translations clear
  for (const id of ['field-translations-0.title-input', 'listing-en-US-translation-description-textarea']) { const e = document.getElementById(id); if (e) setv(e, ''); }
  // section
  const sec = document.getElementById('shop-section-select');
  const opt = [...sec.options].find(o => o.text === D.section); if (opt) { sec.value = opt.value; sec.dispatchEvent(new Event('change', { bubbles: true })); }
  // tags: remove all main tags
  const tagInp = document.getElementById('listing-tags-input');
  const box = tagInp.closest('div[class]').parentElement.parentElement;
  let removed = 0;
  for (let i = 0; i < 20; i++) {
    const rm = [...document.querySelectorAll('button')].find(b => /^Supprimer le tag|Supprimer.*tag/i.test(b.getAttribute('aria-label') || '') && !b.closest('[id*=translation]'));
    if (!rm) break; rm.click(); removed++; await S(250);
  }
  log.push('tags removed ' + removed);
  for (const t of D.tags) {
    tagInp.focus(); setv(tagInp, t); await S(150);
    tagInp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })); await S(300);
  }
  log.push('tags now ' + document.body.innerText.match(/Les 13 ont été utilisés|Il en reste \d+/g));
  return log;
};
'ok'

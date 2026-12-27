// Conteúdo editável: o mesmo mapa serve o site e o editor.
(function () {
  const SKIP = 'script,style,noscript,svg,select,textarea,figcaption,#admin,#idioma,#aparencia,#pesquisa,.mg-t,.tabbar,.ms-l';
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  function scan(doc) {
    const texts = [], photos = [], seen = {};
    const uniq = (k) => (seen[k] = (seen[k] || 0) + 1, k + ':' + seen[k]);
    const where = (el) => el.closest('section')?.id || 'inicio';
    doc.body.querySelectorAll('*').forEach((el) => {
      if (el.closest(SKIP)) return;
      [...el.childNodes].filter((n) => n.nodeType === 3).forEach((n, i) => {
        const text = n.nodeValue.trim();
        if (/[\p{L}\p{N}]/u.test(text)) texts.push({ key: uniq('t:' + where(el) + ':' + hash(text)), el, i, text, section: where(el) });
      });
    });
    doc.body.querySelectorAll('img[src^="assets/"]').forEach((img) => {
      if (img.closest('header,#admin')) return;
      const src = img.getAttribute('src');
      const cap = img.closest('figure')?.querySelector('figcaption') || null;
      photos.push({ key: uniq('p:' + src), img, cap, src, section: where(img), caption: cap ? cap.textContent.trim() : img.alt });
    });
    return { texts, photos };
  }
  function apply(map, data) {
    map.texts.forEach((t) => {
      if (typeof data[t.key] !== 'string') return;
      const node = [...t.el.childNodes].filter((n) => n.nodeType === 3)[t.i];
      if (!node) return;
      t.el.removeAttribute('data-i18n');
      node.nodeValue = data[t.key];
    });
    map.photos.forEach((p) => {
      const v = data[p.key];
      if (!v) return;
      if (v.src) p.img.src = v.src;
      if (typeof v.caption === 'string') {
        p.img.alt = v.caption;
        if (p.cap) { p.cap.removeAttribute('data-i18n'); p.cap.textContent = v.caption; }
      }
      if (v.hidden) (p.img.closest('figure') || p.img).style.display = 'none';
    });
    const box = document.querySelector('#obras figure')?.parentElement;
    if (box) Object.keys(data).filter((k) => k.startsWith('new:')).sort().forEach((k) => {
      const f = box.querySelector('figure').cloneNode(true);
      f.style.display = '';
      const img = f.querySelector('img');
      img.removeAttribute('srcset');
      img.src = data[k].src;
      img.alt = data[k].caption;
      const cap = f.querySelector('figcaption');
      if (cap) cap.textContent = data[k].caption;
      const b = f.querySelector('.photo-open');
      if (b) { b.setAttribute('aria-label', 'Abrir fotografia: ' + data[k].caption); b.onclick = () => box.querySelector('.photo-open').onclick?.call(b); }
      box.append(f);
    });
    const c = data.contactos;
    if (c) {
      if (c.whatsapp) window.PACONS_WA = c.whatsapp;
      document.querySelectorAll('a[href]').forEach((a) => {
        let h = a.getAttribute('href');
        if (c.whatsapp) h = h.replace('wa.me/244928315304', 'wa.me/' + c.whatsapp);
        if (c.telefone) h = h.replace('tel:+244928315304', 'tel:' + c.telefone.replace(/[^+\d]/g, ''));
        if (c.email) h = h.replace('mailto:pacons@pacons.online', 'mailto:' + c.email);
        a.setAttribute('href', h);
      });
    }
  }
  window.CMS = { scan, apply };
  if (!document.documentElement.hasAttribute('data-editor')) {
    const map = scan(document);
    fetch('/api/content').then((r) => r.ok ? r.json() : {}).then((d) => apply(map, d)).catch(() => {});
  }
})();

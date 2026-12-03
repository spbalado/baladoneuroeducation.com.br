/* Site language (British English, Brazilian Portuguese, Spanish from Spain, French from France).
   The app is written in English; when another language is chosen, every text shown on screen is
   translated on the fly from the dictionaries in i18n-pt.js, i18n-es.js and i18n-fr.js (window.DDP_I18N).
   PDF reports keep their own language choice and are never touched here (#print). */
(function(){
  const KEY = 'ddp.lang';
  const norm = s => s.replace(/\s+/g, ' ').trim();
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) || ''; } catch(e) {}
  if (!['en', 'pt', 'es', 'fr'].includes(lang)) lang = 'en';  // English is the default; the flags change it
  const miss = new Set(), missHtml = new Set();
  const VER = ((document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/)) || [])[1] || '';
  const loading = {};
  // dictionaries are loaded only when a language other than English is chosen
  function load(l){
    if (l === 'en' || (window.DDP_I18N || {})[l]) return Promise.resolve();
    return loading[l] = loading[l] || new Promise(res => { const sc = document.createElement('script'); sc.src = 'i18n-' + l + '.js' + (VER ? '?v=' + VER : ''); sc.onload = sc.onerror = () => res(); document.head.appendChild(sc); });
  }
  const dict = () => (window.DDP_I18N || {})[lang] || null;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT', 'CODE']);
  const INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'A', 'BR', 'SPAN', 'SMALL', 'U', 'SUP', 'SUB']);
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function t(s, depth){
    const D = dict(); if (!D) return null;
    const k = norm(s); if (!k) return null;
    if (has(D.exact, k)) return D.exact[k];
    if (!/[A-Za-z]{2}/.test(k)) return k;
    for (const [re, rep] of D.re) { re.lastIndex = 0; if (re.test(k)) return k.replace(re, rep); }
    if (depth === -1 || (depth || 0) > 3) return null;  // -1: HTML lookup, exact matches only
    const d = (depth || 0) + 1;
    // leading/trailing symbols (emoji, ›, :, →, brackets) around a known text
    const m = k.match(/^([^A-Za-zÀ-ÿ\d]*)(.*?)([\s›:…→.,)(·]*)$/);
    if (m && (m[1] || m[3]) && m[2]){
      for (const [a, b, c] of [[m[1], m[2] + m[3], ''], [m[1], m[2], m[3]]]) { if (!a && !c) continue; const r = t(b, d); if (r != null) return a + r + c; }
    }
    // "a · b · c" and "a, b, c": translate each part
    for (const sep of [' · ', ' — ', ', ']){
      if (!k.includes(sep)) continue;
      const parts = k.split(sep), out = parts.map(p => t(p, d));
      if (sep === ', ' ? out.every(x => x != null) : out.some((x, i) => x != null && x !== parts[i])) return out.map((x, i) => x ?? parts[i]).join(sep);
    }
    return null;
  }
  const hasLetters = s => /[A-Za-z]{2}/.test(s);
  function textNode(n){
    const v = n.nodeValue; if (!hasLetters(v)) return;
    const r = t(v);
    if (r == null){ miss.add(norm(v)); return; }
    const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    n.nodeValue = lead + r + trail;
  }
  function inlineOnly(el){
    let any = false;
    for (const c of el.querySelectorAll('*')) { if (!INLINE.has(c.tagName) || c.querySelector('svg,img')) return false; any = true; }
    return any;
  }
  function walk(el){
    if (el.nodeType === 3) return textNode(el);
    if (el.nodeType !== 1 || SKIP.has(el.tagName) || el.id === 'print' || el.hasAttribute('data-noi18n') || el.isContentEditable) return;
    ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && hasLetters(v)) { const r = t(v); if (r != null) el.setAttribute(a, r); else miss.add(norm(v)); } });
    if (el.tagName === 'INPUT' && /^(button|submit)$/i.test(el.type) && el.value){ const r = t(el.value); if (r != null) el.value = r; }
    if (el.children.length && el.children.length < 12 && [...el.childNodes].some(n => n.nodeType === 3 && hasLetters(n.nodeValue)) && inlineOnly(el)){
      const r = t(el.innerHTML, -1);
      if (r != null){ el.innerHTML = r; return; }
      missHtml.add(norm(el.innerHTML));
    }
    for (const c of [...el.childNodes]) walk(c);
  }
  function apply(root){ if (lang === 'en' || !dict()) return; walk(root || document.body); }
  let obs = null;
  function start(){
    if (lang !== 'en' && !dict()) return load(lang).then(() => { if (dict()) { start(); document.dispatchEvent(new Event('i18n-ready')); } });
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es-ES' : lang === 'fr' ? 'fr-FR' : 'en-GB';
    if (obs) obs.disconnect();
    if (lang === 'en') return;
    apply(document.body);
    obs = new MutationObserver(recs => {
      for (const r of recs){
        if (r.target.closest && r.target.closest('#print,[data-noi18n]')) continue;
        r.addedNodes.forEach(n => { if (n.isConnected) walk(n); });
      }
      obs.takeRecords();  // ignore the changes made by the translation itself
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.I18N = {
    get lang(){ return lang; },
    set(l){ lang = l; try { localStorage.setItem(KEY, l); } catch(e) {} return load(l).then(() => start()); },
    t: s => t(s) ?? s,
    tr: s => t(s),
    // translate into another language than the one on screen (used by the PDF reports)
    tin(l, s){ if (l === 'en' || !(window.DDP_I18N || {})[l]) return null; const prev = lang; lang = l; try { return t(s); } finally { lang = prev; } },
    load,
    apply, start, miss, missHtml
  };
})();

/* DDP Screening — Development Driven Planning by Dr Suellen Balado
   Mobile web app. All records are stored on this device (localStorage). */
(function(){
'use strict';

/* ---------- Settings you can edit ---------- */
const CONFIG = {
  whatsapp: '5521999864676', // e.g. '5521999999999' (country + area code + number, digits only)
  email: '',               // e.g. 'contact@baladoneuroeducation.com.br'
  instagram: 'suellenbalado.educacaobilingue',
  // Books by Dr Suellen Balado (home page carousel). cover: optional image path, e.g. 'books/interaction-protocol.jpg'
  books: [
    { title: 'Interaction Protocol', sub: 'For Teachers', url: 'https://a.co/d/0clwl5Z4', cover: 'books/interaction-protocol.jpg', tone: 'pink',
      text: 'How adults talk, play and respond shapes how children develop language. Clear, practical interaction strategies for the classroom.' },
    { title: 'Development Driven Planning', sub: 'Structures, Practices, and Planning for Language and Communication Development in Multilingual Early Childhood Education', url: 'https://a.co/d/0bI3dJw9', cover: 'books/pocket-guide-didactics.jpg', tone: 'navy',
      text: 'How you set up your environments, routines, timing and didactic decisions will promote an amazing learning environment or a terrible one. DDP is more than a set of rubrics, it\'s best practices.' },
    { title: 'Bloom, My Brain Buddy', sub: 'Color, Breathe & Care', url: 'https://www.amazon.com.br/dp/B0HTRYV4XP', cover: 'resources/Bloom-My-Brain-Buddy.jpg', tone: 'pink', pdf: 'Bloom-My-Brain-Buddy',
      tags: ['Bilingual book', 'Family support'],
      text: 'A social-emotional coloring book for little brains that feel, calm and care. Every page has tips on how the family can help with the activity.' },
  ],
  linkedin: 'https://www.linkedin.com/in/suellen-balado',
  waChannel: 'https://whatsapp.com/channel/0029VbAhZ2I2P59d1jZzqt2E',
  // Articles by Dr Suellen Balado on LinkedIn (About page carousel)
  // printed books: Amazon link when it is live (preferred), otherwise the UiClap store
  printed: {
    'Color-Talk-1-First-Words': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232419/' },
    'Color-Talk-2-My-Day': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232418/' },
    'Color-Talk-3-Story-Time': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232417/' },
    'Play-Observe-1-Pre-Nursery': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232439/' },
    'Play-Observe-2-Nursery': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232438/' },
    'Play-Observe-3-PreK': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232437/' },
    'Play-Observe-4-Kinder': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232436/' },
    'Play-Observe-5-Grade-1': { amazon: '', store: 'https://loja.uiclap.com/titulo/ua232433/' },
  },
  articles: [
    { title: "Neuroscience + Didactics + Bilingual Education", sub: "Why Are There Still So Few Specialists at This Intersection?", url: "https://www.linkedin.com/pulse/neuroscience-didactics-bilingual-education-why-still-so-balado-fg7zf" },
    { title: "How Nerd Culture Helped Make Childhood Bilingualism Popular", sub: "", url: "https://www.linkedin.com/pulse/how-nerd-culture-helped-make-childhood-bilingualism-popular-balado-6i8mf" },
    { title: "CREATING SECURE ATTACHMENT IN EARLY CHILDHOOD EDUCATION WITH NEUROSCIENCE", sub: "", url: "https://www.linkedin.com/pulse/creating-secure-attachment-early-childhood-education-suellen-balado-ubccf" },
    { title: "Bilingualism Beyond English", sub: "Monolingual Ideologies and their Impact on Early Childhood Pedagogy", url: "https://www.linkedin.com/pulse/bilingualism-beyond-english-monolingual-ideologies-impact-balado-g4qcf" },
    { title: "Progressive Storytelling, Language, And Identity In Bilingual Early Childhood Education", sub: "", url: "https://www.linkedin.com/pulse/progressive-storytelling-language-identity-bilingual-early-balado-a0tvf" },
    { title: "Adaptation Period is not a week", sub: "", url: "https://www.linkedin.com/pulse/adaptation-period-week-suellen-balado-evxff" },
    { title: "Pedagogical Advances And Cultural Connection In Bilingual Education", sub: "", url: "https://www.linkedin.com/pulse/pedagogical-advances-cultural-connection-bilingual-education-balado-skqsf" },
    { title: "The Myth Of The “Perfect Pedagogy”", sub: "Culture And Oral Tradition In Early Childhood Education", url: "https://www.linkedin.com/pulse/myth-perfect-pedagogy-culture-oral-tradition-early-childhood-balado-vg0pf" },
    { title: "Mapping Play to Learning", sub: "", url: "https://www.linkedin.com/pulse/mapping-play-learning-suellen-balado-gumuf" },
    { title: "Development-Driven Planning in the PYP Early Years Framework", sub: "A Bilingual Perspective on Language, Cognition, and Pedagogical Practice", url: "https://www.linkedin.com/pulse/development-driven-planning-pyp-early-years-framework-suellen-balado-otcef" },
    { title: "Graphism, Cognitive Development, and Language Learning in Early Childhood", sub: "", url: "https://www.linkedin.com/pulse/graphism-cognitive-development-language-learning-early-suellen-balado-b9vkf" },
    { title: "Drawing Together", sub: "A Psychomotor and Socio-Constructivist Analysis of Group Art in the Early Years Through the Lens of the PYP", url: "https://www.linkedin.com/pulse/drawing-together-psychomotor-socio-constructivist-analysis-balado-nrrkf" },
    { title: "Wake the Brain!", sub: "", url: "https://www.linkedin.com/pulse/wake-brain-suellen-balado-fpdzf" },
    { title: "Progressive Storytelling as a Scaffold for Language and Cognitive Development in Bilingual Early Childhood Classrooms", sub: "", url: "https://www.linkedin.com/pulse/progressive-storytelling-scaffold-language-cognitive-bilingual-zyfnf" },
    { title: "Supporting Early Childhood Bilingual Teachers Through the Building Blocks of Language and the Interaction Protocol", sub: "", url: "https://www.linkedin.com/pulse/supporting-early-childhood-bilingual-teachers-through-suellen-balado-ctihf" },
    { title: "Picture Books as Planning Tools in PYP Early Childhood Education", sub: "A Bilingual, Play-Based Approach to Inquiry Learning", url: "https://www.linkedin.com/pulse/picture-books-planning-tools-pyp-early-childhood-education-balado-ugawf" },
    { title: "Interaction Protocol: How does Intentional Interaction works?", sub: "", url: "https://www.linkedin.com/pulse/interaction-protocol-how-does-intentional-works-suellen-balado-qgynf" },
    { title: "The Interaction Protocol", sub: "A Pathway to Language Development through Connection and Intention", url: "https://www.linkedin.com/pulse/interaction-protocol-pathway-language-development-through-balado-nzpxf" },
    { title: "The Building Blocks of Language", sub: "A Developmental Theory for Early Childhood Language and Second Language Acquisition", url: "https://www.linkedin.com/pulse/building-blocks-language-developmental-theory-early-childhood-balado-j2fjf" },
    { title: "The Building Blocks of Language and the Interaction Protocol", sub: "How Hands-On Activities Support Language Development in Early Childhood", url: "https://www.linkedin.com/pulse/building-blocks-language-interaction-protocol-how-hands-on-balado-cnh4f" },
    { title: "Protocolo de Interação", sub: "Linguagem e Comunicação Bilíngue (Resumo da Tese)", url: "https://www.linkedin.com/pulse/resumo-protocolo-de-intera%C3%A7%C3%A3o-linguagem-e-comunica%C3%A7%C3%A3o-suellen-balado-gdauf" },
  ],
  courseUrl: 'https://eduspark.world/courses/neurodidactics-for-early-childhood-education-development-driven-planning-data-informed-instruction', // DDP online course on Eduspark
  // PayPal subscriptions: client ID (public) and the plan ID of each paid plan ('' = not set up yet)
  paypal: { clientId: 'BAAycFMnPuIP5Q2NrB676okg88UjPH3fGSlyK6XkNzkb-wm1tFlidIB2u1D6zoe34OdLEk9H6MO9C1eHY0',
    plans: { basic: 'P-59L59428JH5031637NMHO4TQ', pro: 'P-6PS64378N8569080XNMHO7MQ', plus: '' } },
  supabaseUrl: 'https://ocvonhpzqdjlayrywfak.supabase.co',
  supabaseKey: 'sb_publishable_1hkodeV8gWiM_L2oWX-hoA_fvTBEG5F'   // publishable key (safe to be public)
};

const D = window.DDP, AREAS = D.areas, LV = D.levels;
const SET = Object.fromEntries(D.sets.map(s => [s.id, s]));
const FULL_NAME = 'Development Driven Planning — Diagnosis Screening by Dr Suellen Balado';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const todayISO = () => new Date().toISOString().slice(0, 10);
/* Print language for PDF reports: 'en', 'pt' (Brazilian Portuguese) or 'es' (Spanish, Spain). The app screens stay in English. */
let PL = 'en';
const L = (en, pt, es, fr) => PL === 'pt' ? pt : PL === 'es' ? (es ?? en) : PL === 'fr' ? (fr ?? I18N.tin('fr', en) ?? en) : en;
const PT = () => (PL === 'es' ? window.DDP_ES : PL === 'fr' ? window.DDP_FR : window.DDP_PT) || { levels: [], areas: {} };
const loc = a => PL !== 'en' && PT().areas[a.id] ? { ...a, ...PT().areas[a.id] } : a;
const lv = i => PL !== 'en' && PT().levels[i] ? PT().levels[i] : LV[i];
const trStrand = (a, name) => { const i = a.strands.indexOf(name); return i >= 0 ? loc(a).strands[i] : name; };
const setRange = s => L(SET[s].range, SET[s].range.replace('up to', 'até').replace('months', 'meses'), SET[s].range.replace('up to', 'hasta').replace('months', 'meses'), SET[s].range.replace('up to', 'jusqu’à').replace('months', 'mois'));
let PRINTING = false;
const fmtDate = iso => { if (!iso) return ''; const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')); const l = PRINTING ? PL : (window.I18N ? I18N.lang : 'en'); return d.toLocaleDateString(l === 'pt' ? 'pt-BR' : l === 'es' ? 'es-ES' : l === 'fr' ? 'fr-FR' : 'en-GB', {day:'numeric', month:'short', year:'numeric'}); };

/* ---------- Storage ---------- */
const KEY = 'ddp.v1';
/* Admin "View as": a sample account for one profile, kept only in this tab; nothing is saved or sent */
const PREVIEW_ROLES = [['family', 'Family'], ['teacher', 'Teacher'], ['school', 'School'], ['therapist', 'Therapist']];
const PREVIEW = (() => { try { return sessionStorage.getItem('ddp.preview'); } catch(e) { return null; } })();
let S = load();
function load(){
  if (PREVIEW){ try { const x = JSON.parse(sessionStorage.getItem('ddp.preview.state')); if (x && x.children) return x; } catch(e) {} return previewState(PREVIEW); }
  try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.children) return x; } catch(e) {}
  return { role: null, name: '', children: [], classes: [], created: todayISO() };
}
function save(opts){ if (PREVIEW){ try { sessionStorage.setItem('ddp.preview.state', JSON.stringify(S)); } catch(e) {} return; }
  if (!(opts && opts.fromSync)) S.updatedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) { toast('Could not save on this device'); } if (!(opts && opts.fromSync)) cloudDirty(); }
const markDeleted = id => { S.deleted = S.deleted || []; if (!S.deleted.includes(id)) S.deleted.push(id); };
let VIEWED = null;   // a child report opened from a read-only link (#/view/…), never saved
const child = id => S.children.find(c => c.id === id) || (VIEWED && VIEWED.id === id ? VIEWED : undefined);
const klass = id => S.classes.find(c => c.id === id);

/* ---------- Age & set logic ---------- */
function ageMonths(dob, at){
  const b = new Date(dob + 'T12:00:00'), a = at ? new Date(at + 'T12:00:00') : new Date();
  let m = (a.getFullYear() - b.getFullYear()) * 12 + (a.getMonth() - b.getMonth());
  if (a.getDate() < b.getDate()) m--;
  return Math.max(0, m);
}
const ageLabel = m => L(`${m} months` + (m >= 12 ? ` (${Math.floor(m/12)}y ${m%12}m)` : ''), `${m} meses` + (m >= 12 ? ` (${Math.floor(m/12)}a ${m%12}m)` : ''), `${m} meses` + (m >= 12 ? ` (${Math.floor(m/12)}a ${m%12}m)` : ''), `${m} mois` + (m >= 12 ? ` (${Math.floor(m/12)} a ${m%12} m)` : ''));
// A child moves up when reaching the next set's Emerging marker (overlaps round up)
function suggestSet(m){ return m < 36 ? 'prenursery' : m < 48 ? 'nursery' : m < 60 ? 'prek' : m < 72 ? 'kinder' : 'grade1'; }
function expectedScore(set, m){
  // Markers: age at which each level is expected (Emerging, Developing, Proficient, Advanced)
  const t = SET[set].markers;
  return m < t[1] ? 1 : m < t[2] ? 2 : m < t[3] ? 3 : 4;
}
const GOAL = 3;
/* Families see "step" instead of "session" */
const W = () => S.role === 'family'
  ? { Session:'Step', session:'step', Sessions:'Steps', sessions:'steps', next:'Next step', end:'Finish this step & reassess', notes:'Notes (optional)', saved:'Step saved · next step planned' }
  : { Session:'Session', session:'session', Sessions:'Sessions', sessions:'sessions', next:'Next session', end:'End session & reassess', notes:'Session notes (optional)', saved:'Session saved · next session planned' };
/* Colour scale: 0–1.9 red · 2–2.9 yellow · 3–3.9 green · 4 blue (uses the score as shown, 1 decimal) */
function status(v){
  if (v == null || isNaN(v)) return { k:'grey', t:L('Not assessed', 'Não avaliado', 'No evaluado') };
  const r = Math.round(v * 10) / 10;
  if (r < 2) return { k:'red', t:L('Needs intervention', 'Precisa de intervenção', 'Necesita intervención') };
  if (r < 3) return { k:'yellow', t:L('Needs support', 'Precisa de apoio', 'Necesita apoyo') };
  if (r < 4) return { k:'green', t:L('On target', 'Dentro do esperado', 'Dentro de lo esperado') };
  return { k:'blue', t:L('Advanced', 'Avançado', 'Avanzado') };
}
const COL = { red:'#C8445F', yellow:'#E0A33A', green:'#2F7D5B', blue:'#3A6FB0', grey:'#C9C1B4' };
const isAdv = v => v != null && Math.round(v * 10) / 10 >= 4;
const areaEmoji = { red:'🔴', yellow:'🟡', green:'🟢', blue:'🔵' };
function belowGoalText(p){ const l = AREAS.filter(a => p.scores[a.id] && avg(p.scores[a.id]) < GOAL); return l.length ? l.map(a => areaEmoji[status(avg(p.scores[a.id])).k] + ' ' + a.short).join(', ') : '🟢 No area below goal'; }
const scaleLegend = () => `<div class="row wrap" style="gap:6px;justify-content:center"><span class="chip red"><span class="dot red"></span>0–1.9</span><span class="chip yellow"><span class="dot yellow"></span>2–2.9</span><span class="chip green"><span class="dot green"></span>3–3.9</span><span class="chip blue"><span class="dot blue"></span>4</span></div>`;
const avg = a => { const v = a.filter(x => x); return v.length ? v.reduce((s,x) => s+x, 0) / v.length : null; };
const r1 = v => v == null ? '–' : (Math.round(v*10)/10).toFixed(1);
function mode(vals){
  const v = vals.filter(Boolean); if (!v.length) return null;
  const c = {}; v.forEach(x => c[x] = (c[x]||0) + 1);
  const max = Math.max(...Object.values(c));
  return Math.min(...Object.keys(c).filter(k => c[k] === max).map(Number)); // tie → lower level
}

/* Profile = most recent score for each area (records can cover one area or all six) */
function profile(c, uptoTs){
  const p = {}, when = {};
  (c.records || []).filter(r => uptoTs == null || r.ts <= uptoTs).slice().sort((a,b) => a.date.localeCompare(b.date) || a.ts - b.ts).forEach(r => {
    Object.keys(r.scores).forEach(a => { if (r.scores[a].some(Boolean)) { p[a] = r.scores[a]; when[a] = r.date; } });
  });
  // Current view (no date given): areas fully answered in an unfinished questionnaire already count,
  // so graphs update as soon as an area is complete (individual or whole-class questionnaire).
  const live = [];
  if (uptoTs == null){
    const fullIn = sc => sc && Array.isArray(sc) && sc.length && sc.every(Boolean);
    const drafts = Object.values(c.drafts || {}).sort((x, y) => (x.updated || 0) - (y.updated || 0)).map(d => ({ scores: d.scores, updated: d.updated || 0 }));
    const k = c.classId && typeof klass === 'function' ? klass(c.classId) : null;
    if (k && k.draft && k.draft.scores && k.draft.scores[c.id]) drafts.push({ scores: k.draft.scores[c.id], updated: k.draft.updated || 0 });
    drafts.sort((x, y) => x.updated - y.updated).forEach(d => Object.keys(d.scores || {}).forEach(a => {
      if (fullIn(d.scores[a]) && JSON.stringify(d.scores[a]) !== JSON.stringify(p[a])) { p[a] = d.scores[a]; live.push(a); }
    }));
  }
  return { scores: p, when, live: [...new Set(live)] };
}
const areaAvg = (p, a) => p.scores[a] ? avg(p.scores[a]) : null;
const assessedCount = p => AREAS.filter(a => p.scores[a.id]).length;
function lastDate(c){ const r = (c.records||[]).map(r => r.date).sort(); return r[r.length-1]; }
/* Completed screenings are never overwritten: each one is a record covering all six areas */
function screenings(c){
  // a screening is complete each time all six areas have been rated since the previous one (in one go or across sessions)
  const out = []; let seen = new Set();
  (c.records || []).slice().sort((a, b) => a.ts - b.ts).forEach(r => {
    Object.keys(r.scores).forEach(a => { if (r.scores[a].every(Boolean)) seen.add(a); });
    if (AREAS.every(a => seen.has(a.id))) { out.push(r); seen = new Set(); }
  });
  return out;
}
function progressOf(c, atTs){
  const list = screenings(c); if (list.length < 2) return null;
  let i = atTs != null ? list.findIndex(r => r.ts === atTs) : list.length - 1;
  if (i < 0) i = list.filter(r => r.ts <= atTs).length - 1;
  if (i < 1) return null;
  const cur = list[i], prev = list[i - 1];
  return { prevDate: prev.date, curDate: cur.date, before: profile(c, prev.ts), now: profile(c, atTs != null ? atTs : undefined) };
}
/* Age milestones: every full year and half year (2, 2½, 3, 3½ …). A new screening is due when the child
   reaches a milestone after their last complete screening. */
function addMonthsISO(iso, n){ const d = new Date(iso + 'T12:00:00'), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return d.toISOString().slice(0, 10); }
const yearsLabel = M => `${Math.floor(M / 12)}${M % 12 ? '½' : ''} years`;
function screeningDue(c){
  if (S.role === 'teacher') return null;   // schools and teachers: no re-screen reminders (therapists and families keep them)
  const m = ageMonths(c.dob), M = Math.floor(m / 6) * 6; if (M < 24) return null;
  const last = screenings(c).slice(-1)[0]; if (!last) return null;
  const date = addMonthsISO(c.dob, M);
  if (c.dueOff && c.dueOff >= date) return null;   // reminder dismissed for this milestone
  return last.date < date ? { M, date, label: yearsLabel(M), lastDate: last.date } : null;
}
const dueX = ids => `<button type="button" class="iconbtn" data-duex="${ids.join(',')}" aria-label="Dismiss" title="Dismiss" style="flex:none;align-self:flex-start;width:30px;height:30px;margin:-4px -6px 0 4px;font-size:20px;line-height:1;background:transparent;border:0;color:inherit;opacity:.7">×</button>`;
document.addEventListener('i18n-ready', () => { if (document.querySelector('#view [data-wrapl]')) { const y = scrollY; route(); scrollTo(0, y); } });
document.addEventListener('click', e => { const m = e.target.closest('[data-mentor]'); if (m) { e.preventDefault(); mentorSheet(); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-duex]'); if (!b) return; e.preventDefault(); e.stopPropagation();
  b.dataset.duex.split(',').forEach(id => { const c = S.children.find(x => x.id === id), d = c && screeningDue(c); if (d) c.dueOff = d.date; });
  save(); const y = window.scrollY; route(); window.scrollTo(0, y); toast('Reminder dismissed'); });
const dueChip = c => screeningDue(c) ? `<span class="chip amber">🔔 Re-screen</span>` : '';

/* Class assessments = moments when the class questionnaire was saved */
function classAssessments(k){
  const kids = S.children.filter(c => c.classId === k.id), m = new Map();
  kids.forEach(c => (c.records || []).forEach(r => { if (r.kind === 'class') m.set(r.ts, r.date); }));
  return [...m.entries()].sort((a, b) => a[0] - b[0]).map(([ts, date]) => ({ ts, date }));
}
function classProfileAt(k, ts){
  const kids = S.children.filter(c => c.classId === k.id), out = {};
  AREAS.forEach(a => { const arr = a.strands.map((_, i) => mode(kids.map(c => (profile(c, ts).scores[a.id]||[])[i]))); if (arr.some(Boolean)) out[a.id] = arr; });
  return { scores: out };
}
function classProgress(k){
  const list = classAssessments(k); if (list.length < 2) return null;
  const cur = list[list.length - 1], prev = list[list.length - 2];
  return { prevDate: prev.date, curDate: cur.date, before: classProfileAt(k, prev.ts), now: classProfile(k) };
}
function progressRows(pr){
  return AREAS.map(a => { const b = pr.before.scores[a.id] ? avg(pr.before.scores[a.id]) : null, n = pr.now.scores[a.id] ? avg(pr.now.scores[a.id]) : null;
    const d = b != null && n != null ? Math.round((n - b) * 10) / 10 : null;
    const ups = [], downs = [];
    if (pr.before.scores[a.id] && pr.now.scores[a.id]) a.strands.forEach((s, i) => { const x = pr.before.scores[a.id][i], y = pr.now.scores[a.id][i]; if (y > x) ups.push({ s, x, y }); if (y < x) downs.push({ s, x, y }); });
    return { a, b, n, d, ups, downs }; });
}
const deltaTxt = d => d == null ? '–' : d > 0 ? `▲ +${d.toFixed(1)}` : d < 0 ? `▼ ${d.toFixed(1)}` : '= 0.0';
const deltaCol = d => d == null || d === 0 ? 'var(--mute)' : d > 0 ? 'var(--green)' : 'var(--red)';
function progressHTML(pr, who){
  if (!pr) return '';
  const rows = progressRows(pr), bv = Object.fromEntries(rows.map(r => [r.a.id, r.b])), nv = Object.fromEntries(rows.map(r => [r.a.id, r.n]));
  const ups = rows.flatMap(r => r.ups.map(u => ({ ...u, a: r.a }))), downs = rows.flatMap(r => r.downs.map(u => ({ ...u, a: r.a })));
  return `<div class="section-head"><h2>Progress</h2><span class="tiny muted">${fmtDate(pr.prevDate)} → ${fmtDate(pr.curDate)}</span></div>
  <div class="card">
    ${radar([{ values: bv, color:'#9AA6B2', ghost:true }, { values: nv, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}
    <div class="legend-row"><span><i style="border-top-color:#9AA6B2"></i>${fmtDate(pr.prevDate)}</span><span><i></i>${fmtDate(pr.curDate)}</span><span><i class="d"></i>Goal</span></div>
    ${rows.map(r => `<div class="row between small" style="padding:7px 0;border-bottom:1px solid var(--line)"><span style="flex:1;font-weight:600">${r.a.name}</span><span class="muted" style="width:76px;text-align:right">${r1(r.b)} → <b style="color:${barColor(r.n)}">${r1(r.n)}</b></span><b style="width:62px;text-align:right;color:${deltaCol(r.d)}">${deltaTxt(r.d)}</b></div>`).join('')}
    <div class="small" style="margin-top:12px">
      <div style="margin-bottom:6px">🟢 <b>${ups.length} strand${ups.length===1?'':'s'} moved up</b> · 🔴 <b>${downs.length} moved down</b> · ${33 - ups.length - downs.length} unchanged</div>
      ${ups.length ? `<details class="acc"><summary class="row between" style="padding:6px 0"><b>Strands that moved up</b><span class="chev">${svg('chevron',16)}</span></summary>${ups.map(u => `<div class="tiny" style="padding:4px 0;border-top:1px solid var(--line)">${esc(u.s)} <span class="muted">(${u.a.short})</span> · ${LV[u.x-1]} → <b style="color:var(--green)">${LV[u.y-1]}</b></div>`).join('')}</details>` : ''}
      ${downs.length ? `<details class="acc"><summary class="row between" style="padding:6px 0"><b>Strands that moved down</b><span class="chev">${svg('chevron',16)}</span></summary>${downs.map(u => `<div class="tiny" style="padding:4px 0;border-top:1px solid var(--line)">${esc(u.s)} <span class="muted">(${u.a.short})</span> · ${LV[u.x-1]} → <b style="color:var(--red)">${LV[u.y-1]}</b></div>`).join('')}</details>` : ''}
    </div>
  </div>`;
}
function prProgress(pr, title, sub){
  if (!pr) return '';
  const rows = progressRows(pr), bv = Object.fromEntries(rows.map(r => [r.a.id, r.b])), nv = Object.fromEntries(rows.map(r => [r.a.id, r.n]));
  const ups = rows.flatMap(r => r.ups.map(u => ({ ...u, a: r.a }))), downs = rows.flatMap(r => r.downs.map(u => ({ ...u, a: r.a })));
  return `<section class="pr-page">${prHead(title, sub)}
    <div style="font-size:9.5pt;color:var(--mute);margin-bottom:6px">${L('Comparison between the screening of', 'Comparação entre a avaliação de', 'Comparación entre la evaluación de')} <b>${fmtDate(pr.prevDate)}</b> ${L('and the screening of', 'e a avaliação de', 'y la evaluación de')} <b>${fmtDate(pr.curDate)}</b>.</div>
    <div style="display:flex;gap:16px;align-items:center"><div style="flex:0 0 52%">${radar([{ values: bv, color:'#9AA6B2', ghost:true }, { values: nv, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}
      <div style="font-size:8pt;color:var(--mute);text-align:center">${L('Grey', 'Cinza', 'Gris')}: ${fmtDate(pr.prevDate)} · ${L('Blue', 'Azul', 'Azul')}: ${fmtDate(pr.curDate)} · ${L('Dashed: goal', 'Tracejado: meta', 'Discontinua: meta')}</div></div>
      <table class="pr-table" style="flex:1"><tr><th>${L('Area', 'Área', 'Área')}</th><th>${L('Before', 'Antes', 'Antes')}</th><th>${L('Now', 'Agora', 'Ahora')}</th><th>${L('Change', 'Mudança', 'Cambio')}</th></tr>
      ${rows.map(r => `<tr><td>${loc(r.a).short}</td><td>${r1(r.b)}</td><td style="color:${barColor(r.n)};font-weight:700">${r1(r.n)}</td><td style="color:${deltaCol(r.d)};font-weight:700">${deltaTxt(r.d)}</td></tr>`).join('')}</table></div>
    <div style="display:flex;gap:16px;font-size:8.8pt;margin-top:10px">
      <div style="flex:1"><b style="color:var(--green)">${L('Strands that moved up', 'Strands que avançaram', 'Subáreas que avanzaron')} (${ups.length})</b>${ups.length ? `<ul style="margin:4px 0;padding-left:15px">${ups.map(u => `<li>${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x-1)} → ${lv(u.y-1)}</li>`).join('')}</ul>` : `<div style="color:var(--mute)">${L('None', 'Nenhuma', 'Ninguna')}</div>`}</div>
      <div style="flex:1"><b style="color:var(--red)">${L('Strands that moved down', 'Strands que recuaram', 'Subáreas que retrocedieron')} (${downs.length})</b>${downs.length ? `<ul style="margin:4px 0;padding-left:15px">${downs.map(u => `<li>${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x-1)} → ${lv(u.y-1)}</li>`).join('')}</ul>` : `<div style="color:var(--mute)">${L('None', 'Nenhuma', 'Ninguna')}</div>`}</div>
    </div>
    ${prFoot()}</section>`;
}

/* Class representative level per strand = mode (majority) */
function classProfile(k, kidsList){
  const kids = kidsList || S.children.filter(c => c.classId === k.id);
  const out = {};
  AREAS.forEach(a => {
    const arr = a.strands.map((_, i) => mode(kids.map(c => (profile(c).scores[a.id]||[])[i])));
    if (arr.some(Boolean)) out[a.id] = arr;
  });
  return { scores: out, n: kids.length, kids };
}
/* Markers comparing a child to the class and to the age expectation */
function markers(c){
  if (!c.classId) return [];
  const k = klass(c.classId); if (!k) return [];
  const cp = classProfile(k), p = profile(c), exp = expectedScore(c.set, ageMonths(c.dob)), out = [];
  AREAS.forEach(a => (p.scores[a.id]||[]).forEach((v, i) => {
    const m = (cp.scores[a.id]||[])[i]; if (!v || !m) return;
    if (v < m && v >= exp) out.push({ type:'below', area:a, strand:a.strands[i] });
    if (v > m && v <= exp) out.push({ type:'above', area:a, strand:a.strands[i] });
  }));
  return out;
}

/* Session planning: sessions 1–6 assess one area each; then focus on the weakest area */
function sessionPlan(c){
  const p = profile(c);
  const missing = AREAS.filter(a => !p.scores[a.id]);
  if (missing.length) return { type:'assessment', area: missing[0], n: (c.sessions||[]).length + 1 };
  let area;
  if (c.focusArea) area = AREAS.find(a => a.id === c.focusArea);
  if (!area){
    const lastWorked = {}; (c.sessions||[]).forEach(s => lastWorked[s.area] = s.date);
    area = AREAS.slice().sort((x, y) => (areaAvg(p, x.id) - areaAvg(p, y.id)) || ((lastWorked[x.id]||'').localeCompare(lastWorked[y.id]||'')))[0];
  }
  const sc = p.scores[area.id];
  const focus = area.strands.map((s, i) => ({ s, i, v: sc[i] })).sort((a, b) => a.v - b.v).slice(0, 2);
  return { type:'intervention', area, focus, n: (c.sessions||[]).length + 1 };
}

/* ---------- Icons ---------- */
const IC = {
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0V4Z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4Z"/><path d="M9 9h1.5M13.5 13H15M9 15h1.5"/>',
  hand:'<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L7 15"/>',
  chat:'<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12"/>',
  heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/>',
  book:'<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5Z"/><path d="M12 6v13.5"/>',
  home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  kids:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
  class:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 9h6M7 12h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.2 8.3l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4.4V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  chevron:'<path d="M9 5l7 7-7 7"/>',
  print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  teacher:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  therapist:'<circle cx="12" cy="7" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M12 13v4M10 15h4"/>',
  family:'<circle cx="8" cy="7" r="2.8"/><circle cx="16" cy="7" r="2.8"/><circle cx="12" cy="13" r="2.2"/><path d="M3 20a5 5 0 0 1 9-3 5 5 0 0 1 9 3"/>'
};
const svg = (n, s = 22, extra = '') => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${IC[n]||''}</svg>`;
const areaIcon = a => `<div class="area-ico">${svg(a.icon)}</div>`;

/* ---------- Radar chart ---------- */
function radar(series, opts = {}){
  const AX = opts.axes || AREAS, lab = a => opts.axes ? a.short : loc(a).short;
  const W = 340, H = 300, cx = W/2, cy = 150, R = 104, n = AX.length || 6;
  const pt = (i, r) => [cx + r * Math.sin(2*Math.PI*i/n), cy - r * Math.cos(2*Math.PI*i/n)];
  let g = '';
  [1,2,3,4].forEach(l => {
    g += `<polygon points="${AX.map((_, i) => pt(i, R*l/4).join(',')).join(' ')}" fill="${l===3?'rgba(246,199,207,.18)':'none'}" stroke="#E3DBCF" stroke-width="1"/>`;
  });
  AX.forEach((a, i) => {
    const [x, y] = pt(i, R); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E3DBCF"/>`;
    const [lx, ly] = pt(i, R + 22); const anc = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
    const t = !PRINTING && window.I18N ? I18N.t(lab(a)) : lab(a), w = t.split(' '); let lines = [t];
    if (t.length > 16 && w.length > 1) { let best = 1, bd = 1e9; for (let k = 1; k < w.length; k++) { const d = Math.abs(w.slice(0, k).join(' ').length - w.slice(k).join(' ').length); if (d < bd) { bd = d; best = k; } } lines = [w.slice(0, best).join(' '), w.slice(best).join(' ')]; }
    g += `<text ${lines.length > 1 ? 'data-noi18n data-wrapl' : ''} x="${lx}" y="${ly + 4 - (lines.length - 1) * 6}" text-anchor="${anc}" font-size="11" font-weight="600" fill="#24384B" font-family="Montserrat,sans-serif">${lines.map((l, k) => `<tspan x="${lx}" dy="${k ? 12 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
  });
  [1,2,3,4].forEach(l => g += `<text x="${cx + 3}" y="${cy - R*l/4 + 3}" font-size="8" fill="#9AA6B2" font-family="Montserrat">${l}</text>`);
  series.forEach(s => {
    const pts = AX.map((a, i) => pt(i, R * Math.max(0, (s.values[a.id] || 0)) / 4));
    if (s.dashed) g += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-dasharray="5 4"/>`;
    else if (s.ghost) g += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${s.color}" fill-opacity=".10" stroke="${s.color}" stroke-width="1.8" stroke-linejoin="round"/>`;
    else {
      g += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${s.color}" fill-opacity=".18" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"/>`;
      AX.forEach((a, i) => { const v = s.values[a.id]; if (!v) return; const st = status(v).k; const col = COL[st];
        g += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="5" fill="${col}" stroke="#fff" stroke-width="2"/>`; });
    }
  });
  const pad = opts.axes ? 64 : 36;
  return `<svg viewBox="-${pad} 0 ${W + pad * 2} ${H}" width="100%" role="img" aria-label="${opts.label || 'Radar chart of the six development areas'}">${g}</svg>`;
}
const barColor = v => COL[status(v).k];

/* ---------- UI helpers ---------- */
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
function sheet(html, onMount){
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet"><div class="grab"></div>${html}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg) bg.remove(); });
  document.body.appendChild(bg); onMount && onMount(bg.firstChild, () => bg.remove());
}
function confirmSheet(title, text, okLabel, onOk){
  sheet(`<h2>${esc(title)}</h2><p class="muted">${esc(text)}</p><div class="stack"><button class="btn primary block" data-ok>${esc(okLabel)}</button><button class="btn ghost block" data-cancel>Cancel</button></div>`,
    (el, close) => { el.querySelector('[data-ok]').onclick = () => { close(); onOk(); }; el.querySelector('[data-cancel]').onclick = close; });
}
const initials = n => esc(n.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
const setChip = s => `<span class="chip set">${SET[s].name}</span>`;
const stChip = v => { const s = status(v); return `<span class="chip ${s.k}"><span class="dot ${s.k}"></span>${s.t}</span>`; };
function topbar({ back, title, sub, actions = '' } = {}){
  const left = back ? `<button class="iconbtn" data-back="${back}" aria-label="Back">${svg('back')}</button>` : `<img class="mark" src="assets/logo-mark.png" alt="Balado">`;
  $('#topbar').innerHTML = `${left}<div class="title"><b>${esc(title || 'DDP Screening')}</b><small>${esc(sub || 'Balado Neuro Education')}</small></div>${langFlags()}${actions}`;
  $('#topbar').querySelector('[data-back]')?.addEventListener('click', e => location.hash = e.currentTarget.dataset.back);
  $('#topbar').querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang === I18N.lang) return; I18N.set(b.dataset.lang).then(route); }));
}
/* Site language: three round flags in the header */
const FLAGS = {
  en: '<svg viewBox="0 0 60 60"><clipPath id="fc-en"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#fc-en)"><rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="18"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="10"/></g></svg>',
  pt: '<svg viewBox="0 0 60 60"><clipPath id="fc-pt"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#fc-pt)"><rect width="60" height="60" fill="#009C3B"/><path d="M30 9L56 30L30 51L4 30Z" fill="#FFDF00"/><circle cx="30" cy="30" r="12" fill="#002776"/><path d="M18.6 26.6Q30 24 41.6 31.6" stroke="#fff" stroke-width="2.4" fill="none"/></g></svg>',
  es: '<svg viewBox="0 0 60 60"><clipPath id="fc-es"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#fc-es)"><rect width="60" height="60" fill="#AA151B"/><rect y="15" width="60" height="30" fill="#F1BF00"/></g></svg>',
  fr: '<svg viewBox="0 0 60 60"><clipPath id="fc-fr"><circle cx="30" cy="30" r="30"/></clipPath><g clip-path="url(#fc-fr)"><rect width="60" height="60" fill="#fff"/><rect width="20" height="60" fill="#002654"/><rect x="40" width="20" height="60" fill="#CE1126"/></g></svg>'
};
const LANG_NAMES = { en: 'English (UK)', pt: 'Português (Brasil)', es: 'Español (España)', fr: 'Français (France)' };
const langFlags = () => `<div class="langs" data-noi18n>${['en', 'pt', 'es', 'fr'].map(l => `<button type="button" class="flag${I18N.lang === l ? ' on' : ''}" data-lang="${l}" aria-label="${LANG_NAMES[l]}" title="${LANG_NAMES[l]}">${FLAGS[l]}</button>`).join('')}</div>`;
function tabs(active){
  const t = [['home','Home','#/'],['kids','Children','#/children']];
  if (S.role === 'teacher' || S.classes.some(sharedIn)) t.push(['class','Groups','#/classes']);
  t.push(['user','About','#/about'],['gear','Settings','#/settings']);
  const nDue = S.children.filter(c => screeningDue(c)).length;
  const badge = h => nDue && (h === '#/children' || (h === '#/classes' && S.children.some(c => c.classId && screeningDue(c)))) ? `<b style="position:absolute;top:2px;left:calc(50% + 6px);min-width:17px;height:17px;border-radius:9px;background:var(--pink-ink);color:#fff;font-size:10px;line-height:17px;text-align:center;padding:0 4px">${h === '#/classes' ? S.children.filter(c => c.classId && screeningDue(c)).length : nDue}</b>` : '';
  $('#tabbar').innerHTML = t.map(([i, l, h]) => `<a href="${h}" class="${active === h ? 'on' : ''}" style="position:relative">${svg(i, 24)}<span>${l}</span>${badge(h)}</a>`).join('');
}
function render(html, { tab, q = false } = {}){
  document.body.classList.toggle('qmode', q);
  $('#view').innerHTML = `<div class="view">${html}</div>`;
  tabs(tab); window.scrollTo(0, 0);
  $('#fab')?.remove();
}
/* "+" button for professionals, schools and clinics: add a child, add a professional (invitation) or create a group */
function addMenu(withGroup, withPro){
  sheet(`<h2>Add</h2><div class="stack">
    <button class="role" data-add="kid"><div class="area-ico">${svg('family')}</div><div><b>Add a child</b><div class="small muted">Name and date of birth.</div></div></button>
    ${withPro ? `<button class="role" data-add="pro"><div class="area-ico">${svg('therapist')}</div><div><b>Add a professional</b><div class="small muted">They receive an invitation and see the children you assign to them.</div></div></button>` : ''}
    ${withGroup ? `<button class="role" data-add="grp"><div class="area-ico">${svg('class')}</div><div><b>New group</b><div class="small muted">Add several children at once and assess them in one table.</div></div></button>` : ''}
  </div>`, (el, close) => el.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { close(); const a = b.dataset.add;
    setTimeout(() => a === 'kid' ? addChildSheet() : a === 'pro' ? proSheet() : classSheet(), 250); }));
}
const proFab = withGroup => S.role === 'family' ? fab(addChildSheet, 'Add child') : fab(() => addMenu(withGroup, S.school), 'Add');
function fab(onClick, label){
  const b = document.createElement('button'); b.id = 'fab'; b.className = 'fab'; b.setAttribute('aria-label', label); b.innerHTML = svg('plus', 26);
  b.onclick = onClick; document.body.appendChild(b);
}

/* ---------- Router ---------- */
const routes = [
  [/^#?\/?$/, viewHome],
  [/^#\/start$/, () => viewStart()],
  [/^#\/start\/(family|pro|org)$/, f => viewStart(f)],
  [/^#\/children$/, viewChildren],
  [/^#\/child\/(\w+)$/, viewChild],
  [/^#\/child\/(\w+)\/baby(?:\/(\d+))?$/, viewBaby],
  [/^#\/child\/(\w+)\/assess(?:\/(\w+))?$/, viewAssess],
  [/^#\/child\/(\w+)\/report(?:\/(\d+))?$/, viewChildReport],
  [/^#\/child\/(\w+)\/progress$/, viewChildProgress],
  [/^#\/child\/(\w+)\/shared\/(\w+)$/, viewSharedSaved],
  [/^#\/classes$/, viewClasses],
  [/^#\/class\/(\w+)$/, viewClass],
  [/^#\/class\/(\w+)\/assess$/, viewClassAssess],
  [/^#\/class\/(\w+)\/report$/, viewClassReport],
  [/^#\/about$/, viewAbout],
  [/^#\/ddp$/, viewDDP],
  [/^#\/world$/, viewWorld],
  [/^#\/resources$/, viewResources],
  [/^#\/teach$/, viewTeach],
  [/^#\/teach\/report$/, viewTeachReport],
  [/^#\/teach\/phonics$/, viewTeachPhonics],
  [/^#\/settings$/, viewSettings],
  [/^#\/admin$/, viewAdmin],
  [/^#\/admin\/child\/(\w+)$/, viewAdminChild],
  [/^#\/admin\/class\/(\w+)$/, viewAdminClass],
  [/^#\/import\/(.+)$/, viewImport],
  [/^#\/view\/(.+)$/, viewSharedReport],
  [/^#\/join\/(.+)$/, viewJoin]
];
function route(){
  const h = location.hash || '#/';
  for (const [re, fn] of routes){ const m = h.match(re); if (m) { try { fn(...m.slice(1)); } catch(e){ console.error(e); location.hash = '#/'; } return; } }
  location.hash = '#/';
}
window.addEventListener('hashchange', route);
window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', scrollY > 4), { passive:true });
function needRole(){ if (!S.role){ location.hash = '#/start'; return true; } return false; }

/* ================= VIEWS ================= */

function viewHome(){
  topbar({ sub:'Balado Neuro Education', actions: AUTH
    ? `<a href="#/settings" class="btn sm soft" style="padding:8px 12px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(AUTH.user.email)}">${svg('user', 16)} ${esc(AUTH.user.email.split('@')[0])}</a>`
    : `<div class="row" style="gap:6px;flex:0 0 auto"><button class="btn sm ghost" data-auth="in" style="padding:7px 12px">Log in</button><button class="btn sm primary" data-auth="up" style="padding:8px 12px">Sign up</button></div>` });
  const started = S.role && S.children.length;
  render(`
  <div class="hero">
    <span class="tag">Bilingual child development</span>
    <img src="img/suellen-portrait.jpg" alt="Dr Suellen Balado" loading="eager">
    <div class="over">
      <h1>See where each child is. Plan what comes next.</h1>
      <p class="muted">An educational developmental screening and data-driven instructional planning instrument for children from about 2 to 7 years (Pre-Nursery to Grade 1), created by Dr Suellen Balado. Observe, get a clear profile across six areas, and plan each session or class with the children's development in mind.</p>
      <div class="stack">
        <a class="btn primary block" href="${started ? '#/children' : '#/start'}">${started ? 'Show my children' : 'Start screening'}</a>
        <a class="btn ghost block" href="#/about">Meet Dr Suellen Balado</a>
        <a class="btn soft block" href="#/ddp">What is DDP</a>
        <a class="btn soft block" href="#/world">🌍 DDP around the world</a>
        ${AUTH ? '' : `<div class="small muted" style="text-align:center;margin-top:4px">Already have an account? <a href="javascript:void 0" data-auth="in">Log in</a> · New here? <a href="javascript:void 0" data-auth="up">Create an account</a></div>`}
      </div>
    </div>
  </div>
  <div class="motto"><i>♥</i> Care · Connect · Develop <i>♥</i></div>
  ${S.role === 'family' ? '' : teachCard()}

  <div class="section-head"><h2>How it works</h2></div>
  <div class="hscroll">
    ${[['Register','Add a child or a whole group with name and date of birth. Age in months is calculated and kept up to date.'],
       ['Choose the set','Pre-Nursery, Nursery, PreK, Kinder or Grade 1. The app suggests the right set by age and tells you when it is time to move up.'],
       ['Observe','Answer 33 strands across six areas, one child at a time or the whole group in a quick table.'],
       ['Plan','Get a radar profile, alerts by area, recommended activities, and a session plan that updates after every session.']]
      .map(([t, d], i) => `<div class="card"><div class="step-n">${i+1}</div><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}
  </div>

  <div class="section-head"><h2>Six areas, 33 strands</h2></div>
  <div class="stack">
    ${AREAS.map(a => `<div class="area-tile">${areaIcon(a)}<div><b>${a.name}</b><div class="tiny muted">${a.strands.length} strands · ${a.strands.map(s => s.replace(/\s*\(.*\)/, '')).slice(0,3).join(', ')}…</div></div></div>`).join('')}
  </div>
  <p class="tiny muted" style="margin-top:10px">Each strand is rated Emerging (1), Developing (2), Proficient (3) or Advanced (4). The goal is Proficient.</p>

  <figure class="photo" style="margin-top:22px"><img src="img/suellen-classroom.jpg" alt="Dr Suellen Balado teaching in a bilingual classroom" loading="lazy"><figcaption>Built from years of work in bilingual early-years classrooms.</figcaption></figure>

  <div class="card navy">
    <div class="eyebrow" style="color:var(--pink)">Who it's for</div>
    ${[['teacher','Teachers','Assess the whole group at once and see where the group needs you most, with flags for children above or below the group level.'],
       ['therapist','Psychopedagogues or educational therapists','Follow each child strand by strand, with a focus for every session and reassessment at the end of it.'],
       ['family','Families','Track your child at home and receive simple activity ideas for everyday life.']]
      .map(([i, t, d]) => `<div class="row" style="align-items:flex-start;margin:12px 0"><div class="area-ico" style="background:rgba(255,255,255,.12)">${svg(i, 22, 'style="stroke:#F6C7CF"')}</div><div><h3 style="font-family:Montserrat;font-size:15px">${t}</h3><p class="small" style="opacity:.85;margin:0">${d}</p></div></div>`).join('')}
  </div>

  ${CONFIG.courseUrl ? `<div class="card navy" style="margin-top:22px">
    <div class="eyebrow" style="color:var(--pink)">Online course · Eduspark</div>
    <h2>Development-Driven Planning (DDP)</h2>
    <p class="small" style="opacity:.9">Take my online course and learn how to better support your children.</p>
    <a class="btn pink block" target="_blank" rel="noopener" href="${CONFIG.courseUrl}">Take the course</a></div>` : ''}

  ${booksHTML()}

  ${resourcesCard()}

  ${servicesHTML()}

  ${plansHTML()}
  <div id="pubfb">${publicFeedbackHTML(PUBFB || [])}</div>
  ${footerHTML()}
  `, { tab:'#/' });
  loadPublicFeedback(); bindBooks(); document.querySelectorAll('#books [data-res]').forEach(b => b.onclick = () => resourceLangSheet(b.dataset.res));
}
/* Feedback that Dr Suellen Balado chose to share with the public (bottom of the home page) */
let PUBFB = null, PUBFB_AT = 0;
const ROLE_NAMES = { family: 'Family', teacher: 'Teacher', therapist: 'Therapist', school: 'School / clinic' };
function publicFeedbackHTML(rows){
  if (!rows.length) return '';
  return `<div class="section-head"><h2>What people say</h2></div>
    ${rows.map(f => `<div class="card" style="padding:14px 16px">
      ${f.rating ? `<div style="color:#E0A33A;font-size:16px;letter-spacing:2px">${'★'.repeat(f.rating)}<span style="color:#D8D0C3">${'★'.repeat(5 - f.rating)}</span></div>` : ''}
      <p style="margin:6px 0 8px;font-family:'Playfair Display',serif;font-size:16px;line-height:1.45;white-space:pre-line" data-noi18n>“${esc(f.message)}”</p>
      <div class="tiny muted">${f.name ? `<b data-noi18n>${esc(f.name)}</b>` : ''}${f.name && ROLE_NAMES[f.role] ? ' · ' : ''}${ROLE_NAMES[f.role] ? `<span>${ROLE_NAMES[f.role]}</span>` : ''}</div>
    </div>`).join('')}`;
}
async function loadPublicFeedback(){
  if (PUBFB && Date.now() - PUBFB_AT < 5 * 60 * 1000) return;
  try {
    const rows = await sbFetch('/rest/v1/rpc/ddp_public_feedback', { method:'POST', auth: false, body: {} });
    PUBFB = Array.isArray(rows) ? rows : []; PUBFB_AT = Date.now();
    const el = $('#pubfb'); if (el) el.innerHTML = publicFeedbackHTML(PUBFB);
  } catch(e) {}
}

/* Books carousel (home page) */
/* LinkedIn articles carousel (About page) */
function articlesHTML(){
  const A = CONFIG.articles || []; if (!A.length) return '';
  return `<div class="section-head" style="margin-bottom:2px"><h2>Articles</h2><span class="tiny muted">${A.length} · LinkedIn · <span>Swipe ›</span></span></div>
         <p class="small muted" style="margin:0 2px 10px;font-style:italic">5 minutes reading, a whole new perspective</p>
  <div id="arts" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;scrollbar-width:none">
    ${A.map(a => `<a class="card" href="${a.url}" target="_blank" rel="noopener" style="flex:0 0 ${A.length > 1 ? '84%' : '100%'};scroll-snap-align:start;margin:0;text-decoration:none;color:inherit;display:flex;flex-direction:column;border-top:4px solid #0A66C2">
      <div class="tiny" style="color:#0A66C2;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Article · LinkedIn</div>
      <h3 style="margin:6px 0 4px;font-size:17px;line-height:1.25" data-noi18n>${esc(a.title)}</h3>${a.sub ? `<div class="small muted" data-noi18n style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(a.sub)}</div>` : ''}
      <span class="small" style="margin-top:auto;padding-top:10px;font-weight:700;color:var(--blue)">Read the article ›</span></a>`).join('')}
  </div>`;
}
function bookCover(b){
  if (b.cover) return `<img src="${b.cover}" alt="${esc(b.title)}" loading="lazy" style="width:100%;height:100%;object-fit:${b.square ? 'contain' : 'cover'};${b.square ? 'background:#F7F3EC;' : ''}border-radius:4px 10px 10px 4px">`;
  const navy = b.tone === 'navy';
  return `<div style="height:100%;border-radius:4px 10px 10px 4px;padding:14px 12px 12px 18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;
      background:${navy ? 'linear-gradient(160deg,#355A7C,#24384B)' : 'linear-gradient(160deg,#F6C7CF,#E9A3B2)'};color:${navy ? '#F7F3EC' : '#24384B'}">
    <span style="position:absolute;left:0;top:0;bottom:0;width:7px;background:rgba(0,0,0,.14)"></span>
    <span style="position:absolute;right:-22px;bottom:-22px;width:90px;height:90px;border-radius:50%;background:${navy ? 'rgba(246,199,207,.22)' : 'rgba(255,255,255,.35)'}"></span>
    <div style="font-size:9px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.85" data-noi18n>Dr Suellen Balado</div>
    <div><div style="font-family:'Playfair Display',serif;font-weight:700;font-size:${b.title.length > 10 ? 19 : 30}px;line-height:1.05" data-noi18n>${esc(b.title)}</div>
      <div style="font-size:11px;font-weight:600;margin-top:4px;opacity:.9" data-noi18n>${esc(b.sub)}</div></div>
    <div style="font-size:16px">${navy ? '🧠' : '💬'}</div></div>`;
}
const bookTags = b => (b.tags || []).length ? `<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 6px">${b.tags.map((t, i) => `<span class="chip" style="font-size:10.5px;padding:2px 8px;${i ? 'background:#FBE7EC;color:#B8506A' : 'background:#E3F1EA;color:#2F7D5B'}">${i ? '💛' : '🌍'} <span>${t}</span></span>`).join('')}</div>` : '';
const buyUrl = file => { const b = (CONFIG.printed || {})[file]; return b ? (b.amazon || b.store || '') : ''; };
const isAmazon = u => /amazon\.|a\.co\//.test(u || '');
const buyLabel = u => isAmazon(u) ? 'Buy on Amazon' : 'Buy the printed book';
function myBooks(){
  const ct = RESOURCES.filter(r => r.series === 'ct' && r.buy()).map(r => ({ title: 'Color & Talk ' + r.n, sub: r.title.split(' · ')[1] + ' · ' + I18N.t('Ages') + ' ' + r.age, url: r.buy(), cover: 'resources/' + r.file + '.jpg', square: true, tags: r.tags,
    text: 'A coloring book with Bloom and Sam that gets little ones talking, with talk prompts and DDP observation prompts on every page.' }));
  const po = PLAY_OBSERVE.map(([n, set, age]) => { const f = `Play-Observe-${n}-${set.replace(' ', '-')}`; return { f, n, set, age }; }).filter(x => buyUrl(x.f)).map(x => ({ title: 'Play & Observe ' + x.n, sub: x.set + ' · ' + x.age + ' ' + I18N.t('months'), url: buyUrl(x.f), cover: 'resources/' + x.f + '.jpg',
    text: '33 games to play with the child, observe each strand and record the development in the DDP Screening app.' }));
  return (CONFIG.books || []).concat(ct, po);
}
function booksHTML(){
  const B = myBooks(); if (!B.length) return '';
  return `<div class="section-head" style="margin-top:22px"><h2>My books</h2>${B.length > 1 ? `<span class="tiny muted">Swipe ›</span>` : ''}</div>
  <div id="books" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:2px 2px 8px;margin:0 -2px;scrollbar-width:none">
    ${B.map(b => `<div class="card" style="flex:0 0 86%;scroll-snap-align:center;margin:0;display:flex;flex-direction:column">
      <div style="display:flex;gap:14px;align-items:stretch">
        <div style="flex:0 0 100px;height:142px;box-shadow:4px 6px 16px rgba(36,56,75,.25);border-radius:4px 10px 10px 4px">${bookCover(b)}</div>
        <div style="display:flex;flex-direction:column;min-width:0;flex:1"><div class="eyebrow" style="margin:0 0 4px">Book</div>
          <h3 style="margin:0 0 2px;font-size:${b.title.length > 30 ? 15 : 17}px;line-height:1.25" data-noi18n>${esc(b.title)}</h3>${bookTags(b)}<div class="tiny muted" data-noi18n style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px">${esc(b.sub)}</div>
          ${b.url ? `<a class="btn primary sm" style="margin-top:auto" target="_blank" rel="noopener" href="${b.url}">${buyLabel(b.url)}</a>` : `<span class="btn ghost sm" style="margin-top:auto;opacity:.7">Coming soon on Amazon</span>`}
</div></div>
      <p class="small" style="margin:12px 0 0">${b.text}</p></div>`).join('')}
  </div>
  ${B.length > 1 ? `<div id="bookdots" style="display:flex;justify-content:center;gap:6px;margin:2px 0 4px">${B.map((_, i) => `<span style="width:7px;height:7px;border-radius:50%;background:${i ? 'var(--sky)' : 'var(--blue)'}"></span>`).join('')}</div>` : ''}`;
}
function bindBooks(){
  const box = $('#books'), dots = $('#bookdots'); if (!box || !dots) return;
  box.addEventListener('scroll', () => { const w = box.firstElementChild.offsetWidth + 12, i = Math.round(box.scrollLeft / w);
    [...dots.children].forEach((d, n) => d.style.background = n === i ? 'var(--blue)' : 'var(--sky)'); }, { passive: true });
}
function servicesHTML(){
  const wa = msg => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : '#/about';
  const svcCard = (sv, who, bullets) => `<div class="card" style="border-top:4px solid var(--pink)">
      <div class="eyebrow">${who}</div><h3>${sv.name.replace(' with Dr Suellen Balado','')}</h3>
      <p class="small muted">${sv.desc}${sv.price ? ' <b>' + esc(sv.price) + '</b>' : ''}</p>
      <ul class="small" style="padding-left:18px;margin:6px 0 12px">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      ${sv.key === 'mentoring' ? '<button class="btn primary block" data-mentor>Hire mentoring</button>' : `<a class="btn primary block" target="_blank" rel="noopener" href="${wa(sv.hire)}">Hire on WhatsApp</a>`}</div>`;
  return `<div class="card sky">
    <p style="margin:0 0 4px;font-size:17px;font-weight:700;color:var(--pink-ink)">Have your data and don't know what to do with it?</p>
    <p class="small" style="margin:0 0 14px">You may share it with me and we can look at it together.</p>
    <h3>How to share your data with Dr Suellen Balado</h3>
    ${[['Record','Register the children (or your group) and complete the screening in the app.'],
       ['Share','Open <b>Children</b> or <b>Groups</b> (or Settings) and tap <b>Share my data with Dr Suellen Balado</b>. Choose what to share and confirm consent.'],
       ['Send','Send it to Dr Suellen Balado in one tap.'],
       ['Get guidance','Dr Suellen Balado reviews the profile and talks with you about the next steps. Send an update whenever you reassess.']]
      .map(([t, d], i) => `<div class="row" style="align-items:flex-start;margin:10px 0"><div class="step-n" style="flex:0 0 30px;margin:0">${i+1}</div><div class="small"><b>${t}.</b> ${d}</div></div>`).join('')}
    <p class="tiny muted" style="margin:8px 0 0">Only what you choose is shared. The data travels inside the link to Dr Suellen Balado and is not stored on any server; you can ask for it to be deleted at any time.</p>
  </div>
  <div class="section-head" style="margin-top:18px"><h2>Work with Dr Suellen Balado</h2></div>
  <p class="muted small" style="margin:-4px 2px 12px">Besides the app, Dr Suellen Balado offers professional guidance based on the screenings you record.</p>
  ${svcCard(SERVICES.family, 'For families', ['Review of your child\'s screenings', 'Activities and next steps for home', 'Guidance as your child grows and changes set'])}
  ${svcCard(SERVICES.teacher, 'For teachers & therapists', ['Review of your group or the children you follow', 'Support turning results into lessons, groupings and sessions', 'Professional counselling for your planning'])}
`;
}
/* PayPal subscription buttons (loaded only when the plans are on screen) */
const PLAN_NAMES = { basic: 'Basic', pro: 'Pro', plus: 'Plus add-on' };
const startHref = key => key === 'pro' ? '#/start/org' : key === 'basic' ? '#/start/pro' : '#/start';
const payBtn = key => CONFIG.paypal.clientId && CONFIG.paypal.plans[key]
  ? `<div class="paypal-slot" data-plan="${key}" data-noi18n style="margin-top:auto;min-height:45px"></div><a class="tiny" href="${startHref(key)}" style="display:block;text-align:center;margin-top:6px">Start free trial</a>`
  : `<a class="btn primary sm" href="${startHref(key)}">Start free trial</a>`;
let paypalSdk = null;
function loadPayPal(){
  return paypalSdk = paypalSdk || new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = `https://www.paypal.com/sdk/js?client-id=${CONFIG.paypal.clientId}&vault=true&intent=subscription`;
    sc.setAttribute('data-sdk-integration-source', 'button-factory');
    sc.onload = () => res(window.paypal); sc.onerror = () => { paypalSdk = null; rej(new Error('PayPal')); };
    document.head.appendChild(sc);
  });
}
function mountPayPal(){
  const slots = [...document.querySelectorAll('.paypal-slot:not([data-done])')];
  if (!slots.length) return;
  loadPayPal().then(pp => slots.forEach(el => {
    if (!el.isConnected) return;
    el.dataset.done = '1';
    const key = el.dataset.plan;
    pp.Buttons({
      style: { shape: 'rect', color: 'blue', layout: 'vertical', label: 'subscribe', height: 40 },
      createSubscription: (data, actions) => actions.subscription.create({ plan_id: CONFIG.paypal.plans[key] }),
      onApprove: data => subscribed(key, data.subscriptionID),
      onError: () => toast('PayPal could not complete the payment. Please try again.')
    }).render(el);
  })).catch(() => slots.forEach(el => { const n = el.nextElementSibling; if (n && n.matches('a.tiny')) n.remove(); el.innerHTML = `<a class="btn primary sm block" href="${startHref(el.dataset.plan)}">Start free trial</a>`; }));
}
const PLAN_PRICES = { basic: 97, pro: 397, plus: 67 };
const PRODUCTS = { basic: 'Basic plan', pro: 'Pro plan', plus: 'Plus add-on', followup: 'Pedagogical follow-up', mentoring: 'Pedagogical mentoring', course: 'Online course', other: 'Other' };
/* Each subscription or coupon is also recorded in the Supabase "sales" table, so the admin sales panel can follow it */
async function recordSale(sale){
  const body = { ...sale, client: (S.family && S.family.parent) || S.name || '', contact: AUTH ? AUTH.user.email : ((S.family && S.family.contact) || ''), status: 'active' };
  try { await sbFetch('/rest/v1/sales', { method:'POST', auth: !!AUTH, headers:{ Prefer:'return=minimal' }, body }); } catch(e) {}
}
function subscribed(key, id){
  S.subscription = { plan: key, id, at: new Date().toISOString(), email: AUTH ? AUTH.user.email : '' };
  if (key === 'pro') proProfile();
  save();
  recordSale({ product: key, amount: PLAN_PRICES[key] || 0, recurring: true, method: 'PayPal', source: 'paypal', subscription_id: id });
  const who = AUTH ? AUTH.user.email : (S.name || '');
  const msg = `Hello Dr Suellen Balado! I have just subscribed to the ${PLAN_NAMES[key]} plan on PayPal. Subscription ID: ${id}${who ? '. Account: ' + who : ''}.`;
  sheet(`<h2>Thank you! ✓</h2>
    <p class="small">Your <b>${PLAN_NAMES[key]}</b> subscription is confirmed. PayPal will send you a receipt by e-mail.</p>
    <p class="tiny muted">Subscription ID: <span data-noi18n>${esc(id)}</span></p>
    ${AUTH ? '' : '<p class="small">Create your account (or sign in) with the same e-mail so we can link the plan to it.</p>'}
    ${CONFIG.whatsapp ? `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">Let Dr Suellen Balado know on WhatsApp</a>` : ''}
    ${key === 'pro' ? '<a class="btn soft block" href="#/classes" id="subOrg">Set up my school or clinic</a>' : ''}
    ${AUTH ? '' : '<button class="btn ghost block" id="subAcc">Create your account</button>'}`, (el, close) => {
    const b = el.querySelector('#subAcc'); if (b) b.onclick = () => { close(); authSheet(true); };
    el.querySelector('#subOrg')?.addEventListener('click', () => close());
  });
}
/* Coupons: unlimited-use codes handed out by Dr Suellen Balado. Only the SHA-256 of each code is kept here. */
const COUPONS = { '442d17c47f9cfa4b5b0a79d8f1d8848a095ee7624c83f0c2657bf3b723fc7932': 'basic',   // teacher plan (Basic)
  'a4089c849b2169ab3c8da81f62f4f99a73caf6f5bb03d0ab1cab5ad76448358e': 'pro',  // schools & clinics (Pro)
  '52eb93ccd287e45521f752b940dac0ec880696ac5aaac217a880995bf9017a6e': 'basic' };  // invitations (individual professional plan)  // schools & clinics (Pro)
const planNow = () => S.subscription && PLAN_NAMES[S.subscription.plan] ? PLAN_NAMES[S.subscription.plan] + (S.subscription.coupon ? ' · coupon' : '') : '';
async function sha256(t){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function couponSheet(){
  sheet(`<h2>Have a coupon?</h2><p class="small muted">Enter the code you received from Dr Suellen Balado.</p>
    <label class="f"><span>Coupon code</span><input class="input" id="cpn" autocapitalize="characters" autocomplete="off" data-noi18n></label>
    <button class="btn primary block" id="cpnGo">Apply coupon</button>`, (el, close) => {
    el.querySelector('#cpnGo').onclick = async () => {
      const code = el.querySelector('#cpn').value.trim().toUpperCase(), plan = code && COUPONS[await sha256(code)];
      if (!plan) return toast('This coupon is not valid');
      S.subscription = { plan, coupon: code, at: new Date().toISOString(), email: AUTH ? AUTH.user.email : '' }; save();
      recordSale({ product: plan, amount: 0, recurring: false, method: 'Coupon', source: 'coupon', coupon: code });
      close(); toast('Coupon applied');
      if (plan === 'pro'){ if (S.org) { proProfile(); location.hash = '#/classes'; } else location.hash = '#/start/org'; }
      else if (plan === 'basic' && (!S.role || S.school)) location.hash = '#/start/pro'; else route();
    };
  });
}
document.addEventListener('click', e => { if (e.target.closest('[data-coupon]')) couponSheet(); });
function plansHTML(){
  setTimeout(mountPayPal, 0);
  return `<div class="section-head"><h2>Plans</h2><span class="tiny muted">Monthly</span></div>
  <div class="hscroll">
    <div class="plan"><h3>Basic</h3><div class="price">R$ 97<span class="small muted">/mo</span></div><ul><li>Individual professional</li><li>Up to 100 children</li><li>Unlimited groups & PDF reports</li><li>10-day free trial (up to 5 children, full screening & PDF report)</li></ul>${payBtn('basic')}</div>
    <div class="plan hl"><h3>Pro</h3><div class="price">R$ 397<span class="small muted">/mo</span></div><ul><li>Schools & clinics</li><li>Up to 1,000 children</li><li>Multiple users, a tutor per child</li><li>Your partner logo on reports</li><li>10-day free trial (up to 5 children, full screening & PDF report)</li></ul>${payBtn('pro')}</div>
    <div class="plan"><h3>Family</h3><div class="price">Free</div><ul><li>Up to 3 children</li><li>Full report &amp; PDF</li><li>Next steps for home</li><li>Notice when a new set is due</li></ul><a class="btn primary sm" href="#/start/family">Start free</a></div>
  </div>
  <p class="tiny muted">Need more room? Plus add-on: +100 children for R$ 67/month on Basic and Pro.</p>
  <p class="small" style="text-align:center;margin:6px 0 0">${planNow() ? `✓ Your plan: <b>${planNow()}</b>` : `<a href="javascript:void 0" data-coupon>Have a coupon?</a>`}</p>
  ${CONFIG.paypal.plans.plus ? `<div class="card" style="padding:12px 14px"><b class="small">Plus add-on · R$ 67/month</b>${payBtn('plus')}</div>` : ''}
  <div class="banner pink" style="margin-top:10px"><div>🌱</div><div><b>Testing phase:</b> every plan is free to try while we fine-tune the app. Your feedback helps us improve it.
    <div style="margin-top:8px"><button class="btn sm primary" data-feedback>Send feedback</button></div></div></div>`;
}
function contactBtn(msg){
  if (CONFIG.whatsapp) return `<a class="btn primary sm" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">Talk to us</a>`;
  if (CONFIG.email) return `<a class="btn primary sm" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(msg)}">Talk to us</a>`;
  return `<a class="btn primary sm" href="#/about">Contact</a>`;
}
function footerHTML(){
  return `<div class="footer"><img src="assets/logo-full.png?v=2" alt="Balado — Desenvolvimento Infantil Bilíngue">
  <div>© ${new Date().getFullYear()} Balado Neuro Education · baladoneuroeducation.com.br</div>
  <div style="margin-top:4px">${FULL_NAME}</div>
  ${CONFIG.instagram ? `<a href="https://www.instagram.com/${CONFIG.instagram}/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-top:10px;color:var(--blue);font-weight:600;text-decoration:none"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>@${esc(CONFIG.instagram)}</a><br>` : ''}
  <a href="#/admin" style="display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-size:12px;color:var(--mute);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:6px 14px">🔒 Admin area</a></div>`;
}

/* --- Start / role --- */
/* Start: choose a plan first (Family · Individual professional · School or clinic), then the profile inside it */
function viewPlanChoice(){
  topbar({ back:'#/', title:'Get started' });
  render(`
    <h1 style="margin-top:8px">Choose your plan</h1>
    <p class="muted">Every plan is free to try while the app is in its testing phase.</p>
    <div class="stack">
      ${[['family', '#/start/family', 'Family', 'Free', 'Follow up to 3 children at home, with the full report and simple activity ideas.', 'family'],
         ['pro1', '#/start/pro', 'Individual professional', 'R$ 97/mo', 'For a teacher or a therapist. Up to 100 children, groups and PDF reports. 10-day free trial.', 'therapist'],
         ['org', '#/start/org', 'School or clinic', 'R$ 397/mo', 'Up to 1,000 children. Invite your teachers or therapists and assign children to each one. 10-day free trial.', 'class']]
        .map(([id, href, t, price, d, ic]) => `<a class="role" href="${href}" data-plan-pick="${id}" style="text-decoration:none;color:inherit"><div class="area-ico">${svg(ic)}</div><div style="flex:1"><div class="row between" style="gap:8px"><b>${t}</b><span class="chip set" style="white-space:nowrap">${price}</span></div><div class="small muted">${d}</div></div></a>`).join('')}
    </div>
    <p class="small" style="text-align:center;margin:16px 0 4px"><a href="javascript:void 0" data-coupon>Have a coupon?</a></p>
    ${AUTH ? '' : `<p class="small muted" style="text-align:center">Already have an account? <a href="javascript:void 0" data-auth="in">Log in</a></p>`}
  `, { tab:'' });
}
const START_ROLES = {
  pro: [['teacher', 'I am a teacher', 'Register a group, assess everyone in one table, get a group report.'],
        ['therapist', 'I am a therapist / psychopedagogue', 'Follow individual children with a session-by-session plan.']],
  org: [['school', 'We are a school', 'Add children, invite your teachers and assign children to each teacher.'],
        ['clinic', 'We are a clinic', 'Add children, invite your therapists and assign children to each therapist.']]
};
function viewStart(fixed){
  if (!fixed) return viewPlanChoice();
  topbar({ back:'#/start', title:'Get started' });
  const roles = START_ROLES[fixed] || [];
  let role = fixed === 'family' ? 'family' : fixed === 'org' ? (S.school && S.org) || null : (!S.school && (S.role === 'teacher' || S.role === 'therapist') ? S.role : null);
  render(`
    ${fixed === 'family' ? `<h1 style="margin-top:8px">Family plan</h1>
    <p class="muted">Follow up to 3 children at home, with the full report and simple activity ideas. Free.</p>`
    : fixed === 'org' ? `<h1 style="margin-top:8px">School or clinic plan</h1><p class="muted">Are you a school or a clinic?</p>`
    : `<h1 style="margin-top:8px">Individual professional plan</h1><p class="muted">Are you a teacher or a therapist?</p>`}
    ${roles.length ? `<div id="roles">${roles.map(([id, t, d]) => `<button class="role ${role===id?'on':''}" data-r="${id}"><div class="area-ico">${svg(id === 'school' ? 'class' : id === 'clinic' ? 'therapist' : id)}</div><div><b>${t}</b><div class="small muted">${d}</div></div></button>`).join('')}</div>` : ''}
    <label class="f" style="margin-top:14px"><span>Where in the world are you?</span>${countrySelect('ucountry', S.country)}</label>
    <label class="f" style="margin-top:14px"><span>${fixed === 'org' ? 'Name of the school or clinic (appears on reports)' : 'Your name (appears on reports)'}</span><input class="input" id="uname" value="${esc(S.name)}" placeholder="${fixed === 'org' ? 'e.g. Crescer Clinic' : 'e.g. Ana Souza'}" autocomplete="name"></label>
    <div class="banner info"><div>🔒</div><div>Records are saved only on this device. Use <b>Settings → Back up</b> to keep a copy.</div></div>
    <button class="btn primary block" id="go" ${role?'':'disabled'}>Continue</button>
  `, { tab:'' });
  const ok = () => { $('#go').disabled = !(role && $('#ucountry').value); };
  $('#roles')?.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; role = b.dataset.r; document.querySelectorAll('.role').forEach(x => x.classList.toggle('on', x === b)); ok(); });
  $('#ucountry').onchange = ok; ok();
  $('#go').onclick = () => {
    if (fixed === 'org'){ S.school = true; S.org = role; S.role = 'teacher'; } else { S.school = false; S.role = role; }
    S.country = $('#ucountry').value; S.name = $('#uname').value.trim(); save(); sendPresence();
    location.hash = S.role === 'teacher' ? '#/classes' : '#/children'; };
}

/* ---------- DDP around the world: usage map + therapist directory ---------- */
const WROLES = [['therapist', 'Therapists', '#1F8A8A'], ['teacher', 'Teachers', '#3B6EA8'], ['family', 'Families', '#D9668F'], ['school', 'Schools', '#E3A52B']];
const WCOL = Object.fromEntries(WROLES.map(r => [r[0], r[2]]));
// Users Dr Suellen Balado knows about who are not (yet) counted by the app: always shown on the map
const WORLD_KNOWN = [['FR', 'family'], ['CA', 'family'], ['ES', 'teacher']];
const countryName = code => { if (!code) return ''; try { return new Intl.DisplayNames([I18N.lang === 'pt' ? 'pt-BR' : I18N.lang === 'es' ? 'es-ES' : I18N.lang === 'fr' ? 'fr-FR' : 'en-GB'], { type: 'region' }).of(code); } catch(e) { return code; } };
const countryList = () => (window.DDP_COUNTRIES || []).map(c => ({ ...c, name: countryName(c.code) })).sort((a, b) => a.name.localeCompare(b.name));
const countrySelect = (id, val, all) => `<select class="input" id="${id}" data-noi18n><option value="">${esc(I18N.t(all || 'Choose your country'))}</option>${countryList().map(c => `<option value="${c.code}" ${c.code === val ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>`;
/* Counts each device or account once on the world map (role + country only, nothing else) */
async function sendPresence(){
  if (!S.role || !S.country) return;
  const role = S.school ? 'school' : S.role, key = role + ':' + S.country + ':' + (AUTH ? AUTH.user.id : '');
  if (S.presenceSent === key) return;
  if (!S.deviceId) S.deviceId = uid() + uid();
  try { await sbFetch('/rest/v1/rpc/ddp_presence', { method:'POST', auth: !!AUTH, body: { p_id: AUTH ? AUTH.user.id : S.deviceId, p_role: role, p_country: S.country } }); S.presenceSent = key; save(); } catch(e) {}
}
let WORLD = null;
function loadWorld(){
  return WORLD = WORLD || fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json').then(r => { if (!r.ok) throw new Error('map'); return r.json(); }).catch(e => { WORLD = null; throw e; });
}
/* Small TopoJSON decoder + Equal Earth projection, so no map library is needed */
function worldPaths(topo){
  const tf = topo.transform, arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(p => { if (!tf) return p; x += p[0]; y += p[1]; return [x * tf.scale[0] + tf.translate[0], y * tf.scale[1] + tf.translate[1]]; }); });
  const ring = idx => { const pts = []; idx.forEach((i, n) => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; pts.push(...(n ? a.slice(1) : a)); }); return pts; };
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2, W = 1000, H = 487;
  const proj = ([lon, lat]) => { const l = lon * Math.PI / 180, t = Math.asin(M * Math.sin(lat * Math.PI / 180)), t2 = t * t, t6 = t2 * t2 * t2;
    const x = l * Math.cos(t) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
    return [W / 2 + x * W / 5.4133, H / 2 - y * H / 2.6347]; };
  const d = rings => rings.map(r => { let out = '', prev = null; r.forEach(p => { const q = proj(p); out += (prev && Math.abs(p[0] - prev[0]) < 180 ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1); prev = p; }); return out + 'Z'; }).join('');
  return topo.objects.countries.geometries.filter(g => g.id !== '010' && g.arcs).map(g => ({ id: g.id, name: (g.properties || {}).name, d: d(g.type === 'Polygon' ? g.arcs.map(ring) : g.arcs.flatMap(p => p.map(ring))) }));
}
function worldSVG(paths, byNum){
  const pats = {};
  const fill = roles => { if (!roles || !roles.length) return '#E4E4E4'; if (roles.length === 1) return WCOL[roles[0]];
    const key = roles.join('-'); if (!pats[key]){ const w = 5; pats[key] = `<pattern id="p-${key}" patternUnits="userSpaceOnUse" width="${w * roles.length}" height="${w * roles.length}" patternTransform="rotate(45)">${roles.map((r, i) => `<rect x="${i * w}" y="0" width="${w}" height="${w * roles.length}" fill="${WCOL[r]}"/>`).join('')}</pattern>`; }
    return `url(#p-${key})`; };
  const body = paths.map(p => { const c = byNum[p.id]; const roles = c ? WROLES.map(r => r[0]).filter(r => c.roles[r]) : null;
    return `<path d="${p.d}" fill="${fill(roles)}" stroke="#fff" stroke-width="0.5"><title>${esc(c ? countryName(c.code) : (p.name || ''))}</title></path>`; }).join('');
  return `<svg viewBox="0 0 1000 487" style="width:100%;height:auto;display:block" role="img" aria-label="World map" data-noi18n><defs>${Object.values(pats).join('')}</defs>${body}</svg>`;
}
function distKm(a, b){ const r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); }
/* ---------- Resource Bank: free printable PDFs by Dr Suellen Balado ---------- */
const ALL4 = ['en', 'pt', 'es', 'fr'];
const RESOURCES = [
  { file:'DDP-Teacher-Planner', langs:['en'], title:'DDP Planning · Teacher\'s Planner', who:'Teachers', pages:223,
    text:'Plan every session with each child\'s development in mind: the DDP cycle, the six areas and 33 strands, rubric sets and planning pages.' },
  { file:'DDP-Core-Learning-Centers-Checklist', langs:ALL4, title:'DDP Core Learning Centers', who:'Teachers · Schools', pages:5,
    text:'If you have learning centers, stations or corners in your class, learn how to build them based on the areas of development with DDP.' },
  { file:'DDP-Learning-Centers-Banners', langs:ALL4, title:'Learning Centers Banners', who:'Teachers · Schools', pages:7,
    text:'Printable banners for the six DDP learning centers and the Skill Building Wall (Approaches to Learning).' },
  { file:'DDP-Skilled-Preschool-Teacher-Checklist', langs:ALL4, title:'The Skilled Preschool Teacher Checklist', who:'Teachers', pages:4,
    text:'A self-reflection checklist in eight areas of preschool teaching, plus a Systematic Synthetic Phonics session checklist. You can also take it online, for free, as the self-assessment “How is my practice?”, which generates a report.' },
  { file:'DDP-Now-Next-Then', langs:ALL4, title:'Now · Next · Then', who:'Teachers · Families · Therapists', pages:2,
    text:'A visual schedule board to help children anticipate what comes next and move between activities calmly.' },
  { file:'Bloom-My-Brain-Buddy', langs:['en+pt'], tags:['Bilingual book', 'Family support'], buy:() => (CONFIG.books.find(b => b.pdf === 'Bloom-My-Brain-Buddy') || {}).url, title:'Bloom, My Brain Buddy', who:'Families · Teachers', pages:35,
    text:'Color, Breathe & Care: a social-emotional coloring book for little brains that feel, calm and care, with a letter to grown-ups.' },
  // Color & Talk series (shown in its own section): free PDF or printed book on Amazon
  ...[['1', 'First-Words', 'First Words', '2–4', 'First words & early speech'], ['2', 'My-Day', 'My Day', '3–5', 'Executive functions'], ['3', 'Story-Time', 'Story Time', '4–6', 'Story sequencing']].map(([n, f, t, age, focus]) => ({
    file:`Color-Talk-${n}-${f}`, series:'ct', n, age, focus, langs:['en'], tags:['Talk prompts', 'Family support'], buy:() => buyUrl(`Color-Talk-${n}-${f}`),
    title:`Color & Talk ${n} · ${t}`, who:'Families · Teachers', pages:24, text:'' })),
];
const PLAY_OBSERVE = [['1', 'Pre-Nursery', '24–42'], ['2', 'Nursery', '36–54'], ['3', 'PreK', '48–66'], ['4', 'Kinder', '60–78'], ['5', 'Grade 1', '72–90']];
function resourcesCard(){
  return `<a class="card" href="#/resources" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;margin-top:14px;background:var(--sky)">
    <div style="flex:0 0 54px;height:54px;border-radius:14px;background:var(--blue);display:grid;place-items:center;color:#fff">${svg('book', 28)}</div>
    <div style="flex:1;min-width:0"><div class="eyebrow" style="margin:0 0 2px">Free downloads</div><h3 style="margin:0">Resource Bank</h3>
    <div class="small muted">Planners, checklists, banners and printables for teachers and families. Free PDFs.</div></div><span class="chev">${svg('chevron',18)}</span></a>`;
}
function viewResources(){
  topbar({ back:'#/', title:'Resource Bank', sub:'Free downloads' });
  render(`
    <div class="eyebrow" style="margin-top:6px">Free downloads</div>
    <h1 style="margin:2px 0 6px">Resource Bank</h1>
    <p class="muted" style="margin:0 0 14px">Printable materials created by Dr Suellen Balado to bring Development Driven Planning into the classroom and the home. Download them for free, print and use them.</p>
    <div class="list" style="background:none;box-shadow:none;gap:12px;display:flex;flex-direction:column">
      ${RESOURCES.filter(r => !r.series).map(r => `<div class="card" style="margin:0;display:flex;gap:14px;align-items:flex-start">
        <a href="resources/${r.file}.pdf" target="_blank" rel="noopener" style="flex:0 0 92px"><img src="resources/${r.file}.jpg" alt="" loading="lazy" style="width:92px;border-radius:6px;box-shadow:0 3px 10px rgba(36,56,75,.18);display:block"></a>
        <div style="flex:1;min-width:0"><div class="tiny" style="color:var(--pink-ink,#B8506A);font-weight:700;letter-spacing:.08em;text-transform:uppercase">${r.who}</div>
          <h3 style="margin:2px 0 4px" data-noi18n>${esc(r.title)}</h3>${bookTags(r)}<p class="small" style="margin:0 0 8px">${r.text}</p>
          <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn primary sm" data-pdf="${r.file}">⬇ Download PDF</button><span class="tiny muted">PDF · ${r.pages} ${I18N.t(r.pages === 1 ? 'page' : 'pages')} · Free</span></div>
          ${r.buy && r.buy() ? `<a class="btn soft sm" style="margin-top:8px" target="_blank" rel="noopener" href="${r.buy()}">📖 ${buyLabel(r.buy())}</a>` : ''}</div></div>`).join('')}
    </div>
    <div class="section-head" style="margin-top:22px"><h2>Color &amp; Talk</h2><span class="tiny muted">3 <span>books</span></span></div>
    <p class="small muted" style="margin:-4px 0 12px">Coloring books with Bloom and Sam that get little ones talking: talk prompts from the Interaction Protocol and DDP observation prompts on every page. For bilingual homes and classrooms. Free PDF or printed book.</p>
    <div id="ctbooks" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;scrollbar-width:none">
      ${RESOURCES.filter(r => r.series === 'ct').map(r => `<div class="card" style="flex:0 0 46%;scroll-snap-align:start;margin:0;padding:10px;display:flex;flex-direction:column">
        <img src="resources/${r.file}.jpg" alt="" loading="lazy" data-pdf="${r.file}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;box-shadow:0 3px 10px rgba(36,56,75,.18);display:block;cursor:pointer">
        <div class="tiny" style="margin-top:8px;color:var(--pink-ink,#B8506A);font-weight:700;letter-spacing:.06em;text-transform:uppercase"><span>Book</span> ${r.n}</div>
        <b data-noi18n>${esc(r.title.split(' · ')[1])}</b><div class="tiny muted" style="margin-bottom:8px"><span>Ages</span> ${r.age} · ${r.pages} <span>pages</span></div>
        <button type="button" class="btn primary sm" style="margin-top:auto" data-pdf="${r.file}">⬇ Download PDF</button>
        ${r.buy() ? `<a class="btn soft sm" style="margin-top:6px" target="_blank" rel="noopener" href="${r.buy()}">📖 ${buyLabel(r.buy())}</a>` : `<span class="tiny muted" style="margin-top:6px;text-align:center">Printed book: coming soon on Amazon</span>`}</div>`).join('')}
    </div>
    <div class="section-head" style="margin-top:22px"><h2>Play &amp; Observe</h2><span class="tiny muted">5 books</span></div>
    <p class="small muted" style="margin:-4px 0 12px">The DDP Screening series: 33 games per book to play with the child, observe each strand and record the development in the DDP Screening app. One book for each rubric set.</p>
    <div id="pobooks" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;scrollbar-width:none">
      ${PLAY_OBSERVE.map(([n, set, age]) => { const f = `Play-Observe-${n}-${set.replace(' ', '-')}`; return `<div class="card" style="flex:0 0 46%;scroll-snap-align:start;margin:0;padding:10px;display:flex;flex-direction:column">
        <a href="resources/${f}.pdf" target="_blank" rel="noopener"><img src="resources/${f}.jpg" alt="" loading="lazy" style="width:100%;border-radius:6px;box-shadow:0 3px 10px rgba(36,56,75,.18);display:block"></a>
        <div class="tiny" style="margin-top:8px;color:var(--pink-ink,#B8506A);font-weight:700;letter-spacing:.06em;text-transform:uppercase"><span>Book</span> ${n}</div>
        <b data-noi18n>${set}</b><div class="tiny muted" style="margin-bottom:8px">${age} <span>months</span> · 42 <span>pages</span></div>
        <button type="button" class="btn primary sm" style="margin-top:auto" data-res="${f}">⬇ Download PDF</button>
        ${buyUrl(f) ? `<a class="btn soft sm" style="margin-top:6px" target="_blank" rel="noopener" href="${buyUrl(f)}">📖 ${buyLabel(buyUrl(f))}</a>` : ''}</div>`; }).join('')}
    </div>
    <p class="tiny muted" style="margin:16px 2px 0">© Dr Suellen Balado · Free to download, print and use.</p>
  `, { tab:'#/' });
  document.querySelectorAll('[data-res]').forEach(b => b.onclick = () => resourceLangSheet(b.dataset.res));
  document.querySelectorAll('[data-pdf]').forEach(b => b.onclick = () => resourceLangSheet(b.dataset.pdf, true));
}
/* Download a resource: choose the language of the material */
const RES_LANG = { en:'English', pt:'Português', es:'Español', fr:'Français', 'en+pt':'English + Português (bilingual)' };
function resourceLangSheet(file, skipBuy){
  const r0 = RESOURCES.find(x => x.file === file);
  if (r0 && r0.buy && !skipBuy) { const url = r0.buy();
    return sheet(`<h2 data-noi18n>${esc(r0.title)}</h2>${bookTags(r0)}<p class="small" style="margin:6px 0 12px">How would you like it?</p>
      <div class="stack"><button class="role" data-b="pdf"><div class="area-ico">⬇</div><div><b>Download the PDF</b><div class="small muted">Free · print at home or at school</div></div></button>
      <button class="role" data-b="buy" ${url ? '' : 'disabled style="opacity:.6"'}><div class="area-ico">📖</div><div><b>Buy the printed book (hard copy)</b><div class="small muted">${url ? 'On Amazon' : 'Coming soon on Amazon'}</div></div></button></div>`, (el, close) => {
      el.querySelector('[data-b="pdf"]').onclick = () => { close(); setTimeout(() => resourceLangSheet(file, true), 250); };
      el.querySelector('[data-b="buy"]').onclick = () => { if (!url) return; close(); window.open(url, '_blank', 'noopener'); };
    });
  }
  const r = RESOURCES.find(x => x.file === file), po = PLAY_OBSERVE.find(([n, set]) => file === `Play-Observe-${n}-${set.replace(' ', '-')}`);
  const title = r ? r.title : `Play & Observe · ${po[1]}`, langs = r ? r.langs : ['en'];
  const path = l => `resources/${file}${l === 'en' || l === 'en+pt' ? '' : '-' + l.toUpperCase()}.pdf`;
  let lang = langs.includes(I18N.lang) ? I18N.lang : langs[0];
  const missing = ALL4.filter(l => !langs.includes(l) && !(langs.includes('en+pt') && (l === 'en' || l === 'pt')));
  sheet(`<h2>Download</h2><p class="small muted" style="margin-top:-4px" data-noi18n>${esc(title)}</p>
    <p class="small" style="margin:8px 0 10px">Choose the language of the material:</p>
    <div class="stack" id="rlang" style="gap:8px;margin-bottom:12px" data-noi18n>${langs.map(l => `<button type="button" class="btn ghost block" data-l="${l}" style="justify-content:flex-start;gap:10px"><span style="display:inline-flex;gap:4px">${l.split('+').map(x => `<span class="flag" style="width:24px;height:24px;display:inline-flex">${FLAGS[x]}</span>`).join('')}</span><span>${RES_LANG[l]}</span></button>`).join('')}</div>
    ${missing.length ? `<p class="tiny muted" style="margin:0 0 12px">${I18N.t('Versions in other languages are coming soon:')} <span data-noi18n>${missing.map(l => RES_LANG[l]).join(', ')}</span></p>` : ''}
    <a class="btn primary block" id="rgo" download>⬇ Download PDF</a>`, (el, close) => {
    const go = el.querySelector('#rgo');
    const set = l => { lang = l; go.href = path(l); go.setAttribute('download', path(l).split('/').pop());
      el.querySelectorAll('#rlang [data-l]').forEach(b => { const on = b.dataset.l === l; b.className = 'btn ' + (on ? 'soft' : 'ghost') + ' block'; b.lastChild.textContent = RES_LANG[b.dataset.l] + (on ? ' ✓' : ''); }); };
    set(lang);
    el.querySelector('#rlang').onclick = e => { const b = e.target.closest('[data-l]'); if (b) set(b.dataset.l); };
    go.addEventListener('click', () => setTimeout(close, 300));
  });
}
function viewWorld(){
  topbar({ back:'#/', title:'DDP around the world', sub:'Find a DDP Therapist near you' });
  render(`
    <div class="card" style="padding:14px">
      <div class="eyebrow">DDP around the world</div>
      <h2 style="margin:4px 0 8px">Where DDP is being used</h2>
      <div id="wmap" style="background:#fff;border-radius:12px;min-height:160px;display:grid;place-items:center;overflow:hidden"><span class="small muted">Loading…</span></div>
      <div class="row" style="flex-wrap:wrap;gap:10px 16px;margin-top:12px">${WROLES.map(([k, l, c]) => `<span class="small row" style="gap:6px"><i style="width:14px;height:14px;border-radius:4px;background:${c};display:inline-block"></i>${l}</span>`).join('')}<span class="small row" style="gap:6px"><i style="width:14px;height:14px;border-radius:4px;background:#E4E4E4;display:inline-block"></i>Not yet</span></div>
      <div id="wsum" class="tiny muted" style="margin-top:8px"></div>
    </div>
    ${CONFIG.waChannel ? `<a class="card" href="${CONFIG.waChannel}" target="_blank" rel="noopener" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;background:#E7F7EE;margin-top:12px">
      <div style="flex:0 0 48px;height:48px;border-radius:14px;background:#25D366;display:grid;place-items:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg></div>
      <div style="flex:1"><b>Follow the “DDP Screening” channel on WhatsApp</b><div class="small muted">News, tips and updates from Dr Suellen Balado and the DDP community around the world.</div></div><span class="chev">${svg('chevron',18)}</span></a>` : ''}
    <div class="section-head"><h2>Find a DDP Therapist</h2></div>
    <div class="card" style="padding:12px 14px">
      <label class="f"><span>Country</span>${countrySelect('wc', S.country || '', 'All countries')}</label>
      <label class="f"><span>City, neighbourhood or name</span><input class="input" id="wq" placeholder="e.g. Rio de Janeiro"></label>
      <button class="btn soft block" id="wnear">📍 Nearest to me</button>
    </div>
    <div id="wdir"><p class="small muted">Loading…</p></div>
    ${S.role === 'therapist' ? `<div class="card sky"><b>Are you a therapist using DDP?</b><p class="small" style="margin:6px 0 10px">Add your public profile so families can find you.</p><button class="btn primary block" id="wme">My public profile</button></div>`
      : `<div class="card flat small muted">Therapists who use DDP can add their public profile in Settings.</div>`}
  `, { tab:'' });
  $('#wme') && ($('#wme').onclick = dirSheet);
  let dir = [], here = null;
  const drawDir = () => {
    const box = $('#wdir'); if (!box) return;
    const c = $('#wc').value, q = $('#wq').value.trim().toLowerCase();
    let list = dir.filter(t => (!c || t.country === c) && (!q || [t.name, t.city, t.address, t.title].join(' ').toLowerCase().includes(q)));
    if (here) list = list.map(t => ({ ...t, km: t.lat != null && t.lng != null ? distKm(here, [t.lat, t.lng]) : null })).sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9));
    box.innerHTML = list.length ? list.map(t => `<div class="card row" style="gap:12px;align-items:flex-start;padding:12px 14px">
        ${t.photo ? `<img src="${esc(t.photo)}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;flex:0 0 64px">` : `<div class="avatar" style="width:64px;height:64px;flex:0 0 64px">${initials(t.name || '?')}</div>`}
        <div class="grow" style="min-width:0"><b data-noi18n>${esc(t.name)}</b>${t.title ? `<div class="tiny muted" data-noi18n>${esc(t.title)}</div>` : ''}
          <div class="small" style="margin-top:4px" data-noi18n>${esc(t.address || '')}${t.city ? `${t.address ? '<br>' : ''}${esc(t.city)}` : ''}</div>
          <div class="tiny muted" data-noi18n>${esc(countryName(t.country))}${t.km != null ? ` · ${t.km < 10 ? t.km.toFixed(1) : Math.round(t.km)} km` : ''}</div>
          <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${t.whatsapp ? `<a class="btn sm primary" target="_blank" rel="noopener" href="https://wa.me/${String(t.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(I18N.t('Hello! I found you on the DDP around the world page.'))}">WhatsApp</a>` : ''}
          ${t.address || t.city ? `<a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([t.address, t.city, countryName(t.country)].filter(Boolean).join(', '))}">See on the map</a>` : ''}
          ${AUTH && AUTH.isAdmin ? `<button class="btn sm ghost" data-rm="${esc(t.user_id)}" style="color:var(--red);border-color:var(--red)">Remove</button>` : ''}</div></div></div>`).join('')
      : `<div class="card empty"><p class="muted">${dir.length ? 'No therapist found with these filters.' : 'No therapists listed yet.'}</p></div>`;
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if (!confirm(I18N.t('Remove this therapist from the page?'))) return;
      try { await sbFetch(`/rest/v1/directory?user_id=eq.${b.dataset.rm}`, { method:'DELETE' }); dir = dir.filter(t => t.user_id !== b.dataset.rm); drawDir(); } catch(e) { toast('Could not save: ' + e.message); } });
  };
  $('#wc').onchange = drawDir; $('#wq').oninput = drawDir;
  $('#wnear').onclick = () => { if (!navigator.geolocation) return toast('Location is not available on this device');
    navigator.geolocation.getCurrentPosition(p => { here = [p.coords.latitude, p.coords.longitude]; $('#wc').value = ''; drawDir(); toast('Sorted by distance'); }, () => toast('Location is not available on this device'), { timeout: 10000 }); };
  sbFetch('/rest/v1/directory?select=*&visible=eq.true&order=name.asc', { auth: !!AUTH }).then(r => { dir = r || []; drawDir(); })
    .catch(() => { dir = []; drawDir(); });
  Promise.all([loadWorld(), sbFetch('/rest/v1/rpc/ddp_world', { method:'POST', auth: !!AUTH, body: {} }).catch(() => [])]).then(([topo, rows]) => {
    const byCode = {};
    (rows || []).forEach(r => { if (!r.country) return; const c = byCode[r.country] = byCode[r.country] || { code: r.country, roles: {}, total: 0 }; c.roles[r.role] = (c.roles[r.role] || 0) + (+r.n || 0); c.total += +r.n || 0; });
    WORLD_KNOWN.forEach(([code, role]) => { const c = byCode[code] = byCode[code] || { code, roles: {}, total: 0 }; if (!c.roles[role]) { c.roles[role] = 1; c.total += 1; } });
    const byNum = {}; (window.DDP_COUNTRIES || []).forEach(c => { if (byCode[c.code]) byNum[c.num] = byCode[c.code]; });
    const el = $('#wmap'); if (!el) return;
    el.innerHTML = worldSVG(worldPaths(topo), byNum); el.style.display = 'block';
    const cs = Object.values(byCode).sort((a, b) => b.total - a.total);
    $('#wsum').innerHTML = cs.length ? `<span>${esc(I18N.t('Countries'))}:</span> <span data-noi18n>${cs.map(c => `<b>${esc(countryName(c.code))}</b>`).join(' · ')}</span>` : '';
  }).catch(() => { const el = $('#wmap'); if (el) el.innerHTML = '<span class="small muted">The map could not be loaded. Check your connection.</span>'; });
}
function askCountry(){
  S.countryAsked = true; save();
  sheet(`<h2>🌍 Where in the world are you?</h2><p class="small muted">We are building a map of everyone who uses DDP. Only your country and how you use the app are counted.</p>
    <label class="f"><span>Country</span>${countrySelect('akC', '')}</label><button class="btn primary block" id="akOk">Save</button><button class="btn ghost block" id="akNo">Not now</button>`, (el, close) => {
    el.querySelector('#akOk').onclick = () => { const v = el.querySelector('#akC').value; if (!v) return toast('Choose your country'); S.country = v; save(); sendPresence(); close(); toast('Saved'); };
    el.querySelector('#akNo').onclick = close;
  });
}
/* Therapist's public profile on the "DDP around the world" page */
async function dirSheet(){
  if (!AUTH) return sheet(`<h2>My public profile</h2><p class="small">Sign in (or create a free account) to publish your profile on the DDP around the world page.</p><button class="btn primary block" id="dsIn">Sign in</button>`, (el, close) => { el.querySelector('#dsIn').onclick = () => { close(); authSheet(false); }; });
  let cur = {};
  try { const r = await sbFetch(`/rest/v1/directory?select=*&user_id=eq.${AUTH.user.id}`); cur = (r && r[0]) || {}; } catch(e) {}
  let photo = cur.photo || '';
  sheet(`<h2>My public profile</h2>
    <p class="small muted">This appears on the public page DDP around the world so families can find you.</p>
    <div class="row" style="gap:12px;align-items:center;margin-bottom:10px"><div id="dsPh">${photo ? `<img src="${photo}" style="width:72px;height:72px;border-radius:50%;object-fit:cover">` : `<div class="avatar" style="width:72px;height:72px">📷</div>`}</div>
      <label class="btn sm ghost" style="cursor:pointer">Add a photo<input type="file" id="dsF" accept="image/*" hidden></label></div>
    <label class="f"><span>Name</span><input class="input" id="dsN" value="${esc(cur.name || S.name || '')}"></label>
    <label class="f"><span>Title / role (optional)</span><input class="input" id="dsT" value="${esc(cur.title || '')}" placeholder="e.g. Neuropsychopedagogue"></label>
    <label class="f"><span>Address where you see children</span><input class="input" id="dsA" value="${esc(cur.address || '')}" placeholder="Street, number, room"></label>
    <label class="f"><span>City</span><input class="input" id="dsC" value="${esc(cur.city || '')}"></label>
    <label class="f"><span>Country</span>${countrySelect('dsK', cur.country || S.country || '')}</label>
    <label class="f"><span>WhatsApp for families (with country code)</span><input class="input" id="dsW" value="${esc(cur.whatsapp || '')}" inputmode="tel" placeholder="+55 21 99999-9999"></label>
    <label class="row small" style="gap:10px;margin:4px 0 12px;align-items:flex-start"><input type="checkbox" id="dsOk" ${cur.user_id ? 'checked' : ''} style="width:20px;height:20px;flex:0 0 20px"> <span>I agree to show this information publicly on the DDP around the world page. I can remove it at any time.</span></label>
    <button class="btn primary block" id="dsS">Publish</button>
    ${cur.user_id ? '<button class="btn ghost block" id="dsD" style="border-color:var(--red);color:var(--red)">Remove my profile</button>' : ''}`, (el, close) => {
    const g = id => el.querySelector(id);
    g('#dsF').onchange = e => { const f = e.target.files[0]; if (!f) return; const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => { const z = 240, sz = Math.min(img.width, img.height), cv = document.createElement('canvas'); cv.width = cv.height = z;
        cv.getContext('2d').drawImage(img, (img.width - sz) / 2, (img.height - sz) / 2, sz, sz, 0, 0, z, z); photo = cv.toDataURL('image/jpeg', 0.82); URL.revokeObjectURL(url);
        g('#dsPh').innerHTML = `<img src="${photo}" style="width:72px;height:72px;border-radius:50%;object-fit:cover">`; };
      img.onerror = () => toast('This file is not an image'); img.src = url; };
    g('#dsS').onclick = async () => {
      const body = { user_id: AUTH.user.id, name: g('#dsN').value.trim(), title: g('#dsT').value.trim(), address: g('#dsA').value.trim(), city: g('#dsC').value.trim(), country: g('#dsK').value, whatsapp: g('#dsW').value.trim(), photo, visible: true, updated_at: new Date().toISOString() };
      if (!body.name || !body.city || !body.country) return toast('Please fill in name, city and country');
      if (!g('#dsOk').checked) return toast('Please confirm the consent above.');
      g('#dsS').disabled = true;
      try { const q = encodeURIComponent([body.address, body.city, countryName(body.country)].filter(Boolean).join(', '));
        const geo = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`).then(r => r.json());
        if (geo && geo[0]) { body.lat = +geo[0].lat; body.lng = +geo[0].lon; } } catch(e) {}
      try { await sbFetch('/rest/v1/directory?on_conflict=user_id', { method:'POST', headers:{ Prefer:'resolution=merge-duplicates,return=minimal' }, body });
        if (!S.country) { S.country = body.country; save(); sendPresence(); }
        close(); toast('Your profile is published'); route();
      } catch(e) { g('#dsS').disabled = false; toast('Could not save: ' + e.message); }
    };
    const d = g('#dsD'); if (d) d.onclick = async () => { try { await sbFetch(`/rest/v1/directory?user_id=eq.${AUTH.user.id}`, { method:'DELETE' }); close(); toast('Your profile was removed'); route(); } catch(e) { toast('Could not save: ' + e.message); } };
  });
}

/* --- Children list --- */
/* Children page: select several children at once (assign to a group / professional, remove from group, delete) */
let SEL = null;   // Set of selected child ids while selecting, null otherwise
window.addEventListener('hashchange', () => { if (location.hash !== '#/children') SEL = null; });
function selItem(c){
  const on = SEL.has(c.id), k = c.classId && klass(c.classId);
  return `<div class="item" data-sel="${c.id}" role="checkbox" aria-checked="${on}" style="cursor:pointer;${on ? 'background:var(--sky-2)' : ''}">
    <div class="avatar p">${initials(c.name)}</div>
    <div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${ageMonths(c.dob)} months · ${SET[c.set].name}${k ? ' · ' + esc(k.name) : ''}</div></div>
    <span style="flex:none;width:24px;height:24px;border-radius:7px;border:2px solid ${on ? 'var(--blue)' : '#C9C1B4'};background:${on ? 'var(--blue)' : '#fff'};color:#fff;display:grid;place-items:center;font-size:15px;font-weight:700">${on ? '✓' : ''}</span></div>`;
}
function selAssignSheet(ids, mode){
  const pro = mode === 'pro', groups = S.school ? S.classes : ownGroups(), plist = pro ? pros() : [];
  if (pro ? !plist.length : !groups.length) return sheet(`<h2>${pro ? 'Assign to a professional' : 'Assign to a group'}</h2>
    <p class="small muted">${pro ? 'You have no professionals yet. Add one first: they receive an invitation and see the children you assign to them.' : 'You have no groups yet. Create one first.'}</p>
    <button class="btn primary block" id="snew">${pro ? 'Add a professional' : 'New group'}</button>`, (el, close) => el.querySelector('#snew').onclick = () => { close(); setTimeout(() => pro ? proSheet() : classSheet(), 250); });
  const gopts = e => [...proGroups(e).map(k => `<option value="${k.id}">${esc(k.name)}</option>`), `<option value="new">${esc(I18N.t('New group for this professional'))}</option>`].join('');
  sheet(`<h2>${pro ? 'Assign to a professional' : 'Assign to a group'}</h2>
    <p class="small muted">${ids.length} ${I18N.t(ids.length === 1 ? 'child selected' : 'children selected')}</p>
    ${pro ? `<label class="f"><span>Professional</span><select class="input" id="sp">${plist.map(p => `<option value="${esc(p.email)}">${esc(p.name)} · ${esc(p.email)}</option>`).join('')}</select></label>
      <label class="f"><span>Group</span><select class="input" id="sg">${gopts(plist[0].email)}</select></label>`
    : `<label class="f"><span>Group</span><select class="input" id="sg">${groups.map(k => `<option value="${k.id}">${esc(k.name)}${assignedOut(k) ? ' · 🤝 ' + esc(proName(k.assign.email)) : ''}</option>`).join('')}</select></label>`}
    <button class="btn primary block" id="sok">Save</button>`, (el, close) => {
    el.querySelector('#sp')?.addEventListener('change', e => { el.querySelector('#sg').innerHTML = gopts(e.target.value); });
    el.querySelector('#sok').onclick = () => {
      let gid = el.querySelector('#sg').value;
      if (gid === 'new'){ const e = el.querySelector('#sp').value; const k = { id: uid(), name: proName(e) + (proGroups(e).length ? ' ' + (proGroups(e).length + 1) : ''), set: 'prek', created: todayISO(), assign: { email: e, at: todayISO() } }; S.classes.push(k); gid = k.id; }
      const k = klass(gid); if (!k) return;
      ids.forEach(id => { const c = child(id); if (!c || linked(c)) return; c.classId = k.id; if (S.org !== 'clinic') c.set = k.set; });
      SEL = null; save(); close(); route(); toast('Saved'); };
  });
}
/* Family: resources recommended for the ages of the family's children (age ranges in months) */
const RES_AGES = { 'DDP-Now-Next-Then': [18, 96], 'Bloom-My-Brain-Buddy': [30, 72], 'Color-Talk-1-First-Words': [24, 48], 'Color-Talk-2-My-Day': [36, 60], 'Color-Talk-3-Story-Time': [48, 72] };
function recoResources(kids){
  const ages = kids.map(c => ageMonths(c.dob)).filter(a => a >= 0);
  const fits = ([lo, hi]) => ages.some(a => a >= lo && a <= hi);
  const pro = S.role === 'teacher' ? ['DDP-Teacher-Planner', 'DDP-Core-Learning-Centers-Checklist', 'DDP-Learning-Centers-Banners', 'DDP-Skilled-Preschool-Teacher-Checklist'] : S.role === 'therapist' ? ['DDP-Skilled-Preschool-Teacher-Checklist'] : [];
  const items = RESOURCES.filter(r => pro.includes(r.file)).map(r => ({ file: r.file, title: r.title, img: 'resources/' + r.file + '.jpg', age: null, buy: r.buy ? r.buy() : '' }));
  RESOURCES.filter(r => RES_AGES[r.file] && fits(RES_AGES[r.file])).forEach(r => items.push({ file: r.file, title: r.title, img: 'resources/' + r.file + '.jpg', square: r.series === 'ct', age: RES_AGES[r.file], buy: r.buy ? r.buy() : '' }));
  if (!ages.length) return items;
  PLAY_OBSERVE.forEach(([n, set, age]) => { const [lo, hi] = age.split('–').map(Number), f = `Play-Observe-${n}-${set.replace(' ', '-')}`;
    if (fits([lo, hi])) items.push({ file: f, title: `Play & Observe · ${set}`, img: 'resources/' + f + '.jpg', age: [lo, hi], buy: buyUrl(f) }); });
  return items;
}
function recoResourcesHTML(kids){
  const R = recoResources(kids); if (!R.length) return '';
  const ageTxt = a => !a ? `<span>${S.role === 'therapist' ? 'For your practice' : 'For your classroom'}</span>` : ageTxt2(a), ageTxt2 = ([lo, hi]) => lo >= 24 && hi % 12 === 0 && lo % 12 === 0 ? `${lo / 12}–${hi / 12} <span>years</span>` : `${lo}–${hi} <span>months</span>`;
  return `<div class="section-head" style="margin-top:18px"><h2>Recommended resources</h2><a class="tiny" href="#/resources">See all ›</a></div>
  <p class="small muted" style="margin:-4px 0 10px">${S.role === 'family' ? 'Chosen for the ages of your children.' : S.role === 'teacher' ? 'Chosen for your work and for the ages of your students.' : 'Chosen for your work and for the ages of your children.'}</p>
  <div id="reco" style="display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;scrollbar-width:none;margin-bottom:8px">
    ${R.map(r => `<div class="card" style="flex:0 0 44%;scroll-snap-align:start;margin:0;padding:10px;display:flex;flex-direction:column">
      <img src="${r.img}" alt="" loading="lazy" style="width:100%;${r.square ? 'aspect-ratio:1;' : 'aspect-ratio:.75;'}object-fit:cover;object-position:top;border-radius:6px;box-shadow:0 3px 10px rgba(36,56,75,.18);display:block">
      <b data-noi18n style="margin-top:8px;font-size:14px;line-height:1.25">${esc(r.title)}</b><div class="tiny muted" style="margin-bottom:8px">${ageTxt(r.age)}</div>
      ${r.buy ? `<a class="btn primary sm" style="margin-top:auto" target="_blank" rel="noopener" href="${r.buy}">📖 ${buyLabel(r.buy)}</a>` : `<button type="button" class="btn soft sm" style="margin-top:auto" data-pdf="${r.file}">⬇ Free PDF</button>`}</div>`).join('')}
  </div>`;
}
function viewChildren(){
  if (needRole()) return;
  topbar({ title:'Children', sub: roleLabel() });
  const list = S.children.slice().sort((a, b) => a.name.localeCompare(b.name));
  if (SEL) { [...SEL].forEach(id => { if (!child(id)) SEL.delete(id); }); return viewChildrenSelect(list); }
  render(`
    ${(() => { const d = S.children.filter(c => screeningDue(c)); return d.length ? `<div class="banner warn"><div>🔔</div><div><b>${d.length === 1 ? I18N.t('1 child has reached a new age milestone') : d.length + ' ' + I18N.t('children have reached a new age milestone')}</b> <span>(full or half year) since the last screening:</span> <span data-noi18n>${d.map(c => esc(c.name.split(' ')[0])).join(', ')}.</span> <span>It's time to redo the screening.</span></div>${dueX(d.map(c => c.id))}</div>` : ''; })()}
    ${signInNudge()}
    ${list.length > 1 ? `<div class="row between" style="margin:0 2px 8px"><span class="tiny muted">${list.length} ${I18N.t('children')}</span><button class="btn sm ghost" id="selOn" style="padding:6px 14px">☑️ Select</button></div>` : ''}
    ${list.length ? `<div class="list">${list.map(childItem).join('')}</div>` :
      `<div class="card empty"><div class="big">🌱</div><h2>No children yet</h2><p class="muted">${S.role==='teacher' ? 'Create a group to add your students, or add a single child here.' : 'Add the first child to start the screening.'}</p>
       <button class="btn primary" id="add1">Add a child</button> ${S.role==='teacher' ? '<a class="btn ghost" href="#/classes">Create a group</a>' : ''}</div>`}
    ${S.role !== 'teacher' ? recoResourcesHTML(list) + followUpCard() : ''}
  `, { tab:'#/children' });
  document.querySelectorAll('#reco [data-pdf]').forEach(b => b.onclick = () => resourceLangSheet(b.dataset.pdf, true));
  $('#add1')?.addEventListener('click', addChildSheet);
  $('#selOn')?.addEventListener('click', () => { SEL = new Set(); route(); });
  bindFollowUp();
  proFab(true);
}
function viewChildrenSelect(list){
  const canGroup = S.role !== 'family', canPro = !!S.school;
  const free = list.filter(c => !linked(c));          // a professional cannot move or delete the children of a school / clinic
  render(`
    <div class="row between" style="margin:0 2px 8px;gap:8px"><b class="small" id="selN"></b>
      <div class="row" style="gap:6px"><button class="btn sm ghost" id="selAll" style="padding:6px 12px"></button><button class="btn sm soft" id="selOff" style="padding:6px 12px">Done</button></div></div>
    <div class="list" id="sellist">${list.map(c => linked(c) ? `<div class="item" style="opacity:.55"><div class="avatar p">${initials(c.name)}</div><div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">🔒 ${esc(klass(c.classId).sharedBy.name || klass(c.classId).sharedBy.email)}</div></div></div>` : selItem(c)).join('')}</div>
    <div style="height:170px"></div>
    <div id="selbar" style="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(74px + var(--safe-b, 0px));width:calc(100% - 24px);max-width:496px;z-index:29;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 10px 30px rgba(30,50,80,.18);padding:10px;display:grid;grid-template-columns:${canGroup && canPro ? '1fr 1fr' : '1fr'};gap:8px">
      ${canGroup ? `<button class="btn primary sm" id="selGrp">Assign to a group</button>` : ''}
      ${canPro ? `<button class="btn soft sm" id="selPro">Assign to a professional</button>` : ''}
      <button class="btn ghost sm" id="selDel" style="border-color:var(--red);color:var(--red);${canGroup && canPro ? 'grid-column:1 / -1' : ''}">Delete</button>
    </div>`, { tab:'#/children' });
  const paint = () => {   // update in place: the page never redraws or jumps while ticking
    const n = SEL.size, all = n && n === free.length;
    $('#selN').textContent = n + ' ' + I18N.t(n === 1 ? 'child selected' : 'children selected');
    $('#selAll').textContent = I18N.t(all ? 'Clear' : 'Select all');
    document.querySelectorAll('#selbar button').forEach(b => b.disabled = !n);
    document.querySelectorAll('#sellist [data-sel]').forEach(it => { const on = SEL.has(it.dataset.sel); it.setAttribute('aria-checked', on); it.style.background = on ? 'var(--sky-2)' : '';
      const box = it.lastElementChild; box.style.borderColor = on ? 'var(--blue)' : '#C9C1B4'; box.style.background = on ? 'var(--blue)' : '#fff'; box.textContent = on ? '✓' : ''; });
  };
  paint();
  $('#sellist').onclick = e => { const it = e.target.closest('[data-sel]'); if (!it) return; const id = it.dataset.sel; SEL.has(id) ? SEL.delete(id) : SEL.add(id); paint(); };
  $('#selAll').onclick = () => { SEL = SEL.size && SEL.size === free.length ? new Set() : new Set(free.map(c => c.id)); paint(); };
  $('#selOff').onclick = () => { SEL = null; route(); };
  $('#selGrp')?.addEventListener('click', () => selAssignSheet([...SEL], 'group'));
  $('#selPro')?.addEventListener('click', () => selAssignSheet([...SEL], 'pro'));
  $('#selDel').onclick = () => { const ids = [...SEL];
    confirmSheet(ids.length === 1 ? I18N.t('Delete 1 child?') : I18N.t('Delete') + ' ' + ids.length + ' ' + I18N.t('children') + '?', 'All assessments and sessions for these children will be deleted. This cannot be undone.', 'Delete', () => {
      S.children = S.children.filter(c => !ids.includes(c.id)); ids.forEach(id => markDeleted(id)); SEL = null; save(); route(); toast('Deleted'); }); };
}
function roleLabel(){ if (S.school) return S.org === 'clinic' ? 'Clinic' : S.org === 'school' ? 'School' : 'School / clinic'; return { teacher:'Teacher', therapist:'Therapist', family:'Family' }[S.role] || ''; }
function childItem(c){
  if (isBaby(c)) { const s = babyStage(ageMonths(c.dob)), [bn, bt] = babyCount(c, s);
    return `<a class="item" href="#/child/${c.id}"><div class="avatar p">${initials(c.name)}</div><div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${ageMonths(c.dob)} months · 🎁 My baby's development diary</div></div><span class="chip pink">${bn}/${bt}</span><span class="chev">${svg('chevron', 18)}</span></a>`; }
  const m = ageMonths(c.dob), p = profile(c), n = assessedCount(p);
  const sug = suggestSet(m), alert = sug !== c.set && S.role !== 'teacher';
  return `<a class="item" href="#/child/${c.id}"><div class="avatar ${n===6?'':'p'}">${initials(c.name)}</div>
   <div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${m} months · ${SET[c.set].name}${c.classId && klass(c.classId) ? ' · ' + esc(klass(c.classId).name) : ''}</div></div>
   ${Object.keys(c.drafts||{}).length ? '<span class="chip pink">In progress</span>' : screeningDue(c) ? dueChip(c) : alert ? '<span class="chip amber">Set change</span>' : n===6 ? '' : `<span class="chip grey">${n}/6</span>`}<span class="chev">${svg('chevron', 18)}</span></a>`;
}
/* Age fit of a student against the class set: -1 younger, 0 fits, +1 older */
const SET_ORDER = D.sets.map(x => x.id);
function ageFit(c, k){ return Math.sign(SET_ORDER.indexOf(suggestSet(ageMonths(c.dob))) - SET_ORDER.indexOf(k.set)); }
const FIT_COL = { '-1':'#4A79A6', '1':'#B8506A' };
function fitDot(c, k){ const f = ageFit(c, k); return f ? `<span class="fitdot" style="background:${FIT_COL[f]}" title="${f < 0 ? 'Younger' : 'Older'} than the ${SET[k.set].name} range"></span>` : ''; }
function fitText(c, k){ const f = ageFit(c, k); return f ? ` · <span style="color:${FIT_COL[f]};font-weight:600">${f < 0 ? 'younger' : 'older'}: ${SET[suggestSet(ageMonths(c.dob))].name} age</span>` : ''; }
function fitKey(k, kids){
  const y = kids.filter(c => ageFit(c, k) < 0).length, o = kids.filter(c => ageFit(c, k) > 0).length;
  if (!y && !o) return '';
  return `<div class="card flat small" style="padding:12px 14px"><b>Key: age vs. the ${SET[k.set].name} set (${SET[k.set].range})</b>
    ${y ? `<div class="row" style="margin-top:6px"><span class="fitdot static" style="background:${FIT_COL[-1]}"></span><span><b>Younger</b> than the set's range (${y}) — the age fits an earlier set</span></div>` : ''}
    ${o ? `<div class="row" style="margin-top:6px"><span class="fitdot static" style="background:${FIT_COL[1]}"></span><span><b>Older</b> than the set's range (${o}) — the age fits a later set</span></div>` : ''}
    <div class="row" style="margin-top:6px"><span class="fitdot static" style="background:#fff;border-color:#C9C1B4"></span><span>No dot: the age fits the ${SET[k.set].name} set</span></div></div>`;
}
/* Overall level of a child = mean of the assessed areas (null if nothing assessed) */
function kidLevel(c){ const p = profile(c); return avg(AREAS.map(a => areaAvg(p, a.id))); }
function sortKids(list, by){
  const byName = (a, b) => a.name.localeCompare(b.name);
  if (by === 'age') return list.slice().sort((a, b) => (ageMonths(a.dob) - ageMonths(b.dob)) || byName(a, b));
  if (by === 'support') { const lv = new Map(list.map(c => [c.id, kidLevel(c)]));
    return list.slice().sort((a, b) => { const x = lv.get(a.id), y = lv.get(b.id);
      if (x == null || y == null) return (x == null) - (y == null) || byName(a, b);
      return (x - y) || byName(a, b); }); }
  return list.slice().sort(byName);
}
function classChildItem(c, k, showLevel){
  const m = ageMonths(c.dob), n = assessedCount(profile(c));
  const lv = showLevel ? kidLevel(c) : null, st = showLevel ? status(lv) : null;
  return `<a class="item" href="#/child/${c.id}"><div class="avatar ${n===6?'':'p'}" style="position:relative">${initials(c.name)}${fitDot(c, k)}</div>
   <div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${m} months${fitText(c, k)}</div>${showLevel ? `<div class="tiny" style="margin-top:2px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${COL[st.k]};margin-right:5px"></span>${st.t}${lv != null ? ' · ' + r1(lv) : ''}</div>` : ''}</div>
   ${Object.keys(c.drafts||{}).length ? '<span class="chip pink">In progress</span>' : screeningDue(c) ? dueChip(c) : n===6 ? '' : `<span class="chip grey">${n}/6</span>`}<span class="chev">${svg('chevron', 18)}</span></a>`;
}
function addChildSheet(prefClass){
  if (S.role === 'family' && S.children.length >= 3) return toast('The Family plan follows up to 3 children');
  const classes = S.classes;
  sheet(`<h2>Add a child</h2>
    <label class="f"><span>Full name</span><input class="input" id="cn" autocomplete="off"></label>
    <label class="f"><span>Date of birth</span><input class="input" id="cd" type="date" max="${todayISO()}"></label>
    <div id="agehint" class="small muted" style="margin:-6px 0 14px"></div>
    ${S.school && (classes.length || pros().length) ? `<label class="f"><span>Group or professional</span><select class="input" id="cc"><option value="">Not assigned yet</option>${classes.map(k => `<option value="${k.id}" ${prefClass===k.id?'selected':''}>${esc(k.name)}${assignedOut(k) ? ' · 🤝 ' + esc(proName(k.assign.email)) : ''}</option>`).join('')}${pros().filter(p => !proGroups(p.email).length).map(p => `<option value="pro:${esc(p.email)}">🤝 ${esc(p.name)}</option>`).join('')}</select></label><div class="tiny muted" style="margin:-8px 0 14px">The professional sees the children assigned to them, and you both follow their progress.</div>`
      : S.role !== 'family' && ownGroups().length ? `<label class="f"><span>Group</span><select class="input" id="cc"><option value="">No group</option>${ownGroups().map(k => `<option value="${k.id}" ${prefClass===k.id?'selected':''}>${esc(k.name)} (${SET[k.set].name})</option>`).join('')}</select></label>` : ''}
    <button class="btn primary block" id="ok">Save</button>`, (el, close) => {
    const hint = () => { const d = el.querySelector('#cd').value; if (!d) return el.querySelector('#agehint').textContent = '';
      const m = ageMonths(d); el.querySelector('#agehint').innerHTML = S.role === 'family' && m < 24 ? `Age: <b>${ageLabel(m)}</b> · <span>🎁 Bonus for families</span>: <b>My baby's development diary</b>`
        : `Age: <b>${ageLabel(m)}</b> · Suggested set: <b>${SET[suggestSet(m)].name}</b>${m < 18 || m > 96 ? ' · <span style="color:var(--red)">outside the age range of the rubric sets</span>' : ''}`; };
    el.querySelector('#cd').oninput = hint;
    el.querySelector('#ok').onclick = () => {
      const name = el.querySelector('#cn').value.trim(), dob = el.querySelector('#cd').value;
      if (!name || !dob) return toast('Please fill in name and date of birth');
      let classId = el.querySelector('#cc')?.value || '';
      if (classId.startsWith('pro:')) classId = groupForPro(classId.slice(4)).id;
      const set = classId && S.org !== 'clinic' ? klass(classId).set : suggestSet(ageMonths(dob));
      const c = { id: uid(), name, dob, set, classId, records: [], sessions: [], created: todayISO() };
      S.children.push(c); save(); close(); toast('Child added');
      location.hash = '#/child/' + c.id;
    };
  });
}

/* ---------- My baby's development diary (family bonus, 2 to 24 months) ---------- */
const BABY = () => window.DDP_BABY || { areas: [], general: [], stages: [] };
const isBaby = c => S.role === 'family' && ageMonths(c.dob) < 24;
const babyStageLabel = m => m === 24 ? I18N.t('2 years') : m + ' ' + I18N.t('months');
const babyStage = m => { const st = BABY().stages; let cur = st[0]; st.forEach(s => { if (m >= s.m) cur = s; }); return cur; };
const babyChecks = (c, m) => (((c.baby || {}).checks || {})[m]) || {};
const babyCount = (c, s) => { const ch = babyChecks(c, s.m); let n = 0, t = 0; BABY().areas.forEach(([a]) => { (s.items[a] || []).forEach((_, i) => { t++; if ((ch[a] || [])[i]) n++; }); }); return [n, t]; };
const BABY_ICON = { social: 'heart', language: 'chat', cognitive: 'brain', motor: 'hand' };
function babyGeneralHTML(){
  const g = BABY().general;
  return `<p class="small">${g[0]}</p><p class="small" style="margin-bottom:4px"><b>${g[1]}</b></p><ol class="small" style="margin:0 0 8px;padding-left:20px">${g.slice(2, 7).map(x => `<li>${x}</li>`).join('')}</ol>${g.slice(7).map(x => `<p class="small">${x}</p>`).join('')}`;
}
function babyGift(c){
  c.baby = c.baby || {}; c.baby.gift = todayISO(); save();
  sheet(`<div style="text-align:center"><div style="font-size:64px;line-height:1;margin:6px 0 4px">🎁</div><h2>🎁 A gift for your family!</h2>
    <p class="small">Because your child is under 2, you get the Baby development diary by Dr Suellen Balado: milestone checklists from 2 to 24 months and ideas to support your baby's development at home.</p></div>
    <button class="btn primary block" id="bgOpen">Open my gift</button><button class="btn ghost block" id="bgLater">Later</button>`, (el, close) => {
    el.querySelector('#bgOpen').onclick = () => { close(); location.hash = '#/child/' + c.id + '/baby'; };
    el.querySelector('#bgLater').onclick = close;
  });
}
function babyConsent(c, then){
  sheet(`<h2>General guidelines</h2><div style="max-height:52vh;overflow:auto;padding-right:4px">${babyGeneralHTML()}</div>
    <label class="row small" style="gap:10px;margin:10px 0 12px;align-items:flex-start"><input type="checkbox" id="bcOk" style="width:22px;height:22px;flex:0 0 22px"> <span>I have read the general guidelines and I am aware of and agree with them.</span></label>
    <button class="btn primary block" id="bcGo">Start the diary</button>`, (el, close) => {
    el.querySelector('#bcGo').onclick = () => { if (!el.querySelector('#bcOk').checked) return toast('Please confirm that you have read the guidelines');
      c.baby = c.baby || {}; c.baby.consent = new Date().toISOString(); save(); close(); then && then(); };
  });
}
/* Progress chart: % of milestones ticked at each stage, plus the current stage by area */
function babyProgressHTML(c, focusM){
  const B = BABY(), m = ageMonths(c.dob), cur = babyStage(m), fm = focusM || cur.m;
  const W = 340, H = 170, x0 = 30, y0 = 14, ch = 120, bw = (W - x0 - 6) / B.stages.length;
  let g = '';
  [0, 50, 100].forEach(p => { const y = y0 + ch - ch * p / 100; g += `<line x1="${x0}" y1="${y}" x2="${W - 4}" y2="${y}" stroke="#E3DBCF" stroke-width="1"/><text x="${x0 - 4}" y="${y + 3}" text-anchor="end" font-size="9" fill="#9AA6B2" font-family="Montserrat">${p}%</text>`; });
  B.stages.forEach((st, i) => {
    const [n, t] = babyCount(c, st), pc = t ? n / t : 0, x = x0 + i * bw + bw * 0.18, w = bw * 0.64, h = Math.max(pc ? 3 : 0, ch * pc), y = y0 + ch - h;
    const col = pc === 1 ? '#2F7D5B' : pc > 0 ? '#E0A43A' : '#D9D2C7', fut = st.m > m;
    g += `<rect x="${x}" y="${y0}" width="${w}" height="${ch}" rx="5" fill="${fut ? '#F6F2EC' : '#F1ECE4'}"/>`;
    if (h) g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${col}"/>`;
    if (n) g += `<text x="${x + w / 2}" y="${y - 4}" text-anchor="middle" font-size="9" font-weight="700" fill="#24384B" font-family="Montserrat">${Math.round(pc * 100)}%</text>`;
    g += `<text x="${x + w / 2}" y="${y0 + ch + 14}" text-anchor="middle" font-size="10" font-weight="${st.m === fm ? 700 : 500}" fill="${st.m === fm ? '#355A7C' : '#5B6B7B'}" font-family="Montserrat">${st.m}m</text>`;
    if (st.m === cur.m) g += `<circle cx="${x + w / 2}" cy="${y0 + ch + 24}" r="3" fill="#B8506A"/>`;
  });
  const st = B.stages.find(x => x.m === fm) || cur, chk = babyChecks(c, st.m);
  const rows = B.areas.map(([a, name]) => { const t = (st.items[a] || []).length, n = (chk[a] || []).filter(Boolean).length, pc = t ? n / t : 0;
    return `<div style="margin:6px 0"><div class="row between tiny"><span>${name}</span><b>${n}/${t}</b></div><div style="height:7px;background:#EEE8DE;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:${pc * 100}%;background:${pc === 1 ? '#2F7D5B' : '#E0A43A'}"></i></div></div>`; }).join('');
  return `<div class="eyebrow">Progress</div>
    <svg viewBox="0 0 ${W} ${H + 12}" width="100%" role="img" aria-label="Progress" data-noi18n>${g}</svg>
    <div class="row tiny muted" style="gap:12px;flex-wrap:wrap;margin:2px 0 8px"><span class="row" style="gap:5px"><i style="width:10px;height:10px;border-radius:3px;background:#2F7D5B;display:inline-block"></i>All ticked</span><span class="row" style="gap:5px"><i style="width:10px;height:10px;border-radius:3px;background:#E0A43A;display:inline-block"></i>In progress</span><span class="row" style="gap:5px"><i style="width:8px;height:8px;border-radius:50%;background:#B8506A;display:inline-block"></i>Current age</span></div>
    <div class="tiny muted" style="margin-top:4px">${babyStageLabel(st.m)} · <span>by area</span></div>${rows}`;
}
function babyHomeCard(c){
  const m = ageMonths(c.dob), s = babyStage(m), [n, t] = babyCount(c, s);
  return `<div class="card pink">
    <div class="row between"><div><div class="eyebrow">🎁 Bonus for families</div><b>My baby's development diary</b><div class="tiny muted">by Dr Suellen Balado · 2 to 24 months</div></div></div>
    <div class="small" style="margin-top:8px"><span>Current stage</span>: <b>${babyStageLabel(s.m)}</b> · ${n}/${t} <span>milestones ticked</span></div>
    <a class="btn primary block" style="margin-top:10px" href="#/child/${c.id}/baby">${(c.baby || {}).consent ? 'Continue the diary' : 'Open the diary'}</a></div>`;
}
function viewBabyHome(c){
  const m = ageMonths(c.dob);
  topbar({ back:'#/children', title: c.name, sub: `${m} months · My baby's development diary`, actions: `<button class="iconbtn" id="edit" aria-label="Edit">${svg('edit')}</button>` });
  render(`
    ${babyHomeCard(c)}
    ${(c.baby || {}).checks ? `<div class="card">${babyProgressHTML(c)}</div>` : ''}
    <div class="card sky small">The DDP screening starts at 2 years. Until then, follow your baby with this diary.</div>
    <div class="small muted" style="margin:4px 2px 12px">Born ${fmtDate(c.dob)}</div>
  `, { tab:'#/children' });
  $('#edit').onclick = () => editChildSheet(c);
  if (!(c.baby || {}).gift) setTimeout(() => babyGift(c), 300);
}
function viewBaby(id, stageM){
  const c = child(id); if (!c) return location.hash = '#/children';
  const m = ageMonths(c.dob), B = BABY();
  if (!(c.baby || {}).consent) { if (m >= 24 && !(c.baby || {}).checks) return location.hash = '#/child/' + c.id; viewBabyShell(c); return babyConsent(c, () => viewBaby(id, stageM)); }
  const cur = babyStage(m), s = B.stages.find(x => x.m === +stageM) || cur;
  topbar({ back:'#/child/' + c.id, title: "My baby's development diary", sub: c.name });
  const ch = babyChecks(c, s.m), [n, t] = babyCount(c, s), past = m >= s.m;
  const chips = () => B.stages.map(x => { const [a, b] = babyCount(c, x);
      return `<a class="chip ${x.m === s.m ? 'set' : ''}" style="white-space:nowrap;text-decoration:none;${x.m === s.m ? 'font-weight:700' : ''}" href="#/child/${c.id}/baby/${x.m}">${babyStageLabel(x.m)}${a ? ` · ${a}/${b}` : ''}${x.m === cur.m ? ' ●' : ''}</a>`; }).join('');
  const warn = (n, t) => past && n < t && (n > 0 || s.m < cur.m) ? `<div class="banner warn"><div>🔔</div><div class="small">Some milestones of this age are not ticked yet. Act early: talk to your paediatrician.</div></div>` : '';
  render(`
    <div id="bChips" style="display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 12px">${chips()}</div>
    <div class="card" id="bProg">${babyProgressHTML(c, s.m)}</div>
    ${s.intro ? `<div class="card sky small"><b>${s.intro}</b></div>` : ''}
    ${s.assess ? `<div class="banner info"><div>🩺</div><div>${s.assess}</div></div>` : ''}
    <div class="card">
      <div class="eyebrow">${babyStageLabel(s.m)}${s.m === cur.m ? ' · <span>Current stage</span>' : m < s.m ? ' · <span>Coming up</span>' : ''}</div>
      <h2 style="margin:4px 0 2px">What most babies do at this age</h2><p class="small muted" style="margin:0 0 6px">Tick the skills your baby already has</p>
      <div class="tiny muted"><span id="bCnt">${n}/${t}</span> <span>milestones ticked</span></div>
    </div>
    <div id="bWarn">${warn(n, t)}</div>
    ${B.areas.map(([a, name]) => `<div class="card"><div class="row" style="gap:10px;margin-bottom:6px"><div class="area-ico">${svg(BABY_ICON[a] || 'heart')}</div><b>${name}</b></div>
      ${(s.items[a] || []).map((txt, i) => `<label class="row small" style="gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)"><input type="checkbox" data-a="${a}" data-i="${i}" ${(ch[a] || [])[i] ? 'checked' : ''} style="width:22px;height:22px;flex:0 0 22px;margin-top:1px"><span>${txt}</span></label>`).join('')}</div>`).join('')}
    <details class="card acc"><summary><b>${s.support_title}</b></summary>
      ${B.areas.map(([a, name]) => `<div style="margin-top:10px"><div class="eyebrow">${name}</div><p class="small" style="margin:4px 0 0">${s.support[a]}</p></div>`).join('')}</details>
    ${s.extras ? `<details class="card acc"><summary><b>Extra tips</b></summary>${s.extras.map(([h, x]) => `<div style="margin-top:10px"><div class="eyebrow">${h}</div><p class="small" style="margin:4px 0 0">${x}</p></div>`).join('')}</details>` : ''}
    <p class="tiny muted" style="margin:4px 2px">Talk to your paediatrician if your baby has not reached these milestones, has lost skills or if you have any other concern.</p>
    <button class="btn ghost block" id="bGen">See the general guidelines</button>
  `, { tab:'#/children' });
  document.querySelectorAll('[data-a]').forEach(cb => cb.onchange = () => {
    c.baby.checks = c.baby.checks || {}; const st = c.baby.checks[s.m] = c.baby.checks[s.m] || {}, arr = st[cb.dataset.a] = st[cb.dataset.a] || [];
    arr[+cb.dataset.i] = cb.checked; c.baby.updated = todayISO(); save();
    // update the counters and the chart in place, so the page stays where it is
    const [n2, t2] = babyCount(c, s);
    $('#bCnt').textContent = `${n2}/${t2}`; $('#bWarn').innerHTML = warn(n2, t2); $('#bChips').innerHTML = chips(); $('#bProg').innerHTML = babyProgressHTML(c, s.m);
  });
  $('#bGen').onclick = () => sheet(`<h2>General guidelines</h2>${babyGeneralHTML()}<p class="tiny muted">✓ ${fmtDate(c.baby.consent.slice(0, 10))}</p>`);
}
function viewBabyShell(c){ topbar({ back:'#/child/' + c.id, title: "My baby's development diary", sub: c.name }); render(`<div class="card small muted">General guidelines</div>`, { tab:'#/children' }); }
function babyGraduation(c){
  c.baby.graduated = todayISO(); save();
  sheet(`<div style="text-align:center"><div style="font-size:60px;line-height:1;margin:6px 0">🎉🎂</div><h2>🎉 Happy 2nd birthday!</h2>
    <p><b>Congratulations on this milestone! And thank you for letting us be part of your child's growth.</b></p>
    <p class="small">From now on, development is followed with the DDP rubrics: a more structured screening with six areas and 33 strands, a radar profile and next steps for home. The baby diary stays saved on the child's page.</p></div>
    <button class="btn primary block" id="bgGo">Start the DDP screening</button><button class="btn ghost block" id="bgL">Later</button>`, (el, close) => {
    el.querySelector('#bgGo').onclick = () => { close(); location.hash = '#/child/' + c.id + '/assess'; };
    el.querySelector('#bgL').onclick = close;
  });
}

/* --- Child detail --- */
function viewChild(id){
  const c = child(id); if (!c) return location.hash = '#/children';
  if (isBaby(c)) return viewBabyHome(c);
  const m = ageMonths(c.dob), p = profile(c), n = assessedCount(p), sug = suggestSet(m);
  if (S.role === 'family' && c.baby && (c.baby.gift || c.baby.consent) && !c.baby.graduated) setTimeout(() => babyGraduation(c), 400);
  topbar({ back: c.classId && klass(c.classId) && (S.role === 'teacher' || sharedIn(klass(c.classId))) ? '#/class/' + c.classId : '#/children', title: c.name, sub: `${m} months · ${SET[c.set].name}`,
    actions: `<button class="iconbtn" id="edit" aria-label="Edit">${svg('edit')}</button>` });
  const exp = expectedScore(c.set, m);
  const last = lastDate(c);
  const due = last && (Date.now() - new Date(last).getTime()) > 182 * 864e5;
  const plan = sessionPlan(c);
  const vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)]));
  render(`
    ${sharedTopHTML(c)}
    ${sug !== c.set && S.role !== 'teacher' ? `<div class="banner warn"><div>🔔</div><div><b>Set transition suggested:</b> ${SET[c.set].name} → ${SET[sug].name} (${m} months). <button class="btn sm soft" id="applyset" style="margin-top:8px">Switch to ${SET[sug].name}</button></div></div>` : ''}
    ${Object.values(c.drafts || {}).map(d => { const ar = d.key.startsWith('session:') ? AREAS.find(x => x.id === d.key.slice(8)) : null, rated = Object.values(d.scores).reduce((t, v) => t + v.filter(Boolean).length, 0), tot = ar ? ar.strands.length : 33;
      return `<div class="banner pink"><div>📝</div><div style="flex:1"><b>Unfinished ${ar ? W().session + ' (' + ar.short + ')' : 'screening'}</b> · ${rated} of ${tot} strands rated · ${fmtDate(new Date(d.updated).toISOString().slice(0,10))}
      <div class="row" style="margin-top:8px;gap:8px"><a class="btn sm primary" href="#/child/${c.id}/assess${ar ? '/' + ar.id : ''}">Continue</a><button class="btn sm ghost" data-discard="${d.key}" style="padding:8px 12px">Discard</button></div></div></div>`; }).join('')}
    ${(() => { const d = screeningDue(c); return d ? `<div class="banner warn"><div>🔔</div><div style="flex:1"><b>Time to redo the screening.</b> <span>${esc(c.name.split(' ')[0])} turned ${d.label} on ${fmtDate(d.date)}; the last complete screening was on ${fmtDate(d.lastDate)}.</span>
      <div style="margin-top:8px"><a class="btn sm primary" href="#/child/${c.id}/assess">Start a new screening</a></div></div>${dueX([c.id])}</div>` : ''; })()}
    <div class="card">
      <div class="row between"><div><div class="eyebrow">Profile</div><b>${n === 6 ? 'Screening complete' : `${n} of 6 areas assessed`}</b></div>${setChip(c.set)}</div>
      ${p.live && p.live.length ? `<div class="tiny" style="margin-top:6px;color:var(--pink-ink)">✎ Includes ${p.live.length} area${p.live.length > 1 ? 's' : ''} from the questionnaire in progress (${p.live.map(a => AREAS.find(x => x.id === a).short).join(', ')}).</div>` : ''}
      <div class="small muted" style="margin-top:4px">Born ${fmtDate(c.dob)} · Expected for age: <b>${LV[exp-1]} (${exp})</b>${last ? ` · Updated ${fmtDate(last)}` : ''}</div>
      ${n ? `<div style="margin-top:6px">${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}</div>
      <div class="legend-row"><span><i></i>${esc(c.name.split(' ')[0])}</span><span><i class="d"></i>Goal: Proficient</span></div>` : ''}
      <a class="btn primary sm block" style="margin-top:8px" href="#/child/${c.id}/assess">${c.drafts?.full ? 'Continue screening' : n ? 'Full reassessment' : 'Full screening'}</a>
      <div class="grid2" style="margin-top:8px">
        <a class="btn soft sm ${n ? '' : 'disabled'}" href="${n ? '#/child/' + c.id + '/report' : 'javascript:void 0'}" ${n ? '' : 'style="opacity:.45;pointer-events:none"'}>View report</a>
        ${(() => { const h = historySteps(c).length > 1; return `<a class="btn soft sm" href="${h ? '#/child/' + c.id + '/progress' : 'javascript:void 0'}" ${h ? '' : 'style="opacity:.45;pointer-events:none"'}>View progress</a>`; })()}
      </div>
    </div>

    ${n ? childSummary(c) : ''}
    ${n ? `<button class="card row" id="shareParentC" style="width:100%;border:0;text-align:left;cursor:pointer;gap:12px;font:inherit;color:inherit"><span style="font-size:24px">🔗</span><span style="flex:1"><b>Share this report</b><span class="tiny muted" style="display:block">${S.role === 'family' ? 'With the other parent, the teacher or the therapist: read-only, no account needed' : 'With the family or another professional: read-only, no account needed'}</span></span><span class="chev">${svg('chevron', 18)}</span></button>
    ${myShares(c).length ? `<button class="btn ghost block sm" id="stopShareC" style="margin:-4px 0 12px;color:var(--red);border-color:var(--red)">🔒 <span>Stop sharing</span> (${myShares(c).length})</button>` : ''}` : ''}
    ${c.baby && c.baby.consent ? `<a class="card row between" href="#/child/${c.id}/baby" style="text-decoration:none;color:inherit"><div><b>Baby diary (0–2 years)</b><div class="tiny muted">My baby's development diary</div></div><span class="chev">${svg('chevron',18)}</span></a>` : ''}

    ${S.role !== 'teacher' || !c.classId ? sessionCard(c, plan) : ''}


    ${(() => { const sc = screenings(c), full = new Set(sc.map(r => r.ts));
      return (c.records||[]).length ? `${sc.length ? `<div class="section-head"><h2>Saved screenings</h2><span class="tiny muted">${sc.length}</span></div><div class="list">${sc.slice().reverse().map((r, i) => `<a class="item" href="#/child/${c.id}/report${i ? '/' + r.ts : ''}"><div class="avatar">${svg('book',20)}</div><div class="grow"><b>${fmtDate(r.date)}${i ? '' : ' · latest'}</b><div class="tiny muted">${SET[r.set].name} · ${r.age} months · ${r.kind === 'class' ? 'group assessment' : r.kind === 'session' ? 'completed over ' + W().sessions : 'screening'}</div></div><span class="chev">${svg('chevron',18)}</span></a>`).join('')}</div>` : ''}
      <div class="section-head"><h2>History</h2></div><div class="card"><div class="timeline">${(c.records||[]).slice().reverse().map(r => `<div class="tl done"><b class="small">${fmtDate(r.date)}</b> · <span class="small">${r.kind === 'session' ? W().Session + ' ' + r.session + ' · ' : r.kind === 'class' ? 'Group assessment · ' : ''}${full.has(r.ts) ? 'Complete screening' : Object.keys(r.scores).map(a => AREAS.find(x => x.id === a).short).join(', ')}</span>${r.note ? `<div class="tiny muted">${esc(r.note)}</div>` : ''}</div>`).join('')}</div></div>` : ''; })()}
  `, { tab:'#/children' });
  $('#applyset')?.addEventListener('click', () => { c.set = sug; save(); toast('Set updated to ' + SET[sug].name); route(); });
  $('#edit').onclick = () => editChildSheet(c);
  $('#shareParentC')?.addEventListener('click', () => parentShareSheet(c));
  $('#sharedIn')?.addEventListener('click', () => sharedListSheet(c));
  $('#stopShareC')?.addEventListener('click', () => stopShareSheet(c));
  syncMyShares(c);
  if ((c.shared || []).some(x => x.shareId) && !SHARED_CHECKED[c.id]) { SHARED_CHECKED[c.id] = 1; refreshSharedIn(c).then(r => { if (r !== 'same' && location.hash === '#/child/' + c.id) route(); }); }
  document.querySelectorAll('[data-discard]').forEach(btn => btn.addEventListener('click', () => confirmSheet('Discard the unfinished questionnaire?', 'Answers that were not saved will be lost.', 'Discard', () => { delete c.drafts[btn.dataset.discard]; save(); route(); })));
  $('#startsession')?.addEventListener('click', () => location.hash = `#/child/${c.id}/assess/${plan.area.id}`);
  let goNext = false; try { goNext = sessionStorage.getItem('ddp.gonext') === c.id; sessionStorage.removeItem('ddp.gonext'); } catch(e) {}
  if (goNext) setTimeout(() => document.getElementById('nextstep')?.scrollIntoView({ behavior:'smooth', block:'start' }), 250);
  $('#focusSel')?.addEventListener('change', e => { c.focusArea = e.target.value || null; save(); route(); });
}
/* Intervention recommendation: Dr Suellen Balado's activities, full materials list and environment check per area */
function interventionHTML(list, vals, open){
  if (!list.length) return `<div class="card sky small" style="margin-bottom:14px">No area below the goal (Proficient). Keep offering open-ended challenges.</div>`;
  return list.map(a => `<details class="card acc" ${open ? 'open' : ''} style="margin-bottom:10px"><summary><div class="row">${areaIcon(a)}<div style="flex:1;min-width:0"><b class="small">${a.name}</b><div>${stChip(vals[a.id])}</div></div><b>${r1(vals[a.id])}</b><span class="chev">${svg('chevron',16)}</span></div></summary>
    <div class="small" style="margin-top:10px">
      <b>Activities</b><ul style="margin:4px 0 10px;padding-left:18px">${a.activities.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <b>Materials</b><ul style="margin:4px 0 10px;padding-left:18px">${a.materials.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <b>Environment check</b><ul style="margin:4px 0 10px;padding-left:18px">${a.environment.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="tiny muted" style="font-style:italic">${esc(a.rationale)}</div>
    </div></details>`).join('');
}
function prIntervention(list, vals){
  if (!list.length) return `<p style="font-size:10pt">${L('No area is below the goal (Proficient). Keep offering open-ended challenges.', 'Nenhuma área está abaixo da meta (Proficiente). Continue oferecendo desafios abertos.', 'Ninguna área está por debajo de la meta (Competente). Sigue ofreciendo retos abiertos.')}</p>`;
  const ul = arr => `<ul style="margin:3px 0 6px;padding-left:15px">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return list.map(a0 => { const a = loc(a0); return `<div class="pr-avoid" style="margin-bottom:12px;border:1px solid var(--line);border-radius:8px;padding:8px 10px">
    <div style="font-weight:700;color:var(--blue);font-size:10.5pt">${a.name} <span style="font-weight:500;color:var(--mute);font-size:9pt">· ${r1(vals[a.id])} · ${status(vals[a.id]).t}</span></div>
    <div style="display:flex;gap:14px;font-size:8.8pt"><div style="flex:1"><b>${L('Activities', 'Atividades', 'Actividades')}</b>${ul(a.activities)}<b>${L('Environment check', 'Checklist do ambiente', 'Revisión del entorno')}</b>${ul(a.environment)}</div><div style="flex:1.15"><b>${L('Materials', 'Materiais', 'Materiales')}</b>${ul(a.materials)}</div></div>
    <div style="font-size:8.3pt;color:var(--mute);font-style:italic">${esc(a.rationale)}</div></div>`; }).join('');
}
function childSummary(c, reportHref){
  const p = profile(c), vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)]));
  const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL).sort((x, y) => vals[x.id] - vals[y.id]);
  const diff = AREAS.filter(a => isAdv(vals[a.id]));
  const mk = markers(c), below = mk.filter(x => x.type === 'below').length, above = mk.filter(x => x.type === 'above').length;
  const k = c.classId && klass(c.classId) ? klass(c.classId) : { set: c.set }, f = ageFit(c, k);
  return `<div class="section-head"><h2>Summary</h2>${reportHref === false ? '' : `<a class="small" href="${reportHref || '#/child/' + c.id + '/report'}">Full report ›</a>`}</div>
  <div class="card">
    ${AREAS.map(a => `<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line)"><span class="small" style="flex:1;font-weight:600">${a.name}</span><b class="small" style="width:34px;text-align:right;color:${barColor(vals[a.id])}">${r1(vals[a.id])}</b><span style="width:12px"></span>${vals[a.id] == null ? '<span class="chip grey">Not assessed</span>' : `<span class="dot ${status(vals[a.id]).k}" title="${status(vals[a.id]).t}"></span>`}</div>`).join('')}
    <div style="margin-top:12px" class="small">
      ${need.filter(a => status(vals[a.id]).k === 'red').length ? `<div style="margin-bottom:6px">🔴 <b>Needs intervention:</b> ${need.filter(a => status(vals[a.id]).k === 'red').map(a => a.short).join(', ')}</div>` : ''}
      ${need.filter(a => status(vals[a.id]).k === 'yellow').length ? `<div style="margin-bottom:6px">🟡 <b>Needs support:</b> ${need.filter(a => status(vals[a.id]).k === 'yellow').map(a => a.short).join(', ')}</div>` : ''}
      ${need.length ? '' : `<div style="margin-bottom:6px">🟢 <b>No area below the goal.</b></div>`}
      ${diff.length ? `<div style="margin-bottom:6px">🔵 <b>Advanced:</b> ${diff.map(a => a.short).join(', ')}</div>` : ''}
      ${below || above ? `<div style="margin-bottom:6px">${below ? `⚠️ ${below} strand${below>1?'s':''} below the group but adequate for age` : ''}${below && above ? ' · ' : ''}${above ? `⭐ ${above} strand${above>1?'s':''} above the group but adequate for age` : ''}</div>` : ''}
      ${f ? `<div style="margin-bottom:6px"><span class="fitdot static" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${FIT_COL[f]};vertical-align:middle"></span> <b>${f < 0 ? 'Younger' : 'Older'} than the group:</b> the age fits the ${SET[suggestSet(ageMonths(c.dob))].name} set</div>` : ''}
    </div>
    <hr><div class="eyebrow" style="margin-bottom:8px">Intervention recommendation</div>
    ${need.length ? need.map(a => `<div class="row between small" style="padding:4px 0"><span>${status(vals[a.id]).k === 'red' ? '🔴' : '🟡'} ${a.name}</span>${reportHref === false ? '' : `<a href="${reportHref || '#/child/' + c.id + '/report'}" style="white-space:nowrap">See list ›</a>`}</div>`).join('') : '<div class="small">No area below the goal.</div>'}
  </div>`;
}
function sessionPlanHTML(a, assessing){
  const ul = arr => `<ul style="margin:4px 0 10px;padding-left:18px">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return `<div class="card flat" style="background:var(--sky-3);border-color:var(--sky-2);padding:12px 14px;margin:12px 0">
    <div class="eyebrow" style="color:var(--blue)">Intervention plan</div>
    <div class="small" style="margin-bottom:8px"><b>Use this set of materials</b> for ${a.name}${assessing ? ' while you observe the child' : ''}:</div>
    <div class="small"><b>Activities</b>${ul(a.activities)}<b>Materials</b>${ul(a.materials)}<b>Environment check</b>${ul(a.environment)}</div>
    <div class="tiny muted" style="font-style:italic">${esc(a.rationale)}</div></div>`;
}
function sessionCard(c, plan){
  if (plan.type === 'assessment') return `<div class="section-head" id="nextstep"><h2>${W().next}</h2><span class="chip pink">${W().Session} ${plan.n}</span></div>
    <div class="card session-card"><div class="row">${areaIcon(plan.area)}<div><div class="eyebrow">Assessment ${W().session}</div><b>${plan.area.name}</b></div></div>
    <p class="small muted" style="margin-top:10px">${W().Sessions} 1 to 6 assess one area each. After all six, the app plans the next ${W().sessions} from the areas that need the most support.</p>
    ${sessionPlanHTML(plan.area, true)}
    <button class="btn primary block" id="startsession">Assess ${plan.area.short} now</button></div>`;
  const sc = profile(c).scores[plan.area.id];
  return `<div class="section-head" id="nextstep"><h2>${W().next}</h2><span class="chip pink">${W().Session} ${plan.n}</span></div>
    <div class="card session-card">
      <div class="row" style="flex-wrap:wrap">${areaIcon(plan.area)}<div style="flex:1 1 140px;min-width:0"><div class="eyebrow">Focus area</div><b>${plan.area.name}</b></div>${stChip(avg(sc))}</div>
      <hr>
      ${plan.focus.map(f => { const next = Math.min(4, f.v + 1); const txt = D.rubrics[c.set][plan.area.id][f.i][next - 1];
        return `<div style="margin-bottom:12px"><div class="row between"><b class="small">${esc(f.s)}</b><span class="chip ${status(f.v).k}">${LV[f.v-1]}</span></div>
        <div class="goal-box">${f.v >= 4 ? '<b>Extend:</b> keep offering open, more complex challenges in this strand.' : `<b>Next step (${LV[next-1]}):</b> ${esc(txt)}`}</div></div>`; }).join('')}
      ${sessionPlanHTML(plan.area, false)}
      <label class="f"><span>Intervention focus</span><select class="input" id="focusSel"><option value="">Automatic (area that needs the most support)</option>${AREAS.map(a => `<option value="${a.id}" ${c.focusArea===a.id?'selected':''}>${a.name}</option>`).join('')}</select></label>
      <button class="btn primary block" id="startsession">${W().end} ${plan.area.short}</button>
    </div>`;
}
function areaBar(a, v){
  const pct = v ? (v / 4) * 100 : 0;
  return `<div class="areabar"><div class="t"><span>${a.name}</span><span class="muted">${r1(v)}</span></div><div class="bar"><i style="width:${pct}%;background:${barColor(v)}"></i><span class="goal" title="Goal: Proficient"></span></div></div>`;
}
function editChildSheet(c){
  sheet(`<h2>Edit child</h2>
    <label class="f"><span>Full name</span><input class="input" id="cn" value="${esc(c.name)}"></label>
    <label class="f"><span>Date of birth</span><input class="input" id="cd" type="date" value="${c.dob}" max="${todayISO()}"></label>
    <label class="f"><span>Rubric set ${S.role==='family' ? '(automatic by age)' : ''}</span><div class="seg" id="sets">${D.sets.map(s => `<button data-s="${s.id}" class="${c.set===s.id?'on':''}" ${S.role==='family'?'disabled':''}>${s.name}</button>`).join('')}</div></label>
    ${linked(c) ? `<div class="banner info"><div>🤝</div><div><b data-noi18n>${esc(klass(c.classId).sharedBy.name || klass(c.classId).sharedBy.email)}</b><div>This child belongs to the school or clinic. Only they can move or delete this child.</div></div></div>`
      : S.role !== 'family' && (S.school ? S.classes : ownGroups()).length ? `<label class="f"><span>Group</span><select class="input" id="cc"><option value="">No group</option>${(S.school ? S.classes : ownGroups()).map(k => `<option value="${k.id}" ${c.classId===k.id?'selected':''}>${esc(k.name)}${assignedOut(k) ? ' · 🤝 ' + esc(proName(k.assign.email)) : ''}</option>`).join('')}</select></label>` : ''}
    <button class="btn primary block" id="ok">Save</button>
    ${linked(c) ? '' : '<button class="btn ghost block" id="del" style="margin-top:10px;border-color:var(--red);color:var(--red)">Delete child</button>'}`, (el, close) => {
    let set = c.set;
    el.querySelector('#sets').onclick = e => { const b = e.target.closest('[data-s]'); if (!b || b.disabled) return; set = b.dataset.s; el.querySelectorAll('#sets button').forEach(x => x.classList.toggle('on', x === b)); };
    el.querySelector('#ok').onclick = () => { c.name = el.querySelector('#cn').value.trim() || c.name; c.dob = el.querySelector('#cd').value || c.dob; c.set = S.role === 'family' ? suggestSet(ageMonths(c.dob)) : set; if (el.querySelector('#cc')) c.classId = el.querySelector('#cc').value; save(); close(); route(); };
    el.querySelector('#del') && (el.querySelector('#del').onclick = () => { close(); confirmSheet('Delete ' + c.name + '?', 'All assessments and sessions for this child will be removed from this device.', 'Delete', () => { S.children = S.children.filter(x => x !== c); markDeleted(c.id); save(); location.hash = '#/children'; }); });
  });
}

/* --- Individual questionnaire --- */
function viewAssess(id, onlyArea){
  const c = child(id); if (!c) return location.hash = '#/children';
  const plan = sessionPlan(c);
  const isSession = !!onlyArea;
  const areas = onlyArea ? AREAS.filter(a => a.id === onlyArea) : AREAS;
  const prev = profile(c).scores;
  const key = onlyArea ? 'session:' + onlyArea : 'full';
  c.drafts = c.drafts || {}; if (c.draft){ c.drafts[c.draft.key] = c.draft; delete c.draft; }
  const saved = c.drafts[key] && c.drafts[key].set === c.set ? c.drafts[key] : null;
  const draft = { scores: saved ? JSON.parse(JSON.stringify(saved.scores)) : Object.fromEntries(areas.map(a => [a.id, (prev[a.id] || a.strands.map(() => 0)).slice()])), note: saved?.note || '' };
  let step = saved ? Math.max(onlyArea ? 1 : 0, Math.min(saved.step, areas.length)) : (onlyArea ? 1 : 0); // 0 = intro
  function persist(){ c.drafts[key] = { key, set: c.set, scores: draft.scores, step, note: draft.note, updated: Date.now() }; save(); }
  if (saved) setTimeout(() => toast('Continuing where you left off'), 300);
  const total = areas.reduce((s, a) => s + a.strands.length, 0);
  const done = () => areas.reduce((s, a) => s + draft.scores[a.id].filter(Boolean).length, 0);

  function draw(){
    if (step === 0){
      topbar({ back:'#/child/' + c.id, title:'Screening', sub: `${c.name} · ${SET[c.set].name}` });
      render(`<h1 style="margin-top:6px">Before you start</h1>
        <p class="muted">The screening has six parts, one for each area. For every strand, choose the statement that best describes what <b>${esc(c.name.split(' ')[0])}</b> usually does, based on observation over time.</p>
        <div class="stack">${AREAS.map((a, i) => `<div class="area-tile">${areaIcon(a)}<div><div class="tiny muted">Part ${i+1} · ${a.strands.length} strands</div><b>${a.name}</b></div></div>`).join('')}</div>
        <div class="banner pink" style="margin-top:14px"><div>💡</div><div>Previous answers are pre-selected, so a reassessment only needs changes. The child may show a skill in either language.</div></div>
        <div class="bottombar"><a class="btn ghost" href="#/child/${c.id}">Cancel</a><button class="btn primary" id="next">Start</button></div>`, { q:true });
      $('#next').onclick = () => { step = 1; persist(); draw(); };
      return;
    }
    const a = areas[step - 1];
    topbar({ back:'#/child/' + c.id, title: isSession ? `${W().Session} ${plan.n} · ${plan.type === 'assessment' ? 'assessment' : 'reassessment'}` : `Part ${AREAS.indexOf(a) + 1} of 6`, sub: `${c.name} · ${SET[c.set].name}` });
    const marks = SET[c.set].markers;
    render(`
      <div class="qhead"><div class="row between small" style="margin-bottom:6px"><b>${a.name}</b><span class="muted">${done()}/${total}</span></div><div class="progress"><i style="width:${done()/total*100}%"></i></div><div class="tiny muted" style="margin-top:5px">✓ Progress is saved automatically. You can leave and continue later.</div></div>
      ${a.id === 'language' ? `<div class="legend" style="margin-bottom:12px"><b>L1</b> = child's native/home language. <b>L2</b> = the language the child is currently learning.</div>` : ''}
      ${a.principles.length ? `<details class="card flat acc" style="padding:12px 14px"><summary class="row between"><b class="small">Bilingual lens for this area</b><span class="chev">${svg('chevron', 16)}</span></summary><ul class="small" style="margin:8px 0 0;padding-left:18px">${a.principles.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
      ${a.strands.map((s, i) => `<div class="strand" id="s${i}"><h3>${esc(s)}</h3>
        ${D.rubrics[c.set][a.id][i].map((txt, l) => `<button class="opt ${draft.scores[a.id][i] === l+1 ? 'on' : ''}" data-i="${i}" data-l="${l+1}"><div class="lv"><span>${LV[l]} · ${l+1}</span><span class="row" style="gap:8px"><span class="tiny" style="text-transform:none;letter-spacing:0;font-weight:500">${marks[l]}m</span><span class="radio"></span></span></div>${esc(txt)}</button>`).join('')}
      </div>`).join('')}
      ${isSession ? `<label class="f"><span>${W().notes}</span><textarea class="input" id="note" placeholder="What was worked on, strategies used, observations…">${esc(draft.note)}</textarea></label>` : ''}
      <div class="bottombar"><button class="btn ghost" id="prev">${step === 1 && !isSession ? 'Intro' : step === 1 ? 'Cancel' : 'Back'}</button><button class="btn primary" id="next">${step === areas.length ? 'Save' : 'Next area'}</button></div>
    `, { q:true });
    $('#view').onclick = e => {
      const b = e.target.closest('.opt'); if (!b) return;
      const i = +b.dataset.i, l = +b.dataset.l; draft.scores[a.id][i] = l; persist();
      b.parentElement.querySelectorAll('.opt').forEach(x => x.classList.toggle('on', x === b));
      $('.qhead .muted').textContent = `${done()}/${total}`; $('.progress i').style.width = done()/total*100 + '%';
      const nx = document.getElementById('s' + (i + 1)); if (nx && !draft.scores[a.id][i+1]) setTimeout(() => nx.scrollIntoView({ behavior:'smooth', block:'start' }), 180);
    };
    $('#note')?.addEventListener('input', e => { draft.note = e.target.value; persist(); });
    $('#prev').onclick = () => { if (step === 1 && isSession) return location.hash = '#/child/' + c.id; step--; persist(); draw(); };
    $('#next').onclick = () => {
      const miss = draft.scores[a.id].findIndex(v => !v);
      if (miss >= 0){ toast('Please rate every strand'); document.getElementById('s' + miss).scrollIntoView({ behavior:'smooth', block:'center' }); return; }
      if (step < areas.length){ step++; persist(); return draw(); }
      const rec = { id: uid(), date: todayISO(), ts: Date.now(), set: c.set, age: ageMonths(c.dob), scores: draft.scores, kind: isSession ? 'session' : 'screening' };
      if (isSession){
        rec.session = plan.n; rec.note = ($('#note')?.value || '').trim();
        c.sessions = c.sessions || []; c.sessions.push({ n: plan.n, date: rec.date, area: onlyArea, type: plan.type });
      }
      const nBefore = screenings(c).length;
      c.records = c.records || []; c.records.push(rec); delete c.drafts[key]; save(); syncMyShares(c);
      const completed = screenings(c).length > nBefore;
      if (completed) { try { sessionStorage.setItem('ddp.done', 'c:' + c.id); } catch(e) {} }
      if (!completed) toast(isSession ? W().saved : 'Screening saved');
      location.hash = isSession && !completed ? '#/child/' + c.id : '#/child/' + c.id + '/report';
    };
  }
  draw();
}

/* --- Child report (on screen) --- */
/* Pop-up shown once, right after a complete screening is saved (content depends on the profile) */
function doneSheet(key, printFn){
  let flag = ''; try { flag = sessionStorage.getItem('ddp.done') || ''; } catch(e) {}
  if (flag !== key) return;
  try { sessionStorage.removeItem('ddp.done'); } catch(e) {}
  const role = S.role, isClass = key.startsWith('k:');
  const wa = msg => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : '#/about';
  let body = '';
  if (role === 'family'){
    body = `<p class="small muted" style="text-align:center">Your child's report is ready, with activities, materials and ideas for the areas that need support.</p>
      <div class="stack" style="margin:14px 0"><button class="btn primary block" id="dl">${svg('print', 18)} Download the report (PDF)</button><button class="btn soft block" id="nxt">See the next step</button><button class="btn ghost block" id="see">See the report on screen</button></div>
      <div class="card pink" style="margin:0"><h3>Questions? Talk to the specialist</h3>
        <p class="small" style="margin-bottom:10px">Dr Suellen Balado offers <b>pedagogical follow-up</b> for families: she reviews your child's results with you and guides the next steps at home.</p>
        <a class="btn primary block" target="_blank" rel="noopener" href="${wa('Hello Dr Suellen Balado! I have just completed my child\'s DDP screening and I would like pedagogical follow-up.')}">Talk to Dr Suellen Balado</a></div>`;
  } else if (role === 'teacher' && isClass){
    body = `<p class="small muted" style="text-align:center">The group report is ready, with the group profile and the intervention recommendation for the areas where the group needs support.</p>
      <div class="stack" style="margin:14px 0"><button class="btn primary block" id="dl">${svg('print', 18)} Download the group report (PDF)</button><button class="btn ghost block" id="see">See the report on screen</button></div>
      <p class="tiny muted" style="text-align:center;margin:0 0 12px">You can also download each student's individual report: open the student and tap <b>Full PDF report</b>.</p>
      <div class="row" style="gap:10px;align-items:center;border-top:1px solid var(--line);padding-top:12px"><span class="small" style="flex:1">Want support with the planning? <b>Pedagogical mentoring</b> with Dr Suellen Balado.</span>
        <a class="btn sm soft" target="_blank" rel="noopener" href="${wa('Hello Dr Suellen Balado! I have just completed a DDP group assessment and I would like pedagogical mentoring.')}">Talk to her</a></div>`;
  } else {
    body = `<p class="small muted" style="text-align:center">The individual report is ready, with the intervention recommendation (activities, materials and environment check) for each area that needs support.</p>
      <div class="stack" style="margin:14px 0 0"><button class="btn primary block" id="dl">${svg('print', 18)} Download the report (PDF)</button>${role === 'therapist' ? '<button class="btn soft block" id="nxt">See the next session</button>' : ''}<button class="btn ghost block" id="see">See the report on screen</button></div>
      ${role === 'teacher' ? `<div class="row" style="gap:10px;align-items:center;border-top:1px solid var(--line);padding-top:12px;margin-top:14px"><span class="small" style="flex:1"><b>Pedagogical mentoring</b> with Dr Suellen Balado.</span><a class="btn sm soft" target="_blank" rel="noopener" href="${wa('Hello Dr Suellen Balado! I would like pedagogical mentoring.')}">Talk to her</a></div>` : ''}`;
  }
  setTimeout(() => sheet(`<div style="text-align:center;font-size:42px;margin:4px 0">🎉</div>
    <h2 style="text-align:center">${isClass ? 'Group assessment complete' : 'Screening complete'}</h2>${body}`, (el, close) => {
      el.querySelector('#dl')?.addEventListener('click', () => { close(); printFn(); });
      el.querySelector('#see').onclick = close;
      el.querySelector('#nxt')?.addEventListener('click', () => { close(); try { sessionStorage.setItem('ddp.gonext', key.slice(2)); } catch(e) {} location.hash = '#/child/' + key.slice(2); });
    }), 450);
}
function viewChildReport(id, tsStr){
  const c = child(id); if (!c) return location.hash = '#/children';
  const ts = tsStr ? +tsStr : null, rec = ts ? (c.records||[]).find(r => r.ts === ts) : null;
  const p = profile(c, ts ?? undefined), m = rec ? rec.age : ageMonths(c.dob), exp = expectedScore(rec ? rec.set : c.set, m);
  const pr = progressOf(c, ts ?? undefined);
  const vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)]));
  const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL).sort((x, y) => vals[x.id] - vals[y.id]);
  const diff = AREAS.filter(a => isAdv(vals[a.id]));
  const mk = markers(c);
  const ro = c === VIEWED;
  topbar({ back: ro ? (c.viewBack || '#/') : '#/child/' + c.id, title: ro ? 'Shared report' : rec ? 'Report · ' + fmtDate(rec.date) : 'Report', sub: c.name, actions: `<button class="iconbtn" id="pdf" aria-label="PDF">${svg('print')}</button>` });
  render(`
    ${ro ? `<div style="margin:0 2px 8px">${shareTagChip(c.viewRole)}</div>` : ''}
    ${ro ? `<div class="banner info"><div>👁</div><div><div><b>Read-only copy.</b></div><div class="small"><span>Shared by</span> <b data-noi18n>${esc(c.viewFrom || '')}</b> · <span data-noi18n>${fmtDate(c.viewAt || todayISO())}</span></div><div class="tiny muted" style="margin-top:4px">${c.shareId || (c.viewSaved && (child(c.viewSaved.cid)?.shared || []).some(x => x.id === c.viewSaved.sid && x.shareId)) ? 'The report updates when the person who shared it records a new assessment. It cannot be changed here. You can download the PDF in your language.' : 'The report shows the results on the day the link was created. You can download the PDF in your language.'}</div></div></div>` : ''}
    ${rec ? `<div class="banner info"><div>🗂️</div><div>Saved report from the screening of <b>${fmtDate(rec.date)}</b>. <a href="#/child/${c.id}/report">See the latest report</a></div></div>` : ''}
    <div class="card">
      <div class="row between"><div><div class="eyebrow">Development profile${rec ? ' · ' + fmtDate(rec.date) : ''}</div><h2 style="margin:0">${esc(c.name)}</h2></div>${setChip(rec ? rec.set : c.set)}</div>
      <div class="small muted">${ageLabel(m)} · Expected for age: <b>${LV[exp-1]} (${exp})</b> · Goal: <b>Proficient (3)</b></div>
      ${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}
      <div class="legend-row"><span><i></i>Child</span><span><i class="d"></i>Goal: Proficient</span></div>
      ${scaleLegend()}
    </div>

    ${progressHTML(pr)}

    ${need.length ? `<div class="card pink"><h3>Areas that need attention</h3>${need.map(a => `<div class="row between small" style="margin:6px 0"><span>${a.name}</span><b>${r1(vals[a.id])}</b></div>`).join('')}</div>` : `<div class="card sky"><h3>No area below the goal</h3><p class="small" style="margin:0">Keep observing and offering open-ended challenges.</p></div>`}
    ${diff.length ? `<div class="banner info"><div>🔵</div><div><b>Advanced:</b> ${diff.map(a => a.short).join(', ')}. Offer extra challenge (differentiation) so learning keeps moving.</div></div>` : ''}

    <div class="section-head"><h2>Intervention recommendation</h2></div>
    ${interventionHTML(need, vals, true)}

    ${mk.length ? `<div class="section-head"><h2>Compared with the group</h2></div><div class="card">${mk.map(x => `<div class="small" style="margin:6px 0">${x.type==='below' ? '⚠️ <b>Below the group, but adequate for age</b>' : '⭐ <b>Above the group, but adequate for age</b>'} · ${esc(x.strand)} <span class="muted">(${x.area.short})</span></div>`).join('')}</div>` : ''}

    <div class="section-head"><h2>By area</h2></div>
    ${AREAS.map(a => { const sc = p.scores[a.id]; return `<details class="card acc"><summary><div class="row">${areaIcon(a)}<div style="flex:1;min-width:0"><b class="small">${a.name}</b><div>${stChip(vals[a.id])}</div></div><b>${r1(vals[a.id])}</b><span class="chev">${svg('chevron',16)}</span></div></summary>
      <div style="margin-top:10px">${sc ? a.strands.map((s, i) => `<div class="strandrow"><div style="flex:1">${esc(s)}</div><div class="pips">${[1,2,3,4].map(l => `<b class="${sc[i] >= l ? 'on' : ''}"></b>`).join('')}</div><span class="chip ${status(sc[i]).k}" style="min-width:86px;justify-content:center">${LV[sc[i]-1]}</span></div>`).join('') : '<p class="small muted">Not assessed yet.</p>'}
</div></details>`; }).join('')}

    <button class="btn primary block" id="pdf2">${svg('print', 18)} Full PDF report</button>
    ${!ro ? `<button class="btn ghost block" id="shareParent" style="margin-top:10px">🔗 Share this report</button>` : ''}
    ${!ro && myShares(c).length ? `<button class="btn ghost block" id="stopShare" style="margin-top:10px;color:var(--red);border-color:var(--red)">🔒 <span>Stop sharing</span> (${myShares(c).length})</button>` : ''}
    ${ro && !c.viewSaved && S.children.some(k => !isBaby(k)) ? `<button class="btn soft block" id="saveShared" style="margin-top:10px">📎 Save on my child's page</button>` : ''}
    ${ro && c.viewSaved ? `<button class="btn ghost block" id="rmShared" style="margin-top:10px;color:var(--red);border-color:var(--red)">Remove from my child's page</button>` : ''}
    ${ro ? `<a class="btn ghost block" href="#/ddp" style="margin-top:10px">What is DDP</a>` : ''}
    <p class="tiny muted" style="margin-top:14px">This is a developmental screening, not a clinical diagnosis. Recommendations support planning; the final decision belongs to the professional.</p>
  `, { tab:'#/children' });
  const go = () => printChild(c, ts ?? undefined, ro ? (c.viewRole || 'family') === 'family' : undefined);
  if (!ts && !ro) doneSheet('c:' + c.id, go);
  $('#saveShared')?.addEventListener('click', () => saveSharedSheet(c));
  $('#stopShare')?.addEventListener('click', () => stopShareSheet(c));
  if (!ro) syncMyShares(c);
  $('#rmShared')?.addEventListener('click', () => confirmSheet(I18N.t('Remove this shared report?'), I18N.t('It will no longer appear on your child\'s page. You can save it again from the link.'), I18N.t('Remove'), () => {
    const k = child(c.viewSaved.cid); if (k) { k.shared = (k.shared || []).filter(x => x.id !== c.viewSaved.sid); k.sharedDel = [...new Set([...(k.sharedDel || []), c.viewSaved.sid])]; save(); }
    location.hash = '#/child/' + c.viewSaved.cid; }));
  $('#pdf')?.addEventListener('click', go); $('#pdf2')?.addEventListener('click', go);
  $('#shareParent')?.addEventListener('click', () => parentShareSheet(c));
}
/* --- Families: share a read-only view of the child's report with the other parent / guardian ---
   The report travels inside the link (#fragment, never sent to a server). Opening it needs no account. */
function parentShareSheet(c){
  const first = c.name.split(' ')[0], fam = S.family || {};
  const fam1 = S.role === 'family';
  sheet(`<h2>Share this report</h2>
    <div style="margin:-4px 0 8px">${shareTagChip(myShareRole())}</div>
    <p class="small muted"><span>${fam1 ? 'Create a private link to this child\'s report for the other parent or guardian, the teacher or the therapist.' : 'Create a private link to this child\'s report for the family or another professional who works with the child.'}</span> <span>They can open it on any phone or computer, without an account, see the report and download the PDF in their language. If they use DDP, they can save it on their own child's page. Your assessment cannot be changed by anyone else, and your reports are never mixed with theirs.</span></p>
    ${myShares(c).length ? `<div class="card flat" style="padding:10px 12px;margin:0 0 12px"><b class="small">Shared links</b>${mySharesList(c)}</div>` : ''}
    <label class="f"><span>Your name</span><input class="input" id="spn" value="${esc(fam1 ? (fam.parent || S.name || '') : (S.name || ''))}" autocomplete="name"></label>
    <label class="f"><span>Who is it for? (optional)</span><input class="input" id="spto" placeholder="${esc(I18N.t(fam1 ? 'e.g. Teacher Ana' : 'e.g. Family of the child'))}"></label>
    <label class="row small" style="align-items:flex-start;gap:10px;margin:4px 0 14px"><input type="checkbox" id="spok" style="width:20px;height:20px;flex:0 0 20px"> <span>${fam1 ? 'I confirm that I am sending this only to the child\'s other parent or legal guardian, or to a professional who works with the child. Anyone with the link can see the report.' : 'I confirm that the family agrees, and that I am sending this only to the child\'s family or to a professional who works with the child. Anyone with the link can see the report.'}</span></label>
    <div id="sperr" class="small" style="color:var(--red);margin-bottom:10px"></div>
    <button class="btn primary block" id="spgo">Create the link</button>
    <div class="tiny muted" style="margin-top:10px;text-align:center">The report updates by itself after each new assessment. You can stop sharing at any time.</div>`, (el, close) => {
    bindStopShare(el, c, close);
    el.querySelector('#spgo').onclick = async () => {
      const from = el.querySelector('#spn').value.trim(), err = el.querySelector('#sperr');
      if (!from) return err.textContent = I18N.t('Please write your name');
      if (!el.querySelector('#spok').checked) return err.textContent = I18N.t('Please confirm the consent above.');
      if (fam1) S.family = { ...(S.family || {}), parent: from }; else S.name = S.name || from; save();
      const payload = { t:'ddp-view', v:1, at: todayISO(), from, role: myShareRole(), child: { id: c.id, name: c.name, dob: c.dob, set: c.set, records: c.records || [] } };
      const to = el.querySelector('#spto').value.trim(); let link, fixed = false;
      el.querySelector('#spgo').disabled = true;
      try { const token = randToken(), id = await sbFetch('/rest/v1/rpc/ddp_share_report', { method:'POST', auth: false, body: { p_payload: payload, p_token: token } });
        if (!id) throw new Error('no id');
        c.shares = c.shares || []; c.shares.push({ id, token, to, from, role: payload.role, at: todayISO(), sig: shareSig(c) }); save();
        link = location.origin + location.pathname + '#/view/s.' + id; }
      catch(e) { fixed = true; link = location.origin + location.pathname + '#/view/' + await packData(payload); }
      const msg = `${I18N.t('Hello! Here is the development report of')} ${first} (DDP Screening). ${I18N.t('It is a read-only link:')} ${link}`;
      close();
      if (!fixed) { const y = scrollY; route(); scrollTo(0, y); }
      sheet(`<h2>Link ready</h2>
        <p class="small muted">${fam1 ? 'Send it only to the other parent or guardian, the teacher or the therapist.' : 'Send it only to the family or to professionals who work with the child.'}</p>
        ${fixed ? `<div class="banner warn small"><div>⚠️</div><div>This link shows the report as it is today and cannot be stopped later.</div></div>` : ''}
        <a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>
        <a class="btn soft block" style="margin-top:10px" href="mailto:?subject=${encodeURIComponent(I18N.t('Development report') + ' · ' + first)}&body=${encodeURIComponent(msg)}">Send by e-mail</a>
        <button class="btn ghost block" style="margin-top:10px" id="spcopy">Copy link</button>`, (el2) => {
        el2.querySelector('#spcopy').onclick = () => navigator.clipboard.writeText(link).then(() => toast('Link copied'), () => { prompt(I18N.t('Copy this link:'), link); });
      });
    };
  });
}
function viewSharedReport(data){
  const sid = data.startsWith('s.') ? data.slice(2) : null;
  (sid ? sbFetch('/rest/v1/rpc/ddp_get_shared_report', { method:'POST', auth: false, body: { p_id: sid } }).then(x => { if (!x) throw new Error('gone'); return x; }) : unpackData(data)).then(x => {
    if (!x || x.t !== 'ddp-view' || !x.child || !Array.isArray(x.child.records)) throw new Error('bad');
    const c = x.child;
    VIEWED = { id: 'view' + String(c.id || '').replace(/\W/g, ''), name: String(c.name || ''), dob: c.dob, set: SET[c.set] ? c.set : suggestSet(ageMonths(c.dob)), classId: '', records: c.records, sessions: [], viewFrom: String(x.from || ''), viewAt: x.at, viewRole: SHARE_ROLES.includes(x.role) ? x.role : 'family' };
    VIEWED.viewPayload = x; VIEWED.shareId = sid; viewChildReport(VIEWED.id);
  }).catch(e => { if (sid && e.message === 'gone') { topbar({ back:'#/', title:'Shared report' }); return render(`<div class="card empty"><div class="big">🔒</div><h2>This report is no longer shared</h2><p class="muted">The person who shared it stopped sharing.</p></div>`, { tab:'' }); } topbar({ back:'#/', title:'Shared report' }); render(`<div class="card empty"><div class="big">⚠️</div><h2>This link could not be read</h2><p class="muted">It may be incomplete. Ask the sender to send it again.</p></div>`, { tab:'' }); });
}

/* --- Reports shared between families, teachers and therapists: read-only copies kept apart from the child's own records --- */
const SHARE_ROLES = ['family', 'teacher', 'therapist'];
const myShareRole = () => S.role === 'family' ? 'family' : S.role === 'teacher' ? 'teacher' : 'therapist';
const SHARE_TAG = { family: ['Family report', '#FFF2D6', '#7A5200', '👨‍👩‍👧'], teacher: ['Teacher report', '#E3F1EA', '#2F7D5B', '🍎'], therapist: ['Professional report', '#E8F1FA', '#355A7C', '🩺'] };
const shareTagChip = r => { const t = SHARE_TAG[r] || SHARE_TAG.family; return `<span class="chip" style="background:${t[1]};color:${t[2]};font-weight:700">${t[3]} <span>${t[0]}</span></span>`; };

/* Sharing by link stored on the server: only the person who shared (who keeps the token) can update or stop it */
const randToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
const shareSig = c => (c.records || []).length + ':' + Math.max(0, ...(c.records || []).map(r => r.ts || 0)) + ':' + c.name + ':' + c.dob + ':' + c.set;
const myShares = c => (c.shares || []);
const mySharesList = c => myShares(c).map(x => `<div class="row between" style="gap:8px;padding:8px 0;border-top:1px solid var(--line)"><div style="flex:1;min-width:0"><b class="small" data-noi18n>${esc(x.to || I18N.t('Shared link'))}</b><div class="tiny muted">${fmtDate(x.at)}</div></div>
  <button class="btn sm ghost" data-unshare="${x.id}" style="color:var(--red);border-color:var(--red);padding:6px 12px">Stop sharing</button></div>`).join('');
function bindStopShare(el, c, close){
  el.querySelectorAll('[data-unshare]').forEach(b => b.onclick = async () => {
    const x = myShares(c).find(y => y.id === b.dataset.unshare); if (!x) return;
    if (!confirm(I18N.t('Stop sharing? The link will stop working and the report disappears for everyone who saved it.'))) return;
    b.disabled = true;
    try { await sbFetch('/rest/v1/rpc/ddp_unshare_report', { method:'POST', auth: false, body: { p_id: x.id, p_token: x.token } }); }
    catch(e) { b.disabled = false; return toast(I18N.t('Could not stop sharing:') + ' ' + e.message); }
    c.shares = myShares(c).filter(y => y.id !== x.id); c.sharesDel = [...new Set([...(c.sharesDel || []), x.id])]; save();
    toast(I18N.t('Sharing stopped')); close(); route(); });
}
function stopShareSheet(c){
  sheet(`<h2>Stop sharing</h2><p class="small muted">Choose the link to stop. It stops working at once, and the report disappears for everyone who saved it.</p>${mySharesList(c)}`, (el, close) => bindStopShare(el, c, close));
}
/* After a new assessment, the shared copies are updated */
function syncMyShares(c){
  const sig = shareSig(c);
  myShares(c).filter(x => x.sig !== sig).forEach(x => {
    const payload = { t:'ddp-view', v:1, at: todayISO(), from: x.from, role: x.role, child: { id: c.id, name: c.name, dob: c.dob, set: c.set, records: c.records || [] } };
    sbFetch('/rest/v1/rpc/ddp_update_shared_report', { method:'POST', auth: false, body: { p_id: x.id, p_token: x.token, p_payload: payload } })
      .then(ok => { if (ok === false) { c.shares = myShares(c).filter(y => y.id !== x.id); } else { x.sig = sig; x.at = todayISO(); } save(); }).catch(() => {});
  });
}
/* Reports saved from a link: refreshed from the server; removed when the sender stops sharing */
const SHARED_CHECKED = {};
async function refreshSharedIn(k, onlyId){
  let res = 'same';
  for (const x of (k.shared || []).filter(y => y.shareId && (!onlyId || y.id === onlyId))) {
    let p; try { p = await sbFetch('/rest/v1/rpc/ddp_get_shared_report', { method:'POST', auth: false, body: { p_id: x.shareId } }); } catch(e) { continue; }
    if (!p) { k.shared = k.shared.filter(y => y.id !== x.id); k.sharedDel = [...new Set([...(k.sharedDel || []), x.id])]; res = 'gone'; continue; }
    const ch = p.child || {};
    if (JSON.stringify(ch.records || []) !== JSON.stringify((x.child || {}).records || []) || p.from !== x.from) { x.child = { name: ch.name, dob: ch.dob, set: ch.set, records: ch.records || [] }; x.at = p.at || x.at; x.from = p.from || x.from; if (res === 'same') res = 'changed'; }
  }
  if (res !== 'same') save();
  return res;
}
function sharedTopHTML(c){
  const L0 = (c.shared || []); if (!L0.length) return '';
  const one = L0.length === 1 ? L0[0] : null;
  return `<${one ? `a href="#/child/${c.id}/shared/${one.id}"` : 'button id="sharedIn"'} class="card row" style="width:100%;border:0;border-left:4px solid var(--blue);text-align:left;cursor:pointer;gap:12px;font:inherit;color:inherit;text-decoration:none;background:#E8F1FA">
    <span style="font-size:24px">📎</span><span style="flex:1"><b>${one ? 'Report shared with you' : 'Reports shared with you'}</b>${one ? '' : ` <b>(${L0.length})</b>`}
    <span class="tiny muted" style="display:block">${one ? `<span>${I18N.t(SHARE_TAG[one.role] ? SHARE_TAG[one.role][0] : 'Family report')}</span> · <span data-noi18n>${esc(one.from)}</span> · ${fmtDate(one.at)}` : 'Read-only reports from the family, teachers or therapists'}</span></span><span class="chev">${svg('chevron', 18)}</span></${one ? 'a' : 'button'}>`;
}
function sharedListSheet(c){
  sheet(`<h2>Reports shared with you</h2><p class="small muted">Read-only. They never change your own assessments.</p>
    <div class="list">${(c.shared || []).slice().sort((a, b) => (b.at || '').localeCompare(a.at || '')).map(x => `<a class="item" href="#/child/${c.id}/shared/${x.id}" data-close><div class="grow"><div>${shareTagChip(x.role)}</div><b data-noi18n style="display:block;margin-top:4px">${esc(x.from)}</b><div class="tiny muted">${fmtDate(x.at)}</div></div><span class="chev">${svg('chevron', 18)}</span></a>`).join('')}</div>`,
    (el, close) => el.querySelectorAll('[data-close]').forEach(a => a.addEventListener('click', () => close())));
}
function saveSharedSheet(v){
  const kids = S.children.filter(k => !isBaby(k)), first = v.name.split(' ')[0].toLowerCase();
  const pre = (kids.find(k => k.name.toLowerCase() === v.name.toLowerCase()) || kids.find(k => k.name.split(' ')[0].toLowerCase() === first) || {}).id;
  sheet(`<h2>Save on my child's page</h2><p class="small muted">Which child is this report about? It is kept as a separate, read-only report: it does not change your own assessments.</p>
    <div class="list" id="ssk">${kids.map(k => `<label class="item" style="cursor:pointer"><input type="radio" name="ssk" value="${k.id}" ${k.id === pre ? 'checked' : ''} style="width:20px;height:20px;flex:0 0 20px"><div class="grow"><b data-noi18n>${esc(k.name)}</b><div class="tiny muted">${fmtDate(k.dob)}</div></div></label>`).join('')}</div>
    <button class="btn primary block" id="ssgo" style="margin-top:12px">Save</button>`, (el, close) => {
    el.querySelector('#ssgo').onclick = () => { const id = (el.querySelector('input[name=ssk]:checked') || {}).value; if (!id) return toast('Choose a child');
      const k = S.children.find(x => x.id === id), x = v.viewPayload || {}, ch = x.child || {};
      const entry = { id: uid(), shareId: v.shareId || null, from: v.viewFrom, role: v.viewRole, at: v.viewAt || todayISO(), saved: todayISO(), child: { name: ch.name, dob: ch.dob, set: ch.set, records: ch.records || [] } };
      k.shared = (k.shared || []).filter(s0 => entry.shareId ? s0.shareId !== entry.shareId : !(s0.from === entry.from && s0.role === entry.role)); k.shared.push(entry); save();
      close(); toast(I18N.t('Saved')); location.hash = '#/child/' + k.id; };
  });
}
function viewSharedSaved(cid, sid){
  const k = S.children.find(x => x.id === cid), x = k && (k.shared || []).find(s0 => s0.id === sid);
  if (!x) return location.hash = k ? '#/child/' + cid : '#/children';
  const c = x.child || {};
  VIEWED = { id: 'view' + sid, name: String(c.name || k.name), dob: c.dob || k.dob, set: SET[c.set] ? c.set : k.set, classId: '', records: c.records || [], sessions: [], viewFrom: x.from, viewAt: x.at, viewRole: x.role, viewBack: '#/child/' + cid, viewSaved: { cid, sid } };
  viewChildReport(VIEWED.id);
  if (x.shareId) refreshSharedIn(k, x.id).then(r => { if (location.hash !== '#/child/' + cid + '/shared/' + sid) return;
    if (r === 'gone') { toast(I18N.t('This report is no longer shared')); location.hash = '#/child/' + cid; } else if (r === 'changed') viewSharedSaved(cid, sid); });
}

/* --- Classes --- */
/* ---------- "How is my practice?" — teacher self-assessment (DDP + Interaction Protocol) ---------- */
const TEACH = {   // v2: the Skilled Preschool Teacher Checklist (Resource Bank) — 8 areas
  v: 2, scale: ['Rarely', 'Sometimes', 'Often', 'Consistently'],
  domains: [
    { id: 'dev', short: 'Child development', name: 'Child development knowledge', items: [
      'I understand developmental milestones for ages 3–6', 'I can distinguish typical behavior from red flags', 'I understand executive function development', 'I recognize stages of symbolic play', 'I support fine and gross motor growth intentionally'],
      tip: 'Keep a simple reference of milestones for ages 3–6 at hand and compare what you observe with it. When something worries you, write down concrete examples before talking to the family.' },
    { id: 'lang', short: 'Language', name: 'Language & communication skills', items: [
      'I model rich, grammatically correct language', 'I expand children’s sentences', 'I introduce precise and varied vocabulary', 'I use open-ended questions daily', 'I support narrative development (beginning–middle–end)', 'I encourage peer-to-peer conversation'],
      tip: 'Choose one daily routine and plan how you will use it for language: the words you will model and the moments when the children will talk. The Interaction Protocol (Dr Suellen Balado, 2022) describes the interaction strategies step by step.' },
    { id: 'lit', short: 'Literacy', name: 'Early literacy foundations', items: [
      'I promote phonological awareness (rhymes, syllables, sounds)', 'I develop print awareness naturally', 'I build listening comprehension', 'I support early writing through play', 'I avoid pushing formal academics too early'],
      tip: 'Bring rhymes, syllable clapping and sound games into daily routines, and put meaningful print and writing tools inside the play areas, so literacy grows through play.' },
    { id: 'play', short: 'Play', name: 'Play-based learning', items: [
      'I extend children’s play themes', 'I embed math and literacy into play', 'I scaffold symbolic thinking', 'I observe play as a form of assessment', 'I intervene strategically without interrupting creativity'],
      tip: 'Observe a play episode for five minutes before joining in. Then add one material or idea that extends the theme, and step back.' },
    { id: 'sel', short: 'Social-emotional', name: 'Social-emotional support', items: [
      'I model emotional vocabulary', 'I teach conflict-resolution language', 'I co-regulate during dysregulation', 'I guide turn-taking and negotiation', 'I maintain calm authority in challenging moments'],
      tip: 'Name emotions out loud during the day, keep a calm corner with two or three strategies the children know, and stay close and calm when a child is dysregulated.' },
    { id: 'mgmt', short: 'Classroom', name: 'Classroom management & structure', items: [
      'I maintain predictable routines', 'I use visual supports', 'I transition smoothly between activities', 'I prevent behavior issues through organization', 'My environment is intentional and language-rich'],
      tip: 'Use a visual daily schedule, announce transitions with a song or a signal, and look at your room from the children’s height to make materials easy to find and put away.' },
    { id: 'obs', short: 'Observation', name: 'Observation & assessment', items: [
      'I document developmental progress', 'I collect observational data regularly', 'I identify patterns in behavior and learning', 'I adjust instruction based on observation', 'I communicate development clearly to families'],
      tip: 'Choose two or three children a day to observe closely and note one piece of evidence per area. The DDP Screening turns these notes into a profile and next steps.' },
    { id: 'fam', short: 'Families', name: 'Family partnership', items: [
      'I communicate proactively with families', 'I explain developmental expectations clearly', 'I offer practical home strategies', 'I build trust and collaboration', 'I respond to concerns with evidence-based guidance'],
      tip: 'Share one positive observation with each family regularly, explain what is expected for the age in simple words, and suggest one easy activity to try at home.' }
  ]
};
/* Optional part 2: Systematic Synthetic Phonics session checklist ("phonics" is never translated: the method is for English) */
const PHON = { scale: ['Yes', 'Not yet'], parts: [
  { id: 'p1', name: 'Multisensory input', items: ['Do I have a multisensory session every day for at least 7 minutes?', 'Do I tell the story when I am presenting a new sound?', 'Do I reinforce the connection between the sound and the story to support memory?', 'Do I show the chants/rhymes for the sounds to reinforce memory?', 'Do I encourage children to follow and interact?'] },
  { id: 'p2', name: 'Accelerated pace to reinforce automaticity', items: ['Do I show the flashcards every day with all the sounds learnt so far?'] },
  { id: 'p3', name: 'Explicit modeling of phonemic awareness, blending and segmenting', items: ['Do we segment words together on the arm?', 'Do we blend sounds together by pushing sound buttons?', 'Do we identify initial, middle and end sounds together?', 'Do we push sound buttons together?', 'Do we help children identify double sounds in words before attempting to blend them?', 'Do we break sounds on the arm together to model segmenting?'] },
  { id: 'p4', name: 'Guided practice', items: ['Do I add other open-ended, play-based activities for children to use sounds independently or in a group with an adult?'] },
  { id: 'p5', name: 'Decodable reading', items: ['Do I facilitate guided reading practice only with the sounds they already know?', 'Do we play with dictation attempts of sounds or CVC words?', 'Spaced repetition: do I frequently offer opportunities for children to use all the sounds learnt in different situations and activities?'] },
] };
const phonDone = a => PHON.parts.every(p => p.items.every((_, i) => (a[p.id] || [])[i]));
const phonCount = a => PHON.parts.reduce((t, p) => t + (a[p.id] || []).filter(x => x === 1).length, 0);
const phonTotal = PHON.parts.reduce((t, p) => t + p.items.length, 0);
const teachDef = res => res && (res.v === 2 || (res.scores && 'dev' in res.scores)) ? TEACH : TEACH_V1;
const TEACH_V1 = {   // first version (6 areas): kept to show older reports
  scale: ['Rarely', 'Sometimes', 'Often', 'Consistently'],
  domains: [
    { id: 'obs', short: 'Observation', name: 'Developmental observation & assessment', items: [
      'I observe each child regularly and record evidence of what they can do.',
      'I use developmental indicators (such as the DDP rubrics) to understand where each child is.',
      'I reassess the children periodically and compare their progress over time.',
      'I share my observations with families in a clear and positive way.'],
      tip: 'Choose two or three children a day to observe closely and note one piece of evidence per area. Short, regular notes are more useful than long, occasional reports.' },
    { id: 'plan', short: 'Planning', name: 'Development-driven planning', items: [
      'My planning starts from the children\'s developmental needs, not only from the curriculum content.',
      'I plan different levels of challenge for the same activity (differentiation).',
      'I set a clear developmental goal for each activity.',
      'I adjust my plans based on what I observe during the week.'],
      tip: 'Start each week from your group profile: pick the area where the group needs most support and plan one activity with three levels of challenge for it.' },
    { id: 'interact', short: 'Interaction', name: 'Interaction & scaffolding', items: [
      'I ask open-ended questions that invite the children to think and explain.',
      'I wait and give children time to answer before I help.',
      'I offer just enough support for the child to succeed, and then step back.',
      'I follow the children\'s interests and expand on their ideas during play.'],
      tip: 'Practise the pause: after a question, count silently to five before helping. Then describe what the child is doing and add one new idea or word.' },
    { id: 'lang', short: 'Language', name: 'Bilingual language environment', items: [
      'I model rich vocabulary in the target language throughout the day.',
      'I use visuals, gestures and routines to make the second language understandable.',
      'I value the children\'s home language and allow it as a bridge.',
      'I create daily opportunities for the children to talk, not only to listen.'],
      tip: 'Plan the key words of each activity in advance, support them with images and gestures, and create moments where the children speak more than you.' },
    { id: 'env', short: 'Environment', name: 'Learning environment & materials', items: [
      'Materials are within the children\'s reach and organised with visual labels.',
      'The environment offers open-ended materials for exploration.',
      'Learning areas are clearly defined and rotated with purpose.',
      'The environment reflects the children\'s identities and cultures.'],
      tip: 'Look at your room from the children\'s height. Remove what is not used, add open-ended materials and label shelves with pictures so the children can choose on their own.' },
    { id: 'emo', short: 'Emotional climate', name: 'Emotional climate & self-regulation', items: [
      'I name and validate the children\'s emotions.',
      'I teach and model calming strategies (breathing, a calm corner).',
      'Routines are predictable and transitions are announced in advance.',
      'I build a warm, individual relationship with every child.'],
      tip: 'Announce transitions with a visual or a song, name emotions out loud during the day and keep a calm corner with two or three simple strategies the children know.' }
  ]
};
const teachVals = (sc, D = TEACH) => Object.fromEntries(D.domains.map(d => { const a = (sc[d.id] || []).filter(Boolean); return [d.id, a.length ? a.reduce((x, y) => x + y, 0) / a.length : null]; }));
const teachDone = (sc, D = TEACH) => D.domains.every(d => d.items.every((_, i) => (sc[d.id] || [])[i]));
const lastTeach = () => (S.teach && S.teach.results || []).slice(-1)[0];
/* WhatsApp message to Dr Suellen Balado with the answers of the checklist */
function teachWA(res){
  const T = s => I18N.t(s);
  if (!res) return T('Hello Dr Suellen Balado! I am a teacher and I would like to hire the pedagogical mentoring service.');
  const D = teachDef(res), { v, avg } = teachSummary(res);
  const lines = [T('Hello Dr Suellen Balado! I have just done the self-assessment “How is my practice?” and I would like to schedule a mentoring session with you.'), '',
    `*${T('How is my practice?')}* · ${res.name || ''} · ${fmtDate(res.date)}${res.school ? ' · ' + res.school : ''}`, `${T('Overall')}: ${r1(avg)} / 4`, ''];
  D.domains.forEach(d => { lines.push(`*${T(d.name)}*: ${r1(v[d.id])}`); d.items.forEach((it, i) => { const x = (res.scores[d.id] || [])[i]; lines.push(`- ${T(it)}: ${x ? T(D.scale[x - 1]) : '—'}`); }); lines.push(''); });
  if (res.phonics) { lines.push(`*Systematic Synthetic Phonics* · ${phonCount(res.phonics)}/${phonTotal}`);
    PHON.parts.forEach(pt => pt.items.forEach((it, i) => { const x = (res.phonics[pt.id] || [])[i]; lines.push(`- ${T(it)}: ${x ? T(PHON.scale[x - 1]) : '—'}`); })); }
  return lines.join('\n');
}
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
/* Mentoring: teachers go to the self-assessment first (then to WhatsApp with their answers); therapists go straight to WhatsApp */
function mentorSheet(){
  sheet(`<h2>Pedagogical mentoring</h2><p class="small muted">Who are you?</p>
    <div class="stack"><button class="role" data-m="teacher"><div class="area-ico">${svg('class')}</div><div><b>I am a teacher</b><div class="small muted">${lastTeach() ? 'Send your self-assessment to Dr Suellen Balado on WhatsApp.' : 'Start with the free self-assessment “How is my practice?”.'}</div></div></button>
    <button class="role" data-m="therapist"><div class="area-ico">${svg('therapist')}</div><div><b>I am a therapist</b><div class="small muted">Talk to Dr Suellen Balado on WhatsApp.</div></div></button></div>`, (el, close) => {
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { close();
      if (b.dataset.m === 'therapist') return window.open(waLink(SERVICES.therapist.hire), '_blank');
      const r = lastTeach(); if (r) return window.open(waLink(teachWA(r)), '_blank');
      location.hash = '#/teach'; }); });
}
function teachCard(){
  const last = lastTeach(), ph = S.teach && S.teach.phonDraft;
  return `<div class="card sky"><div class="eyebrow">Free self-assessment</div><h3 style="margin:4px 0 6px">How is my practice?</h3>
    <p class="small" style="margin:0 0 10px">The Skilled Preschool Teacher Checklist: reflect on your practice in eight areas (41 short statements, about 8 minutes) and receive a report with your strengths, areas to grow and next steps.</p>
    <div class="stack"><a class="btn primary block" href="#/teach">${S.teach && S.teach.draft ? 'Continue my self-assessment' : last ? 'Do a new self-assessment' : 'Start my self-assessment'}</a>
    <a class="btn soft block" href="#/teach/phonics" style="flex-direction:column;gap:0;line-height:1.25"><span class="tiny" style="font-weight:700;opacity:.8">${ph ? 'Continue' : 'Extra'}</span><span data-noi18n>Systematic Synthetic Phonics</span><span class="tiny">session checklist</span></a>
    ${last ? `<a class="btn ghost block" href="#/teach/report">See my last report (${fmtDate(last.date)})</a>` : ''}
    <button class="btn ghost block" data-mentor>Request mentoring with Dr Suellen Balado</button></div></div>`;
}
function teachForm({ title, intro, def, key, finish, phon }){
  const draft = () => { S.teach = S.teach || {}; const d = S.teach[key] = S.teach[key] || {}; return d; };
  const sc = draft(), groups = phon ? PHON.parts : def.domains, scale = phon ? PHON.scale : def.scale;
  topbar({ back:'#/', title, sub:'Self-assessment' });
  const total = groups.reduce((t, g) => t + g.items.length, 0), answered = () => { const d0 = draft(); return groups.reduce((t, g) => t + (d0[g.id] || []).filter(Boolean).length, 0); };
  render(`
    <div class="card"><p class="small" style="margin:0">${intro}</p>
      ${phon ? '' : `<div class="tiny muted" style="margin-top:8px">${scale.map((x, i) => `<span style="margin-right:10px">${i + 1} = <span>${x}</span></span>`).join('')}</div>`}
      <div class="tiny" style="margin-top:6px" id="tProg"></div></div>
    ${groups.map((d, di) => `<div class="card"><div class="eyebrow">${di + 1} · ${phon ? '<span data-noi18n>Phonics</span>' : d.short}</div><h3 style="margin:4px 0 8px">${d.name}</h3>
      ${d.items.map((it, i) => `<div style="padding:10px 0;border-top:1px solid var(--line)"><div class="small" style="margin-bottom:8px">${it}</div>
        <div class="seg" data-d="${d.id}" data-i="${i}" style="flex-wrap:wrap">${scale.map((x, v) => `<button type="button" data-v="${v + 1}" class="${(sc[d.id] || [])[i] === v + 1 ? 'on' : ''}" style="font-size:12px;padding:8px 6px;flex:1 1 auto;min-width:auto">${x}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
    <div class="tiny" style="color:var(--green);margin:0 2px 8px">✓ Progress is saved automatically. You can leave and continue later.</div>
    <button class="btn primary block" id="tFin">Review and finish</button>
  `, { tab:'#/', q:true });   // q: the page is never redrawn or reloaded while the form is open
  const prog = () => { $('#tProg').textContent = `${answered()} / ${total}`; };
  prog();
  document.querySelectorAll('.seg[data-d]').forEach(g => g.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return;
    const d0 = draft(), arr = d0[g.dataset.d] = d0[g.dataset.d] || []; arr[+g.dataset.i] = +b.dataset.v; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); S.teach.draftUpdated = Date.now(); save(); prog(); });
  $('#tFin').onclick = () => { const d0 = draft(); if (answered() < total) { toast('Please answer every statement'); const miss = [...document.querySelectorAll('.seg[data-d]')].find(g => !(d0[g.dataset.d] || [])[+g.dataset.i]); miss?.scrollIntoView({ block:'center', behavior:'smooth' }); return; } finish(d0); };
}
function viewTeach(){
  // always read the live state: a cloud sync can replace S while the form is open; a draft of the first version is discarded
  if (S.teach && S.teach.draft && !Object.keys(S.teach.draft).some(k => TEACH.domains.some(d => d.id === k) && !TEACH_V1.domains.some(d => d.id === k)) && Object.keys(S.teach.draft).length) delete S.teach.draft;
  teachForm({ title:'How is my practice?', def: TEACH, key:'draft', intro:'For each statement, choose how often it describes your practice today. There are no right or wrong answers: be honest, this is for you.',
    finish: d0 => { const res = { id: uid(), v: 2, date: todayISO(), scores: JSON.parse(JSON.stringify(d0)) };
      if (S.teach.phonics) res.phonics = JSON.parse(JSON.stringify(S.teach.phonics));
      teachSendSheet(res, () => { delete S.teach.draft; }); } });
}
function viewTeachPhonics(){
  teachForm({ title:'Systematic Synthetic Phonics', phon: true, key:'phonDraft', intro:'Extra part 2 of the self-assessment, for teachers who run daily synthetic phonics sessions (for example, with Jolly Phonics). Do my sessions have all the parts? The answers are added to your “How is my practice?” report.',
    finish: d0 => { const ph = JSON.parse(JSON.stringify(d0)); S.teach.phonics = ph; delete S.teach.phonDraft; S.teach.draftUpdated = Date.now();
      const last = lastTeach();
      if (!last) { save(); toast('Saved'); sheet(`<h2>Phonics checklist saved</h2><p class="small">Now complete the main self-assessment “How is my practice?”: your phonics answers will appear in the same report.</p><a class="btn primary block" href="#/teach" data-close>Start my self-assessment</a>`, (el, close) => el.querySelector('[data-close]').addEventListener('click', () => close())); return; }
      const res = { ...JSON.parse(JSON.stringify(last)), id: uid(), date: todayISO(), phonics: ph, sent: false };
      teachSendSheet(res, () => { S.teach.results.pop(); }, true); } });
}
/* End of the self-assessment: finish and send to Dr Suellen Balado (with data consent) */
function teachSendSheet(res, onSave, again){
  const fam = S.family || {}, prev = lastTeach() || {};
  sheet(`<h2>Finish and send to Dr Suellen Balado</h2>
    <p class="small muted">Your report will be ready right away. With your consent, your answers also go to Dr Suellen Balado, who can review them with you in a mentoring session.</p>
    <label class="f"><span>Your name</span><input class="input" id="tN" value="${esc(res.name || prev.name || S.name || fam.parent || '')}"></label>
    <label class="f"><span>E-mail</span><input class="input" id="tE" type="email" value="${esc(res.email || prev.email || (AUTH ? AUTH.user.email : (fam.contact && /@/.test(fam.contact) ? fam.contact : '')))}"></label>
    <label class="f"><span>School (optional)</span><input class="input" id="tS" value="${esc(res.school || prev.school || fam.org || (S.brand || {}).org || '')}"></label>
    <label class="f"><span>WhatsApp (optional)</span><input class="input" id="tW" inputmode="tel" value="${esc(res.whatsapp || prev.whatsapp || (fam.contact && !/@/.test(fam.contact) ? fam.contact : ''))}"></label>
    <div class="card flat small" style="margin:4px 0 10px;padding:10px 12px"><b>Data consent</b>
      <p class="tiny" style="margin:4px 0 0">If you agree, your name, e-mail, school, WhatsApp and answers are sent to Dr Suellen Balado. They are used only to review your self-assessment and to contact you about mentoring. They are not shared with anyone else, and you can ask for them to be deleted at any time.</p></div>
    <label class="row small" style="gap:10px;margin:0 0 12px;align-items:flex-start"><input type="checkbox" id="tOk" style="width:20px;height:20px;flex:0 0 20px"> <span>I agree to send my self-assessment and contact details to Dr Suellen Balado.</span></label>
    <button class="btn primary block" id="tGo">Finish and send to Dr Suellen Balado</button>
    <button class="btn ghost block" id="tOnly" style="margin-top:8px">Finish without sending</button>`, (el, close) => {
    const g = id => el.querySelector(id);
    const done = async send => {
      const name = g('#tN').value.trim(), email = g('#tE').value.trim();
      if (!name) return toast('Please write your name');
      if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return toast('Please enter a valid e-mail.');
      if (send && !g('#tOk').checked) return toast('Please tick the consent box to send.');
      Object.assign(res, { name, email, school: g('#tS').value.trim(), whatsapp: g('#tW').value.trim() });
      if (onSave) onSave();
      S.teach.results = S.teach.results || []; S.teach.results.push(res); S.teach.draftUpdated = Date.now(); S.name = S.name || name; save();
      g('#tGo').disabled = g('#tOnly').disabled = true;
      if (send){
        try { await sbFetch('/rest/v1/teacher_assessments', { method:'POST', auth: !!AUTH, headers:{ Prefer:'return=minimal' },
          body: { name, email, school: res.school, whatsapp: res.whatsapp, country: S.country || null, scores: { ...res.scores, ...(res.phonics ? { phonics: res.phonics } : {}) }, averages: teachVals(res.scores, teachDef(res)) } }); res.sent = true; save(); }
        catch(e) { toast(I18N.t('Could not send:') + ' ' + e.message); }
      }
      close(); location.hash = '#/teach/report'; if (again) route();
    };
    g('#tGo').onclick = () => done(true); g('#tOnly').onclick = () => done(false);
  });
}
function teachSummary(res){
  const D = teachDef(res), v = teachVals(res.scores, D), ds = D.domains;
  const strong = ds.filter(d => v[d.id] >= 3).sort((a, b) => v[b.id] - v[a.id]), grow = ds.filter(d => v[d.id] < 3).sort((a, b) => v[a.id] - v[b.id]);
  return { v, strong, grow, avg: ds.reduce((t, d) => t + v[d.id], 0) / ds.length, D };
}
const TEACH_ENC = 'Thank you for taking the time to reflect on your teaching. Self-assessment is one of the most powerful tools for professional growth: every strength you see here is something the children already feel every day, and every area to grow is an opportunity, not a failure. Small, intentional changes in how we observe, plan and interact make a big difference in children\'s development. Keep going — you are not alone on this journey.';
/* Radar of the self-assessment: the eight areas plus, when the phonics checklist was done, "Synthetic phonics instruction"
   (16 points: 1–4 = 1, 5–8 = 2, 9–12 = 3, 13–16 = 4) */
const PHON_AXIS = 'Synthetic phonics instruction';
const phonLevel = ph => { const n = phonCount(ph); return n ? Math.min(4, Math.ceil(n / 4)) : 0; };
function teachChart(res, T){
  const { v, D } = teachSummary(res), ph = res.phonics || (res.scores && res.scores.phonics);
  const ax = D.domains.map(d => ({ id: d.id, short: T(d.short) })), vals = { ...v }, goal = Object.fromEntries(D.domains.map(d => [d.id, 3]));
  if (ph) { ax.push({ id: 'phon', short: T(PHON_AXIS) }); vals.phon = phonLevel(ph); goal.phon = 3; }
  return { ax, vals, goal, ph };
}
function teachReportBody(res, T){
  const { v, strong, grow, avg, D } = teachSummary(res), ax = D.domains.map(d => ({ id: d.id, short: T(d.short) }));
  const ph = res.phonics || (res.scores && res.scores.phonics);
  const phHTML = ph ? `<div style="background:#E8F1FA;border-radius:12px;padding:12px 14px;margin-top:10px"><b style="color:#355A7C"><span data-noi18n>🔤 Systematic Synthetic Phonics</span> · ${T('session checklist')}</b>
      <div style="font-size:13px;margin:6px 0 4px">${phonCount(ph)} / ${phonTotal} <span>${T('parts of the session already in place')}</span></div>
      ${PHON.parts.map(pt => { const a = ph[pt.id] || [], yes = a.filter(x => x === 1).length; return `<div style="display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #D3E2F1;padding:4px 0;font-size:12.5px"><span>${T(pt.name)}</span><b style="color:${yes === pt.items.length ? '#2F7D5B' : '#9A6A0C'}">${yes}/${pt.items.length}</b></div>`; }).join('')}
      ${PHON.parts.some(pt => (ph[pt.id] || []).includes(2)) ? `<div style="font-size:13px;margin-top:8px"><b>${T('Next steps for your phonics sessions')}</b><ul style="margin:4px 0 0;padding-left:18px">${PHON.parts.flatMap(pt => pt.items.filter((_, i) => (ph[pt.id] || [])[i] === 2)).map(it => `<li>${T(it)}</li>`).join('')}</ul></div>` : ''}</div>` : '';
  return `
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
      <div style="flex:1 1 260px;max-width:360px">${(() => { const tc = teachChart(res, T); return radar([{ values: tc.vals, color:'#355A7C' }, { values: tc.goal, color:'#B8506A', dashed:true }], { axes: tc.ax, label: T('How is my practice?') }); })()}</div>
      <div style="flex:1 1 200px">${D.domains.map(d => `<div style="display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #E3DBCF;padding:5px 0;font-size:13px"><span>${T(d.name)}</span><b style="color:${barColor(v[d.id])}">${r1(v[d.id])}</b></div>`).join('')}
        ${ph ? `<div style="display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #E3DBCF;padding:5px 0;font-size:13px"><span>${T(PHON_AXIS)} <span style="color:#7A8794;font-size:11px">(${phonCount(ph)}/${phonTotal})</span></span><b style="color:${barColor(phonLevel(ph))}">${phonLevel(ph)}</b></div>` : ''}
        <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px"><b>${T('Overall')}</b><b>${r1(avg)}</b></div>
        <div style="font-size:11px;color:#7A8794"><span>${T('Scale')}</span>: ${D.scale.map((x, i) => `${i + 1} <span>${T(x)}</span>`).join(' · ')} · <span>${T('Dashed line: Often (3)')}</span></div></div></div>
    <div style="background:#E3F1EA;border-radius:12px;padding:12px 14px;margin-top:14px"><b style="color:#2F7D5B">💪 ${T('Your strengths')}</b>
      ${strong.length ? `<ul style="margin:6px 0 0;padding-left:18px;font-size:13px">${strong.map(d => `<li><b>${T(d.name)}</b> (${r1(v[d.id])})</li>`).join('')}</ul>` : `<p style="font-size:13px;margin:6px 0 0">${T('Your strengths will show up here as your practice grows. Every step counts!')}</p>`}</div>
    <div style="background:#FDF1D8;border-radius:12px;padding:12px 14px;margin-top:10px"><b style="color:#9A6A0C">🌱 ${T('Areas to grow')}</b>
      ${grow.length ? grow.map(d => `<div style="margin-top:8px;font-size:13px"><b>${T(d.name)}</b> (${r1(v[d.id])})<div style="margin-top:2px">${T(d.tip)}</div></div>`).join('') : `<p style="font-size:13px;margin:6px 0 0">${T(D === TEACH ? 'All eight areas are at Often or above. Keep refining and sharing your practice with colleagues.' : 'All six areas are at Often or above. Keep refining and sharing your practice with colleagues.')}</p>`}</div>
    ${phHTML}
    <div style="background:#FBE7EC;border-radius:12px;padding:14px;margin-top:10px"><p style="font-size:13px;margin:0 0 8px">${T(TEACH_ENC)}</p>
      <p style="font-size:13px;margin:0"><b>Dr Suellen Balado</b><br>${T('Pedagogical mentoring')}<br>WhatsApp +55 21 99986-4676<br>Instagram @${CONFIG.instagram || 'suellenbalado.educacaobilingue'}<br>baladoneuroeducation.com.br</p></div>`;
}
function viewTeachReport(){
  const res = lastTeach(); if (!res) return location.hash = '#/teach';
  topbar({ back:'#/', title:'How is my practice?', sub:`Self-assessment · ${fmtDate(res.date)}` });
  render(`
    ${res.sent ? `<div class="banner info"><div>✓</div><div>A copy was sent to Dr Suellen Balado.</div></div>` : ''}
    <div class="card"><div class="eyebrow">Self-assessment report</div><h2 style="margin:4px 0 2px" data-noi18n>${esc(res.name)}</h2><div class="tiny muted">${fmtDate(res.date)}${res.school ? ' · <span data-noi18n>' + esc(res.school) + '</span>' : ''}</div>
      <div style="margin-top:8px">${teachReportBody(res, s => s)}</div></div>
    <div class="stack">
      <a class="btn primary block" target="_blank" rel="noopener" href="${waLink(teachWA(res))}">Send my answers to Dr Suellen Balado on WhatsApp</a>
      <button class="btn soft block" id="tPdf">Download the report (PDF)</button>
      <a class="btn soft block" id="tMail" href="#">Send a copy to my e-mail</a>
      ${res.phonics ? '' : `<a class="btn ghost block" href="#/teach/phonics" style="flex-direction:column;gap:0;line-height:1.25"><span class="tiny" style="font-weight:700;opacity:.8">Add the extra</span><span data-noi18n>Systematic Synthetic Phonics</span><span class="tiny">session checklist</span></a>`}
      <a class="btn ghost block" href="#/teach">Do a new self-assessment</a></div>
  `, { tab:'#/' });
  $('#tPdf').onclick = () => realPrint(`<section class="pr-page">${prHead(I18N.t('How is my practice?') + ' — ' + I18N.t('Self-assessment report'), fmtDate(res.date))}
    <div style="font-family:'Playfair Display',serif;font-size:22pt;color:var(--blue);margin:6px 0">${esc(res.name)}</div>${res.school ? `<div style="font-size:9pt;color:var(--mute);margin-bottom:10px">${esc(res.school)}</div>` : ''}
    ${teachReportBody(res, s => I18N.t(s))}
    <div class="pr-foot" style="display:flex;gap:10px;align-items:center"><img src="assets/logo-mark.png" alt="Balado" style="height:22px"><span>DDP · Development Driven Planning — © Dr Suellen Balado · Balado Neuro Education</span></div></section>`);
  $('#tMail').onclick = e => { e.preventDefault(); const T = s => I18N.t(s);
    const body = teachWA(res).split('\n').slice(2).join('\n') + '\n\n' + [T(TEACH_ENC), '', 'Dr Suellen Balado', T('Pedagogical mentoring'), 'WhatsApp +55 21 99986-4676', 'Instagram @' + (CONFIG.instagram || 'suellenbalado.educacaobilingue'), 'baladoneuroeducation.com.br'].join('\n');
    location.href = `mailto:${encodeURIComponent(res.email || '')}?subject=${encodeURIComponent(T('How is my practice?') + ' — ' + T('Self-assessment report'))}&body=${encodeURIComponent(body)}`; };
}
/* ---------- Self-assessment report as real files: a PDF (drawn on canvas, no library) and the chart as a PNG ---------- */
const PDF_W = 1240, PDF_H = 1754, PM = 96, PF = 'Montserrat, Arial, sans-serif', PS = 'Gelasio, Georgia, serif';
const loadImg = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
const svgImg = (s, w, h) => loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace(' width="100%"', '').replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `)));
function wrapTxt(c, s, w){
  const out = []; String(s || '').split('\n').forEach(par => { let line = '';
    par.split(/\s+/).forEach(word => { const t = line ? line + ' ' + word : word; if (c.measureText(t).width > w && line) { out.push(line); line = word; } else line = t; });
    out.push(line); }); return out;
}
function teachRadarSVG(res, T){
  const tc = teachChart(res, T);
  return radar([{ values: tc.vals, color:'#355A7C' }, { values: tc.goal, color:'#B8506A', dashed:true }], { axes: tc.ax });
}
async function teachPDF(res){
  const T = s => I18N.t(s); try { await document.fonts.ready; } catch(e) {}
  const { v, strong, grow, avg, D } = teachSummary(res), ph = res.phonics || (res.scores && res.scores.phonics);
  const logo = await loadImg('assets/logo-mark.png').catch(() => null), chart = await svgImg(teachRadarSVG(res, T), 936, 600);
  const pages = []; let c, y; const CW = PDF_W - 2 * PM, BOT = PDF_H - 130;
  const page = () => { const cv = document.createElement('canvas'); cv.width = PDF_W; cv.height = PDF_H; c = cv.getContext('2d');
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, PDF_W, PDF_H); c.fillStyle = '#355A7C'; c.fillRect(0, 0, PDF_W, 12);
    c.fillStyle = '#E3DBCF'; c.fillRect(PM, PDF_H - 100, CW, 2);
    c.font = `500 17px ${PF}`; c.fillStyle = '#7A8794'; c.textAlign = 'left'; c.fillText('DDP · Development Driven Planning — © Dr Suellen Balado · Balado Neuro Education', PM, PDF_H - 64);
    c.textAlign = 'right'; c.fillText(String(pages.length + 1), PDF_W - PM, PDF_H - 64); c.textAlign = 'left';
    pages.push(cv); y = PM - 20; };
  const need = h => { if (y + h > BOT) page(); };
  const font = (sz, wt = 400, f = PF) => { c.font = `${wt} ${sz}px ${f}`; };
  // lines: [{ s, sz, wt, col, ind, gap, right, rcol }] wrapped to width w
  const lay = (items, w) => { const L = []; items.forEach(it => { font(it.sz || 19, it.wt || 400, it.f); const rw = it.right ? (font(it.sz || 19, 700), c.measureText(it.right).width + 24) : 0; font(it.sz || 19, it.wt || 400, it.f);
    wrapTxt(c, it.s, w - (it.ind || 0) - rw).forEach((l, i) => L.push({ ...it, s: l, right: i ? '' : it.right, gap: i ? 0 : (it.gap || 0) })); }); return L; };
  const lh = l => (l.sz || 19) * 1.42 + (l.gap || 0);
  const draw = (L, x) => L.forEach(l => { y += l.gap || 0; font(l.sz || 19, l.wt || 400, l.f); c.fillStyle = l.col || '#24384B'; c.fillText(l.s, x + (l.ind || 0), y + (l.sz || 19));
    if (l.right) { font(l.sz || 19, 700); c.fillStyle = l.rcol || '#24384B'; c.textAlign = 'right'; c.fillText(l.right, x + l.w, y + (l.sz || 19)); c.textAlign = 'left'; } y += (l.sz || 19) * 1.42; });
  const box = (bg, items) => { const P = 28, L = lay(items, CW - 2 * P).map(l => ({ ...l, w: CW - 2 * P }));
    const tot = P * 2 + L.reduce((t, l) => t + lh(l), 0); if (tot < BOT - PM) need(tot);
    let i = 0; while (i < L.length) { need(P * 2 + lh(L[i]) * 2); let h = P * 2, j = i; while (j < L.length && y + h + lh(L[j]) <= BOT) { h += lh(L[j]); j++; }
      c.fillStyle = bg; c.beginPath(); c.roundRect ? c.roundRect(PM, y, CW, h, 22) : c.rect(PM, y, CW, h); c.fill();
      const y0 = y; y += P; draw(L.slice(i, j), PM + P); y = y0 + h + 18; i = j; } };
  const flow = items => lay(items, CW).forEach(l => { need(lh(l)); draw([{ ...l, w: CW }], PM); });

  page();
  // header
  if (logo) c.drawImage(logo, PM, y, 64, 64 * logo.height / logo.width);
  font(17, 700); c.fillStyle = '#B8506A'; c.fillText(T('Self-assessment report').toUpperCase(), PM + 84, y + 24);
  font(30, 700, PS); c.fillStyle = '#355A7C'; c.fillText(T('How is my practice?'), PM + 84, y + 60);
  font(18, 500); c.fillStyle = '#7A8794'; c.textAlign = 'right'; c.fillText(fmtDate(res.date), PDF_W - PM, y + 24); c.textAlign = 'left';
  y += 104; font(44, 700, PS); c.fillStyle = '#24384B'; c.fillText(res.name || '', PM, y + 44); y += 60;
  const meta = [res.school, res.email, res.whatsapp].filter(Boolean).join(' · ');
  if (meta) { font(19, 500); c.fillStyle = '#7A8794'; c.fillText(meta, PM, y + 19); y += 34; }
  y += 10;
  // chart + scores
  c.drawImage(chart, PM - 40, y, 624, 400);
  const rx = PM + 600, rw = PDF_W - PM - rx; let ry = y + 20;
  D.domains.forEach(d => { font(18, 500); const L = wrapTxt(c, T(d.name), rw - 70); L.forEach((l, i) => { c.fillStyle = '#24384B'; c.fillText(l, rx, ry + 18 + i * 24); });
    font(19, 700); c.fillStyle = barColor(v[d.id]); c.textAlign = 'right'; c.fillText(r1(v[d.id]), PDF_W - PM, ry + 18); c.textAlign = 'left';
    ry += L.length * 24 + 10; c.fillStyle = '#E3DBCF'; c.fillRect(rx, ry - 4, rw, 1.5); ry += 6; });
  if (ph) { font(18, 500); const L = wrapTxt(c, `${T(PHON_AXIS)} (${phonCount(ph)}/${phonTotal})`, rw - 70); L.forEach((l, i) => { c.fillStyle = '#24384B'; c.fillText(l, rx, ry + 18 + i * 24); });
    font(19, 700); c.fillStyle = barColor(phonLevel(ph)); c.textAlign = 'right'; c.fillText(String(phonLevel(ph)), PDF_W - PM, ry + 18); c.textAlign = 'left';
    ry += L.length * 24 + 10; c.fillStyle = '#E3DBCF'; c.fillRect(rx, ry - 4, rw, 1.5); ry += 6; }
  font(20, 700); c.fillStyle = '#24384B'; c.fillText(T('Overall'), rx, ry + 22); c.textAlign = 'right'; c.fillText(r1(avg) + ' / 4', PDF_W - PM, ry + 22); c.textAlign = 'left';
  y = Math.max(y + 410, ry + 40);
  flow([{ s: `${T('Scale')}: ${D.scale.map((x, i) => `${i + 1} ${T(x)}`).join(' · ')} · ${T('Dashed line: Often (3)')}`, sz: 16, col: '#7A8794' }]); y += 14;
  // strengths, areas to grow, phonics
  box('#E3F1EA', [{ s: T('Your strengths'), sz: 22, wt: 700, col: '#2F7D5B' }].concat(strong.length ? strong.map(d => ({ s: '• ' + T(d.name), right: r1(v[d.id]), rcol: '#2F7D5B', gap: 6 })) : [{ s: T('Your strengths will show up here as your practice grows. Every step counts!'), gap: 6 }]));
  box('#FDF1D8', [{ s: T('Areas to grow'), sz: 22, wt: 700, col: '#9A6A0C' }].concat(grow.length ? grow.flatMap(d => [{ s: T(d.name), wt: 700, right: r1(v[d.id]), rcol: '#9A6A0C', gap: 12 }, { s: T(d.tip), sz: 18 }])
    : [{ s: T(D === TEACH ? 'All eight areas are at Often or above. Keep refining and sharing your practice with colleagues.' : 'All six areas are at Often or above. Keep refining and sharing your practice with colleagues.'), gap: 6 }]));
  if (ph) { const miss = PHON.parts.flatMap(pt => pt.items.filter((_, i) => (ph[pt.id] || [])[i] === 2));
    box('#E8F1FA', [{ s: 'Systematic Synthetic Phonics · ' + T('session checklist'), sz: 22, wt: 700, col: '#355A7C' }, { s: `${phonCount(ph)} / ${phonTotal} ${T('parts of the session already in place')}`, gap: 4 }]
      .concat(PHON.parts.map(pt => { const yes = (ph[pt.id] || []).filter(x => x === 1).length; return { s: T(pt.name), right: `${yes}/${pt.items.length}`, rcol: yes === pt.items.length ? '#2F7D5B' : '#9A6A0C', gap: 4 }; }))
      .concat(miss.length ? [{ s: T('Next steps for your phonics sessions'), wt: 700, gap: 12 }].concat(miss.map(it => ({ s: '• ' + T(it), sz: 18 }))) : [])); }
  // all the answers
  need(220); y += 10; flow([{ s: T('My answers'), sz: 30, wt: 700, f: PS, col: '#355A7C' }]); y += 6;
  D.domains.forEach(d => { need(90); flow([{ s: T(d.name), sz: 21, wt: 700, right: r1(v[d.id]), rcol: barColor(v[d.id]), gap: 14 }]);
    d.items.forEach((it, i) => { const x = (res.scores[d.id] || [])[i]; flow([{ s: T(it), sz: 17, ind: 18, right: x ? T(D.scale[x - 1]) : '—', rcol: x ? barColor(x) : '#7A8794', gap: 4 }]); }); });
  if (ph) { need(90); flow([{ s: 'Systematic Synthetic Phonics', sz: 21, wt: 700, right: `${phonCount(ph)}/${phonTotal}`, gap: 14 }]);
    PHON.parts.forEach(pt => pt.items.forEach((it, i) => { const x = (ph[pt.id] || [])[i]; flow([{ s: T(it), sz: 17, ind: 18, right: x ? T(PHON.scale[x - 1]) : '—', rcol: x === 1 ? '#2F7D5B' : '#9A6A0C', gap: 4 }]); })); }
  y += 18;
  box('#FBE7EC', [{ s: T(TEACH_ENC), sz: 18 }, { s: 'Dr Suellen Balado', wt: 700, gap: 14 }, { s: T('Pedagogical mentoring') }, { s: 'WhatsApp +55 21 99986-4676' },
    { s: 'Instagram @' + (CONFIG.instagram || 'suellenbalado.educacaobilingue') }, { s: 'baladoneuroeducation.com.br' }]);
  // pages → JPEG → PDF
  const imgs = pages.map(cv => { const b = atob(cv.toDataURL('image/jpeg', 0.86).split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; });
  return pdfFromJpegs(imgs, PDF_W, PDF_H);
}
function pdfFromJpegs(imgs, w, h){
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = p => { const b = typeof p === 'string' ? enc.encode(p) : p; parts.push(b); len += b.length; };
  const obj = (id, ...body) => { offs[id] = len; push(`${id} 0 obj\n`); body.forEach(push); push('\nendobj\n'); };
  const W = 595.28, H = 841.89, n = imgs.length;
  push('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Kids [${imgs.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] /Count ${n} >>`);
  imgs.forEach((im, i) => { const p = 3 + i * 3, cs = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`;
    obj(p, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`);
    obj(p + 1, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    obj(p + 2, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.length} >>\nstream\n`, im, '\nendstream'); });
  const xref = len, total = 3 + n * 3;
  push(`xref\n0 ${total}\n0000000000 65535 f \n` + offs.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}
async function teachChartPNG(res){
  const T = s => I18N.t(s); try { await document.fonts.ready; } catch(e) {}
  const { avg } = teachSummary(res), im = await svgImg(teachRadarSVG(res, T), 1010, 648);
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 900; const c = cv.getContext('2d');
  c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 1080, 900); c.fillStyle = '#355A7C'; c.fillRect(0, 0, 1080, 12);
  c.font = `700 40px ${PS}`; c.fillStyle = '#355A7C'; c.fillText(T('How is my practice?'), 60, 82);
  c.font = `500 24px ${PF}`; c.fillStyle = '#7A8794'; c.fillText([res.name, fmtDate(res.date), `${T('Overall')} ${r1(avg)} / 4`].filter(Boolean).join(' · '), 60, 124);
  c.drawImage(im, 35, 160);
  c.font = `500 18px ${PF}`; c.fillText('DDP · Development Driven Planning — Dr Suellen Balado', 60, 868);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
const fileSafe = s => String(s || '').replace(/[\\/:*?"<>|]+/g, '').trim();
async function teachFiles(res){
  const T = s => I18N.t(s), base = `${fileSafe(T('How is my practice?'))} - ${fileSafe(res.name)} - ${res.date}`;
  const [pdf, png] = await Promise.all([teachPDF(res), teachChartPNG(res)]);
  return [new File([pdf], base + '.pdf', { type: 'application/pdf' }), new File([png], base + '.png', { type: 'image/png' })];
}
const saveBlob = f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
/* Admin · teachers' self-assessments */
async function adminTeachHTML(box){
  if (!AUTH) { box.innerHTML = `<div class="card sky small">Sign in with your admin account to see the self-assessments. <button class="btn sm primary" data-auth="in" style="margin-top:8px">Sign in</button></div>`; return; }
  if (!AUTH.isAdmin) await checkAdmin();
  if (!AUTH.isAdmin) { box.innerHTML = `<div class="card small">This account (${esc(AUTH.user.email)}) is not an admin account.</div>`; return; }
  box.innerHTML = '<p class="muted small">Loading…</p>';
  let rows;
  try { rows = await sbFetch('/rest/v1/teacher_assessments?select=*&order=created_at.desc&limit=1000'); }
  catch(e) { box.innerHTML = /schema cache|does not exist|404/i.test(e.message + ' ' + e.status) ? `<div class="card sky small"><b>Self-assessment table not set up yet</b><p style="margin:6px 0 0">Run the "teacher self-assessment" SQL script in Supabase (SQL Editor) once, then open this tab again.</p></div>` : `<div class="card small">Could not load: ${esc(e.message)}</div>`; return; }
  const draw = () => {
    box.innerHTML = rows.length ? `<div class="section-head"><h2>Teachers' self-assessments</h2><span class="tiny muted">${rows.length}</span></div><div class="list">${rows.map(r => { const sm = teachSummary({ scores: r.scores || {} });
      return `<a class="item" href="javascript:void 0" data-ta="${r.id}"><div class="avatar">${initials(r.name || '?')}</div><div class="grow"><b data-noi18n>${esc(r.name || '')}</b><div class="tiny muted"><span data-noi18n>${esc([r.school, r.email].filter(Boolean).join(' · '))}</span> · ${fmtDate((r.created_at || '').slice(0, 10))}</div></div><span class="chip ${sm.grow.length ? 'amber' : 'green'}">${r1(sm.avg)}</span><span class="chev">${svg('chevron', 18)}</span></a>`; }).join('')}</div>`
      : `<div class="card empty"><p class="muted">No self-assessments yet.</p></div>`;
    box.querySelectorAll('[data-ta]').forEach(a => a.onclick = () => { const r = rows.find(x => String(x.id) === a.dataset.ta); if (!r) return;
      const res = { name: r.name, date: (r.created_at || '').slice(0, 10), scores: r.scores || {}, phonics: (r.scores || {}).phonics };
      sheet(`<h2 data-noi18n>${esc(r.name)}</h2><div class="tiny muted" style="margin-bottom:8px"><span data-noi18n>${esc([r.school, r.email, r.whatsapp].filter(Boolean).join(' · '))}</span> · ${fmtDate(res.date)}</div>
        ${teachReportBody(res, s => s)}
        <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">${r.whatsapp ? `<a class="btn sm primary" target="_blank" rel="noopener" href="https://wa.me/${String(r.whatsapp).replace(/\D/g, '')}">WhatsApp</a>` : ''}${r.email ? `<a class="btn sm soft" href="mailto:${esc(r.email)}">E-mail</a>` : ''}
        <button class="btn sm soft" id="taPdf">PDF</button><button class="btn sm ghost" id="taDel" style="color:var(--red);border-color:var(--red)">Delete</button></div>`, (el, close) => {
        el.querySelector('#taPdf').onclick = () => teachFiles({ ...res, school: r.school, email: r.email, whatsapp: r.whatsapp }).then(f => saveBlob(f[0])).catch(e => toast(e.message));
        el.querySelector('#taDel').onclick = async () => { if (!confirm(I18N.t('Delete this self-assessment?'))) return;
          try { await sbFetch(`/rest/v1/teacher_assessments?id=eq.${r.id}`, { method:'DELETE' }); rows = rows.filter(x => x !== r); close(); draw(); } catch(e) { toast('Could not save: ' + e.message); } };
      });
    });
  };
  draw();
}

function proProfile(){ if (!S.school){ S.school = true; S.role = 'teacher'; } save(); }
const ORG = () => ({ Org: S.org === 'clinic' ? 'Clinic' : 'School', Pros:'Professionals', add:'+ Add a professional', addT:'Add a professional',
  empty:'Add a professional: they receive an invitation by e-mail and see the children you assign to them.' });
/* School / clinic: its professionals (teachers and therapists). Each one can be assigned several groups. */
function pros(){
  S.pros = S.pros || [];
  S.classes.filter(assignedOut).forEach(k => { if (!S.pros.some(p => p.email === k.assign.email)) S.pros.push({ email: k.assign.email, name: k.pro ? k.name : k.assign.email.split('@')[0], at: k.assign.at || todayISO() }); });
  return S.pros;
}
const proGroups = e => S.classes.filter(k => assignedOut(k) && k.assign.email === e);
const proName = e => (pros().find(p => p.email === e) || {}).name || e;
function groupForPro(e){ let k = proGroups(e)[0]; if (!k){ k = { id: uid(), name: proName(e), set: 'prek', created: todayISO(), assign: { email: e, at: todayISO() } }; S.classes.push(k); } return k; }
const linked = c => { const k = c && c.classId && klass(c.classId); return !!(k && sharedIn(k)); };   // child of a school / clinic (professional's view)
const ownGroups = () => S.classes.filter(k => !sharedIn(k));
function viewOrgChoice(){
  topbar({ title:'Welcome', sub:'Pro plan' });
  render(`<h1 style="margin-top:8px">How will you use DDP?</h1>
    <p class="muted">This sets up your account. You can change it later in Settings.</p>
    <div id="orgt">
      ${[['school','We are a school','Add children, invite your teachers and assign children to each teacher.'],
         ['clinic','We are a clinic','Add children, invite your therapists and assign children to each therapist.']]
        .map(([id, t, d]) => `<button class="role" data-o="${id}"><div class="area-ico">${svg(id === 'school' ? 'class' : 'therapist')}</div><div><b>${t}</b><div class="small muted">${d}</div></div></button>`).join('')}
    </div>`, { tab:'#/classes' });
  $('#orgt').onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; S.org = b.dataset.o; S.school = true; S.role = 'teacher'; save(); sendPresence(); route(); };
}
function proItem(p){
  const gs = proGroups(p.email), n = S.children.filter(c => gs.some(k => k.id === c.classId)).length, joined = gs.some(k => k.proJoined);
  return `<button class="item" data-pro="${esc(p.email)}" style="width:100%;text-align:left;border:0;font:inherit;cursor:pointer"><div class="avatar">${initials(p.name)}</div><div class="grow"><b>${esc(p.name)}</b><div class="tiny muted" style="word-break:break-all">${esc(p.email)}</div>
    <div class="tiny">${gs.length} ${I18N.t(gs.length === 1 ? 'group' : 'groups')} · ${n} ${I18N.t(n === 1 ? 'child' : 'children')} · ${joined ? '<span style="color:var(--green)">✓ Joined</span>' : '<span style="color:var(--amber, #B7791F)">⏳ Invitation sent</span>'}</div></div><span class="chev">${svg('chevron',18)}</span></button>`;
}
function proDetailSheet(e){
  const p = pros().find(x => x.email === e); if (!p) return;
  const gs = proGroups(e), joined = gs.some(k => k.proJoined);
  sheet(`<h2 data-noi18n>${esc(p.name)}</h2><p class="small muted" data-noi18n style="margin-top:-6px">${esc(p.email)}</p>
    <div class="eyebrow" style="margin-top:12px">Groups</div>
    ${gs.length ? `<div class="list">${gs.map(k => { const n = S.children.filter(c => c.classId === k.id).length; return `<a class="item" href="#/class/${k.id}" data-close><div class="avatar">${svg('class', 20)}</div><div class="grow"><b>${esc(k.name)}</b><div class="tiny muted">${n} ${I18N.t(n === 1 ? 'child' : 'children')}</div></div><span class="chev">${svg('chevron',18)}</span></a>`; }).join('')}</div>`
      : '<p class="small muted">No groups yet. Assign children or a group to this professional.</p>'}
    <button class="btn soft block" id="pgNew" style="margin-top:10px">+ New group for this professional</button>
    ${joined ? '' : '<button class="btn primary block" id="pInv" style="margin-top:8px">Send the invitation again</button>'}
    <button class="btn ghost block" id="pDel" style="margin-top:8px;border-color:var(--red);color:var(--red)">Remove professional</button>`, (el, close) => {
    el.querySelectorAll('[data-close]').forEach(a => a.addEventListener('click', () => close()));
    el.querySelector('#pgNew').onclick = () => { close(); setTimeout(() => classSheet(null, e), 250); };
    el.querySelector('#pInv')?.addEventListener('click', () => { close(); inviteSheet(p); });
    el.querySelector('#pDel').onclick = () => { close(); confirmSheet(I18N.t('Remove') + ' ' + p.name + '?', 'Their groups and children stay in your account, without a professional. They will no longer see them.', 'Remove', async () => {
      S.pros = pros().filter(x => x.email !== e); for (const k of gs) await setAssignment(k, ''); save(); route(); toast('Removed'); }); };
  });
}
function proSheet(){
  if (!AUTH) return sheet(`<h2>Add a professional</h2><p class="small muted">To invite a professional and share children with them, you need an account. Sign in first.</p><button class="btn primary block" data-auth="in">Sign in</button><button class="btn ghost block" data-auth="up" style="margin-top:8px">Create account</button>`, (el, close) => el.querySelectorAll('[data-auth]').forEach(b => b.onclick = () => { close(); authSheet(b.dataset.auth === 'up'); }));
  sheet(`<h2>Add a professional</h2>
    <p class="small muted">A teacher or therapist. We create an invitation for them. When they sign up with this e-mail, they see the groups and children you assign to them, and you both follow their progress.</p>
    <label class="f"><span>Name</span><input class="input" id="pn" autocomplete="off" placeholder="e.g. Ana Souza"></label>
    <label class="f"><span>E-mail</span><input class="input" id="pe" type="email" inputmode="email" autocomplete="off" placeholder="name@email.com"></label>
    <div id="perr" class="small" style="color:var(--red);margin-bottom:10px"></div>
    <button class="btn primary block" id="pok">Add and invite</button>`, (el, close) => {
    el.querySelector('#pok').onclick = () => {
      const name = el.querySelector('#pn').value.trim(), e = el.querySelector('#pe').value.trim().toLowerCase(), err = el.querySelector('#perr');
      if (!name) return err.textContent = I18N.t('Please enter the name.');
      if (!/^\S+@\S+\.\S+$/.test(e)) return err.textContent = I18N.t('Please enter a valid e-mail.');
      if (e === myEmail()) return err.textContent = I18N.t('This is your own e-mail. Enter the professional\'s e-mail.');
      if (pros().some(p => p.email === e)) return err.textContent = I18N.t('This professional is already on your list.');
      const p = { email: e, name, at: todayISO() }; S.pros.push(p); save(); close(); route(); inviteSheet(p);
    };
  });
}
async function inviteLink(p){
  const d = await packData({ t:'ddp-invite', v:1, org: S.name || '', type: S.org || 'school', email: p.email, name: p.name });
  return location.origin + location.pathname + '#/join/' + d;
}
async function inviteSheet(p){
  const link = await inviteLink(p), O = ORG();
  const subj = I18N.t('Invitation to DDP Screening');
  const body = `${I18N.t('Hello')} ${p.name.split(' ')[0]}!\n\n${S.name || I18N.t(O.Org)} ${I18N.t('invited you to follow children on DDP Screening, the developmental screening app by Dr Suellen Balado.')}\n\n${I18N.t('Open this link and create your account with this e-mail')} (${p.email}):\n${link}\n\n${I18N.t('You will see the children assigned to you.')}`;
  sheet(`<h2><span>Invite</span> <span data-noi18n>${esc(p.name)}</span></h2>
    <p class="small muted">Send the invitation link to <b data-noi18n>${esc(p.email)}</b>. They must create their account with this e-mail to see the children assigned to them.</p>
    <a class="btn primary block" href="mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}">✉️ Send by e-mail</a>
    <a class="btn soft block" style="margin-top:8px" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(body)}">Send on WhatsApp</a>
    <button class="btn ghost block" style="margin-top:8px" id="icopy">Copy the link</button>
    <p class="tiny muted" style="margin-top:10px">"Send by e-mail" opens your e-mail app with the message ready.</p>`, el => {
    el.querySelector('#icopy').onclick = () => { navigator.clipboard?.writeText(link).then(() => toast('Link copied'), () => toast(link)); };
  });
}
async function viewJoin(data){
  let inv; try { inv = await unpackData(data); } catch(e) { inv = null; }
  if (!inv || inv.t !== 'ddp-invite') { toast('This invitation link is not valid'); return location.hash = '#/'; }
  let role = S.role === 'teacher' || S.role === 'therapist' ? (S.school ? (inv.type === 'clinic' ? 'therapist' : 'teacher') : S.role) : inv.type === 'clinic' ? 'therapist' : 'teacher';
  topbar({ back:'#/', title:'Invitation' });
  render(`<div class="card sky" style="margin-top:8px"><div style="font-size:40px">🤝</div>
      <h2 style="margin:6px 0" data-noi18n>${esc(inv.org || I18N.t(inv.type === 'clinic' ? 'Clinic' : 'School'))}</h2>
      <p class="small" style="margin:0">invited you to follow children on DDP Screening as a professional.</p>
      <p class="small" style="margin:6px 0 0">You will see the groups and children assigned to you, and you can give each group the name you like. Your own children and groups stay separate.</p></div>
    <label class="f"><span>I am a</span><div class="seg" id="jrole">${[['teacher','Teacher'],['therapist','Therapist']].map(([id, l]) => `<button type="button" data-r="${id}" class="${role===id?'on':''}">${l}</button>`).join('')}</div></label>
    <label class="f"><span>Your name (appears on reports)</span><input class="input" id="uname" value="${esc(S.name || inv.name || '')}" autocomplete="name"></label>
    <label class="f"><span>Where in the world are you?</span>${countrySelect('ucountry', S.country || 'BR')}</label>
    <div class="banner info"><div>✉️</div><div>Use this e-mail: <b data-noi18n>${esc(inv.email)}</b></div></div>
    <button class="btn primary block" id="jup">Create my account</button>
    <button class="btn ghost block" id="jin" style="margin-top:8px">I already have an account</button>`, { tab:'' });
  const go = create => { S.name = $('#uname').value.trim() || S.name; S.country = $('#ucountry').value || S.country;
    S.role = role; S.school = false;
    save(); sendPresence();
    if (AUTH && myEmail() === (inv.email || '').toLowerCase()) { location.hash = '#/classes'; return cloudSync(true); }
    location.hash = '#/classes'; setTimeout(() => authSheet(create, inv.email), 50); };
  $('#jrole').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; role = b.dataset.r; document.querySelectorAll('#jrole button').forEach(x => x.classList.toggle('on', x === b)); };
  $('#jup').onclick = () => go(true); $('#jin').onclick = () => go(false);
}
function viewClasses(){
  if (needRole()) return;
  if (S.school && !S.org) return viewOrgChoice();
  if (S.school) return viewOrg();
  topbar({ title:'Groups', sub: roleLabel() });
  render(`
    ${signInNudge()}
    ${S.classes.length ? `<div class="list">${S.classes.map(k => { const n = S.children.filter(c => c.classId === k.id).length;
      return `<a class="item" href="#/class/${k.id}"><div class="avatar">${svg('class', 22)}</div><div class="grow"><b>${esc(k.name)}</b><div class="tiny muted">${SET[k.set].name} · ${n} student${n===1?'':'s'}${sharedIn(k) ? ' · 🤝 ' + esc(k.sharedBy.name || k.sharedBy.email) : assignedOut(k) ? ' · 🤝 ' + esc(k.assign.email) : ''}</div></div><span class="chev">${svg('chevron',18)}</span></a>`; }).join('')}</div>` :
      `<div class="card empty"><div class="big">🏫</div><h2>Create your first group</h2><p class="muted">Add all your students at once, choose the rubric set for the group and assess everyone in one table.</p><button class="btn primary" id="add1">New group</button></div>`}
      ${recoResourcesHTML(S.children)}${followUpCard()}
  `, { tab:'#/classes' });
  bindFollowUp();
  document.querySelectorAll('#reco [data-pdf]').forEach(b => b.onclick = () => resourceLangSheet(b.dataset.pdf, true));
  $('#add1')?.addEventListener('click', () => classSheet());
  proFab(true);
}
function viewOrg(){
  const O = ORG(), list = pros();
  const none = S.children.filter(c => !c.classId || !klass(c.classId) || !assignedOut(klass(c.classId))).length;
  topbar({ title: S.name || O.Org, sub: roleLabel() });
  render(`
    ${signInNudge()}
    <div class="grid2" style="margin:4px 0 14px"><button class="btn primary" id="oKid">+ Add a child</button><button class="btn soft" id="oPro">${O.add}</button></div>
    <div class="section-head"><h2>${O.Pros}</h2></div>
    ${list.length ? `<div class="list" id="prolist">${list.map(proItem).join('')}</div>` : `<div class="card empty"><p class="muted">${O.empty}</p></div>`}
    ${none ? `<a class="card flat small" href="#/children" style="display:block;text-decoration:none;color:inherit">👶 ${none === 1 ? I18N.t('1 child not assigned to a professional yet') : none + ' ' + I18N.t('children not assigned to a professional yet')} ›</a>` : ''}
    <div class="section-head"><h2>Groups</h2><button class="btn sm soft" id="oGrp">New group</button></div>
    ${S.classes.length ? `<div class="list">${S.classes.map(k => { const n = S.children.filter(c => c.classId === k.id).length;
      return `<a class="item" href="#/class/${k.id}"><div class="avatar">${svg('class', 22)}</div><div class="grow"><b>${esc(k.name)}</b><div class="tiny muted">${SET[k.set].name} · ${n} ${I18N.t(n === 1 ? 'child' : 'children')}${assignedOut(k) ? ' · 🤝 ' + esc(proName(k.assign.email)) : ''}</div></div><span class="chev">${svg('chevron',18)}</span></a>`; }).join('')}</div>`
      : `<div class="card flat small muted">Create groups (for example a class) and assign each one to a professional.</div>`}
    ${followUpCard()}
  `, { tab:'#/classes' });
  bindFollowUp();
  $('#prolist')?.addEventListener('click', e => { const b = e.target.closest('[data-pro]'); if (b) proDetailSheet(b.dataset.pro); });
  $('#oKid').onclick = () => addChildSheet();
  $('#oPro').onclick = () => proSheet();
  $('#oGrp').onclick = () => classSheet();
  proFab(true);
}
function classSheet(k, forPro){
  const editing = !!k, shared = editing && sharedIn(k);
  sheet(`<h2>${editing ? 'Edit group' : 'New group'}</h2>
    <label class="f"><span>Group name</span><input class="input" id="kn" value="${esc(k?.name || '')}" placeholder="e.g. PreK A"></label>
    ${S.school && !editing && pros().length ? `<label class="f"><span>Professional</span><select class="input" id="kp"><option value="">No professional yet</option>${pros().map(p => `<option value="${esc(p.email)}" ${forPro === p.email ? 'selected' : ''}>${esc(p.name)} · ${esc(p.email)}</option>`).join('')}</select></label>` : ''}
    <label class="f" ${shared ? 'hidden' : ''}><span>Rubric set for this group</span><div class="seg" id="sets">${D.sets.map(s => `<button data-s="${s.id}" class="${(k?.set||'prek')===s.id?'on':''}">${s.name}<div class="tiny" style="font-weight:500">${s.range}</div></button>`).join('')}</div></label>
    ${editing ? '' : `<label class="f"><span>Students — one per line: <b>name and date of birth</b> (DD/MM/YYYY)</span><textarea class="input" id="ks" rows="7" placeholder="Ana Silva 14/03/2022&#10;Pedro Costa 02/11/2021"></textarea></label><div class="tiny muted" style="margin:-8px 0 14px">You can paste the list straight from a spreadsheet.</div>`}
    <button class="btn primary block" id="ok">${editing ? 'Save' : 'Create group'}</button>
    ${editing && sharedIn(k) ? `<div class="tiny muted" style="margin:-8px 0 14px">Only you see this name. ${esc(k.sharedBy.name || k.sharedBy.email)} calls it: <b>${esc(k.orgName || '')}</b></div><div class="tiny muted" style="text-align:center;margin-top:10px">This group belongs to the school or clinic that shared it, so only they can delete it.</div>` : ''}
    ${editing && !sharedIn(k) ? `<button class="btn ghost block" id="del" style="margin-top:10px;border-color:var(--red);color:var(--red)">Delete group</button>` : ''}`, (el, close) => {
    let set = k?.set || 'prek';
    el.querySelector('#sets').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; set = b.dataset.s; el.querySelectorAll('#sets button').forEach(x => x.classList.toggle('on', x === b)); };
    el.querySelector('#ok').onclick = () => {
      const name = el.querySelector('#kn').value.trim(); if (!name) return toast('Give the group a name');
      if (shared){ k.myName = name === k.orgName ? '' : name; k.name = name; save(); close(); return route(); }
      if (editing){ k.name = name; k.set = set; S.children.filter(c => c.classId === k.id).forEach(c => c.set = set); save(); close(); return route(); }
      const nk = { id: uid(), name, set, created: todayISO() }; S.classes.push(nk);
      const pe = el.querySelector('#kp')?.value; if (pe) nk.assign = { email: pe, at: todayISO() };
      const r = parseStudents(el.querySelector('#ks').value, nk);
      save(); close(); location.hash = '#/class/' + nk.id;
      setTimeout(() => importResult(r), 300);
    };
    el.querySelector('#del')?.addEventListener('click', () => { close(); confirmSheet('Delete ' + k.name + '?', assignedOut(k) ? 'Students stay in your children list, without a group. The assigned professional will no longer see this group.' : 'Students stay in your children list, without a group.', 'Delete group', () => { S.children.forEach(c => { if (c.classId === k.id) c.classId = ''; }); S.classes = S.classes.filter(x => x !== k); markDeleted(k.id); save(); location.hash = '#/classes'; if (assignedOut(k) && AUTH) sbFetch('/rest/v1/shared_groups?id=eq.' + encodeURIComponent(k.id), { method:'DELETE' }).catch(() => {}); }); });
  });
}
const MONTHS = {jan:1,january:1,janeiro:1,feb:2,february:2,fev:2,fevereiro:2,mar:3,march:3,marco:3,'março':3,apr:4,april:4,abr:4,abril:4,may:5,mai:5,maio:5,jun:6,june:6,junho:6,jul:7,july:7,julho:7,aug:8,august:8,ago:8,agosto:8,sep:9,sept:9,september:9,set:9,setembro:9,oct:10,october:10,out:10,outubro:10,nov:11,november:11,novembro:11,dec:12,december:12,dez:12,dezembro:12};
function mkDate(y, mo, d){
  y = +y; mo = +mo; d = +d;
  if (y < 100) y += 2000;
  if (mo > 12 && d <= 12) [mo, d] = [d, mo];          // MM/DD/YYYY written by mistake
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 2000 || y > new Date().getFullYear()) return null;
  const iso = `${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const t = new Date(iso + 'T12:00:00'); if (isNaN(t) || t.getDate() !== d || t > new Date()) return null;
  return iso;
}
/* Finds a date anywhere in the line; returns { dob, rest } */
function findDate(line){
  let m;
  if ((m = line.match(/(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})/))) return { dob: mkDate(m[1], m[2], m[3]), rest: line.replace(m[0], ' ') };
  if ((m = line.match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})(?!\d)/))) return { dob: mkDate(m[3], m[2], m[1]), rest: line.replace(m[0], ' ') };
  if ((m = line.match(/(\d{1,2})\s*(?:de\s+)?([A-Za-zÀ-ÿ]{3,10})\.?\s*(?:de\s+)?(\d{4})/i)) && MONTHS[m[2].toLowerCase()]) return { dob: mkDate(m[3], MONTHS[m[2].toLowerCase()], m[1]), rest: line.replace(m[0], ' ') };
  return { dob: null, rest: line };
}
function parseStudents(txt, k){
  let added = 0; const bad = [];
  (txt || '').split(/\r?\n/).map(l => l.replace(/ /g, ' ').trim()).filter(Boolean).forEach(l => {
    if (/^(name|nome|student|aluno)\b/i.test(l) && !/\d/.test(l)) return;   // header row
    const { dob, rest } = findDate(l);
    const name = rest.replace(/^\s*\d+[.)-]\s+/, '').replace(/[,;\t|]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s\-–—:.]+|[\s\-–—:.]+$/g, '').trim();
    if (!dob || !name){ bad.push(l); return; }
    S.children.push({ id: uid(), name, dob, set: k.set, classId: k.id, records: [], sessions: [], created: todayISO() }); added++;
  });
  return { added, bad };
}
function importResult(r, then){
  if (!r.bad.length){ toast(`${r.added} student${r.added===1?'':'s'} added`); return then && then(); }
  sheet(`<h2>${r.added} added · ${r.bad.length} not understood</h2>
    <p class="small muted">These lines need a name and a valid date of birth (for example <b>Ana Silva 14/03/2022</b>):</p>
    <div class="card flat small" style="max-height:40dvh;overflow:auto">${r.bad.map(l => `<div style="padding:4px 0;border-bottom:1px solid var(--line)">${esc(l)}</div>`).join('')}</div>
    <button class="btn primary block" id="ok">OK</button>`, (el, close) => el.querySelector('#ok').onclick = () => { close(); then && then(); });
}
function viewClass(id){
  const k = klass(id); if (!k) return location.hash = '#/classes';
  let gsort = 'name'; try { gsort = localStorage.getItem('ddp.gsort') || 'name'; } catch(e){}
  const kids = sortKids(S.children.filter(c => c.classId === k.id), gsort);
  const cp = classProfile(k), assessed = kids.filter(c => assessedCount(profile(c)) === 6).length;
  topbar({ back:'#/classes', title: k.name, sub: `${SET[k.set].name} · ${kids.length} students`, actions:`<button class="iconbtn" id="edit" aria-label="Edit">${svg('edit')}</button>` });
  const outOfRange = kids.filter(c => suggestSet(ageMonths(c.dob)) !== k.set).length;
  render(`
    ${groupShareCard(k)}
    <div class="card">
      <div class="row between"><div><div class="eyebrow">Group screening</div><b>${assessed} of ${kids.length} students fully assessed</b></div>${setChip(k.set)}</div>
      <div class="progress" style="margin:10px 0 14px"><i style="width:${kids.length ? assessed/kids.length*100 : 0}%"></i></div>
      ${k.draft ? `<div class="banner pink" style="margin:0 0 12px"><div>📝</div><div><b>Unfinished group assessment</b> — stopped at strand ${(k.draft.idx||0)+1} of 33 · ${fmtDate(new Date(k.draft.updated).toISOString().slice(0,10))}. <button class="btn sm ghost" id="discardK" style="margin-top:8px;padding:6px 12px">Discard</button></div></div>` : ''}
      <div class="grid2"><a class="btn primary sm ${kids.length?'':'disabled'}" href="#/class/${k.id}/assess" ${kids.length?'':'style="opacity:.45;pointer-events:none"'}>${k.draft ? 'Continue assessment' : 'Assess whole group'}</a>
      <a class="btn soft sm" href="#/class/${k.id}/report" ${Object.keys(cp.scores).length?'':'style="opacity:.45;pointer-events:none"'}>Group report</a></div>
      <p class="tiny muted" style="margin:10px 0 0">Two ways to assess, and both count in the group report: <b>the whole group together</b> (one strand at a time, a row per student) or <b>one student at a time</b> (tap a student below → Full screening). Use the individual way for a child who joins mid-year.</p>
    </div>
    ${(() => { const vals = Object.fromEntries(AREAS.map(x => [x.id, cp.scores[x.id] ? avg(cp.scores[x.id]) : null]));
      return Object.keys(cp.scores).length ? `<div class="card"><div class="row between"><div class="eyebrow" style="margin:0">Group profile</div><a class="small" style="white-space:nowrap" href="#/class/${k.id}/report">Full report ›</a></div>
        ${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(x => [x.id, GOAL])), color:'#B8506A', dashed:true }])}
        <div class="legend-row"><span><i></i>Group (mode per strand)</span><span><i class="d"></i>Goal: Proficient</span></div>
        ${scaleLegend()}</div>`
      : `<div class="card flat small muted" style="text-align:center">The group graph appears here after the first group assessment.</div>`; })()}
    ${(() => { const d = kids.filter(c => screeningDue(c)); return d.length ? `<div class="banner warn"><div>🔔</div><div><b>${d.length === 1 ? I18N.t('1 student has reached a new age milestone') : d.length + ' ' + I18N.t('students have reached a new age milestone')}</b> <span>(full or half year) since the last assessment:</span> <span data-noi18n>${d.map(c => esc(c.name.split(' ')[0])).join(', ')}.</span> <span>Time to reassess the group.</span></div>${dueX(d.map(c => c.id))}</div>` : ''; })()}
    ${outOfRange ? `<div class="banner info"><div>ℹ️</div><div>${outOfRange} student${outOfRange>1?'s are':' is'} outside the age range of the ${SET[k.set].name} set (marked with a dot below). The group keeps the set you chose; flags in reports take each child's age into account.</div></div>` : ''}
    <div class="section-head"><h2>Students</h2>${sharedIn(k) ? '' : '<button class="btn sm soft" id="addmany">Add students</button>'}</div>
    ${kids.length > 1 ? `<div class="seg" id="gsort" style="margin:0 0 10px">${[['name','A–Z'],['age','Age'],['support','Support level']].map(([v, l]) => `<button type="button" data-v="${v}" class="${gsort===v?'on':''}" style="font-size:13px;padding:8px 6px">${l}</button>`).join('')}</div>` : ''}
    ${kids.length ? `<div class="list">${kids.map(c => classChildItem(c, k, gsort === 'support')).join('')}</div>${gsort === 'support' ? `<div class="tiny muted" style="margin:6px 2px 10px">Children who need the most support come first, by the mean of the areas assessed. Children not yet assessed are at the end.</div>` : ''}${fitKey(k, kids)}` : `<div class="card empty"><p class="muted">No students in this group yet.</p></div>`}
    <button class="btn primary block" id="shareK" style="margin-top:16px" ${Object.keys(cp.scores).length ? '' : 'disabled'}>Share data with Dr Suellen Balado</button>
    ${kids.length ? `<button class="btn ghost block" id="csvK" style="margin-top:8px">Export group data (CSV)</button>` : ''}
    <div class="tiny muted" style="text-align:center;margin-top:6px">${k.sharedAt ? 'Last sent: ' + fmtDate(k.sharedAt) : Object.keys(cp.scores).length ? 'The group and its students' : 'Available after the first assessment'}</div>
  `, { tab:'#/classes' });
  $('#gsort')?.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; try { localStorage.setItem('ddp.gsort', b.dataset.v); } catch(er){} const y = window.scrollY; route(); window.scrollTo(0, y); });
  $('#shareK').onclick = () => shareClassSheet(k);
  $('#csvK') && ($('#csvK').onclick = () => csvExport(kids, k.name));
  $('#edit').onclick = () => classSheet(k);
  $('#assignK')?.addEventListener('click', () => assignSheet(k));
  $('#inviteK')?.addEventListener('click', () => inviteSheet({ email: k.assign.email, name: proName(k.assign.email) }));
  $('#discardK')?.addEventListener('click', () => confirmSheet('Discard the unfinished assessment?', 'Answers that were not saved as a finished assessment will be lost.', 'Discard', () => { delete k.draft; save(); route(); }));
  $('#addmany') && ($('#addmany').onclick = () => sheet(`<h2>Add students</h2><label class="f"><span>One per line: <b>name and date of birth</b> (DD/MM/YYYY)</span><textarea class="input" id="ks" rows="8" placeholder="Ana Silva, 14/03/2022"></textarea></label><button class="btn primary block" id="ok">Add</button>`,
    (el, close) => el.querySelector('#ok').onclick = () => { const r = parseStudents(el.querySelector('#ks').value, k); save(); close(); route(); importResult(r); }));
}

/* --- Class questionnaire: one strand at a time, a row per student --- */
function viewClassAssess(id){
  const k = klass(id); if (!k) return location.hash = '#/classes';
  const kids = S.children.filter(c => c.classId === k.id).sort((a, b) => a.name.localeCompare(b.name));
  const flat = AREAS.flatMap(a => a.strands.map((s, i) => ({ a, s, i })));
  const saved = k.draft && k.draft.set === k.set ? k.draft : null;
  const draft = Object.fromEntries(kids.map(c => { const p = profile(c).scores; const d = saved?.scores?.[c.id];
    return [c.id, Object.fromEntries(AREAS.map(a => [a.id, (d?.[a.id] || p[a.id] || a.strands.map(() => 0)).slice()]))]; }));
  let idx = saved ? Math.min(saved.idx || 0, flat.length - 1) : 0;
  function persist(){ k.draft = { set: k.set, idx, scores: draft, updated: Date.now() }; save(); }
  if (saved) setTimeout(() => toast(`Continuing at strand ${idx + 1} of ${flat.length}`), 300);
  function draw(){
    const { a, s, i } = flat[idx];
    topbar({ back:'#/class/' + k.id, title:`Group assessment`, sub:`${k.name} · ${SET[k.set].name}` });
    render(`
      <div class="qhead"><div class="row between small" style="margin-bottom:6px"><b>${a.short}</b><span class="muted">Strand ${idx+1} of ${flat.length}</span></div><div class="progress"><i style="width:${(idx+1)/flat.length*100}%"></i></div><div class="tiny muted" style="margin-top:5px">✓ Progress is saved automatically. You can leave and continue later.</div></div>
      <div class="card">
        <div class="eyebrow">${a.name}</div><h2 style="font-size:20px">${esc(s)}</h2>
        ${a.id === 'language' ? `<div class="legend" style="margin-bottom:10px"><b>L1</b> = child's native/home language. <b>L2</b> = the language the child is currently learning.</div>` : ''}
        <div class="lvls">
          ${D.rubrics[k.set][a.id][i].map((t, l) => `<div class="l"><b>${l+1} · ${LV[l]}</b> <span class="muted">(${SET[k.set].markers[l]}m)</span> — ${esc(t)}</div>`).join('')}</div>
      </div>
      <button class="btn soft sm block" id="fill" style="margin:-2px 0 12px">Set all empty to…</button>
      <div class="card" style="padding:6px 12px"><table class="ctable">${kids.map(c => { const v = draft[c.id][a.id][i];
        return `<tr><td>${esc(c.name)}<div class="tiny muted">${ageMonths(c.dob)}m${fitText(c, k)}</div></td><td style="width:150px"><select data-c="${c.id}" class="${v?'set'+v:''}"><option value="0">—</option>${LV.map((l, j) => `<option value="${j+1}" ${v===j+1?'selected':''}>${j+1} · ${l}</option>`).join('')}</select></td></tr>`; }).join('')}</table></div>
      <div class="bottombar"><button class="btn ghost" id="prev">${idx ? 'Back' : 'Cancel'}</button><button class="btn primary" id="next">${idx === flat.length - 1 ? 'Save' : 'Next strand'}</button></div>
    `, { q:true });
    $('#view').onchange = e => { const sel = e.target.closest('select[data-c]'); if (!sel) return; draft[sel.dataset.c][a.id][i] = +sel.value; persist(); sel.className = +sel.value ? 'set' + sel.value : ''; };
    $('#fill').onclick = () => sheet(`<h3>Set every empty row in this strand to:</h3><div class="stack">${LV.map((l, j) => `<button class="btn soft block" data-v="${j+1}">${j+1} · ${l}</button>`).join('')}</div>`,
      (el, close) => el.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; kids.forEach(c => { if (!draft[c.id][a.id][i]) draft[c.id][a.id][i] = +b.dataset.v; }); persist(); close(); draw(); });
    $('#prev').onclick = () => { if (!idx) return location.hash = '#/class/' + k.id; idx--; persist(); draw(); };
    $('#next').onclick = () => {
      if (idx < flat.length - 1){ idx++; persist(); return draw(); }
      const date = todayISO(), ts = Date.now();
      kids.forEach(c => {
        const sc = {}; AREAS.forEach(a2 => { if (draft[c.id][a2.id].every(Boolean)) sc[a2.id] = draft[c.id][a2.id]; });
        // each class assessment is kept as its own snapshot (earlier assessments are never overwritten)
        if (Object.keys(sc).length){ c.records = c.records || []; c.records.push({ id: uid(), date, ts, set: k.set, age: ageMonths(c.dob, date), scores: sc, kind:'class' }); }
      });
      delete k.draft; save(); try { sessionStorage.setItem('ddp.done', 'k:' + k.id); } catch(e) {} location.hash = '#/class/' + k.id + '/report';
    };
  }
  draw();
}

/* --- Class report --- */
function viewClassReport(id){
  const k = klass(id); if (!k) return location.hash = '#/classes';
  const cp = classProfile(k);
  const vals = Object.fromEntries(AREAS.map(a => [a.id, cp.scores[a.id] ? avg(cp.scores[a.id]) : null]));
  const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL).sort((x, y) => vals[x.id] - vals[y.id]);
  topbar({ back:'#/class/' + k.id, title:'Group report', sub: k.name, actions:`<button class="iconbtn" id="pdf" aria-label="PDF">${svg('print')}</button>` });
  const rows = cp.kids.map(c => { const p = profile(c); const red = AREAS.filter(a => p.scores[a.id] && avg(p.scores[a.id]) < GOAL).map(a => a.short); const mk = markers(c); return { c, red, below: mk.filter(x => x.type === 'below').length, above: mk.filter(x => x.type === 'above').length, n: assessedCount(p) }; });
  render(`
    <div class="card">
      <div class="row between"><div><div class="eyebrow">Group profile · majority level</div><h2 style="margin:0">${esc(k.name)}</h2></div>${setChip(k.set)}</div>
      ${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}
      <div class="legend-row"><span><i></i>Group (mode per strand)</span><span><i class="d"></i>Goal</span></div>
    </div>
    ${progressHTML(classProgress(k))}
    ${need.length ? `<div class="card pink"><h3>Where the group needs you most</h3>${need.map(a => `<div class="row between small" style="margin:6px 0"><span>${a.name}</span><b>${r1(vals[a.id])}</b></div>`).join('')}</div>` : ''}
    <div class="section-head"><h2>Intervention recommendation</h2></div>
    ${interventionHTML(need, vals, false)}
    <div class="section-head"><h2>Areas</h2></div><div class="card">${AREAS.map(a => areaBar(a, vals[a.id])).join('')}</div>
    <div class="section-head"><h2>Students</h2></div>
    <div class="list">${rows.map(r => `<a class="item" href="#/child/${r.c.id}/report"><div class="avatar ${r.red.length?'p':''}" style="position:relative">${initials(r.c.name)}${fitDot(r.c, k)}</div><div class="grow"><b>${esc(r.c.name)}</b><div class="tiny muted">${ageMonths(r.c.dob)}m${fitText(r.c, k)} · ${r.n < 6 ? `${r.n}/6 areas · ` : ''}${belowGoalText(profile(r.c))}</div></div>${r.below ? `<span class="chip amber">⚠️ ${r.below}</span>` : ''}${r.above ? `<span class="chip set">⭐ ${r.above}</span>` : ''}</a>`).join('')}</div>
    ${fitKey(k, cp.kids)}
    <p class="tiny muted">⚠️ below the group but adequate for age · ⭐ above the group but adequate for age (number of strands).</p>
    <button class="btn primary block" id="pdf2">${svg('print', 18)} Full PDF report</button>
  `, { tab:'#/classes' });
  const go = () => printClass(k); $('#pdf').onclick = go; $('#pdf2').onclick = go;
  doneSheet('k:' + k.id, go);
}

/* --- What is DDP (text by Dr Suellen Balado) --- */
function viewDDP(){
  topbar({ back:'#/', title:'What is DDP', sub:'Development-Driven Planning' });
  const P = t => `<p>${t}</p>`;
  render(`
    <div class="card" style="margin-top:6px">
      <div class="eyebrow">Development-Driven Planning (DDP)</div>
      <h1 style="color:var(--blue);font-size:26px">Academic, Methodological and Practical Positioning</h1>
      ${P('Development-Driven Planning (DDP) is an evidence-informed educational framework developed by Dr. Suellen Balado Pereira, originating from her doctoral research in Educational Innovation at the University of A Coruña, Spain.')}
      ${P('This doctoral research received the <b>Cum Laude</b> distinction, recognised by European universities as groundbreaking research.')}
      ${P('The framework is grounded in established research on child development, developmental psychology, neuroscience, neurodidactics, early childhood education and bilingual language acquisition. Its theoretical and developmental references include internationally recognised scientific literature, developmental theories and professional guidance from authoritative organisations such as the Centers for Disease Control and Prevention (CDC), the American Academy of Pediatrics (AAP) and the World Health Organization (WHO).')}
      <p class="small muted">These sources inform the developmental foundations, indicators and assessment references used within DDP. Their inclusion does not imply institutional endorsement, certification or validation of the framework.</p>
    </div>
    <div class="card sky"><div class="row" style="gap:12px;align-items:flex-start"><span style="font-size:28px;line-height:1">📘</span><div style="flex:1"><div class="eyebrow">For schools, clinics and therapists</div><h3 style="margin:0 0 4px">Presentation dossier</h3>
      <p class="small" style="margin:0 0 12px">How the app works, report examples, the rubrics and the theoretical foundations of DDP, in a PDF you can share.</p>
      <button class="btn primary" id="dossierBtn">${svg('print', 18)} Download the dossier</button></div></div></div>
    <div class="card">
      <h2>Classroom implementation and practitioner experience</h2>
      ${P('Since 2020, DDP has been implemented in Early Years classroom settings across school environments, informing curriculum planning, developmental observation, assessment and everyday instructional decisions.')}
      ${P('Its development has been closely connected to the realities of classroom practice, allowing its principles and tools to be applied, observed and progressively refined through direct educational experience.')}
      ${P('Over this period, the framework, when implemented alongside the Interaction Protocol, has demonstrated considerable practical value in supporting more intentional teaching, developmentally responsive planning, individualised learning opportunities and teachers\' understanding of children\'s developmental needs.')}
      ${P('This sustained classroom application is an important part of DDP\'s development. It connects its doctoral research foundations with the practical knowledge acquired through professional experience and implementation in educational settings.')}
      <p class="small muted">The reported positive impact reflects the creator's professional experience and classroom observations. Further systematic research is needed to establish and quantify its effectiveness across different educational contexts.</p>
    </div>
    <div class="card">
      <h2>Understand my rubrics</h2>
      ${P('The content of my rubrics, their milestones and their timing come from internationally recognised scientific literature, developmental theories and professional guidance from authoritative organisations such as the Centers for Disease Control and Prevention (CDC), the American Academy of Pediatrics (AAP) and the World Health Organization (WHO).')}
      ${P('The goal of DDP is to provide data that supports instructional planning that is age-appropriate and developmentally stimulating, supporting children\'s natural growth and development. It is not meant to push children, but to bring them closer and closer to their full potential.')}
      <h3>Why only four levels?</h3>
      ${P('Because each rubric set covers one school year: from the age at which a child might start it to the age at which a child might finish it, with what the child should be doing at every 6-month step along the way.')}
      <div class="card sky" style="margin:10px 0">
        <div class="eyebrow">Example · PreK</div>
        <p style="margin:6px 0 0">A child would normally start PreK at 4 years old. For different reasons, however, a child may be placed in PreK at around 3 years and 8 months, which is plausible in the school system. Give or take a few months, the teacher might be working with a child of about 3 and a half. To capture that, make growth visible and identify the pedagogical needs that child may have, the PreK rubric starts at 3 and a half (42 months) and moves in 6-month steps up to 5 years old (60 months), when a child is expected to finish PreK and move up to Kindergarten.</p>
      </div>
      ${P('So the idea is to connect where the child is, where they should be, and how we can help them get there.')}
    </div>
    <div class="card">
      <h2>The relationship between DDP and the Interaction Protocol</h2>
      ${P('DDP and the Interaction Protocol constitute two interconnected and complementary dimensions of the same pedagogical approach. They are designed to work hand in hand.')}
      ${P('DDP provides the developmental framework that informs teachers about what to observe, assess, prioritise and plan. The Interaction Protocol provides the practical methodology that guides how teachers interact with children, mediate learning, scaffold emerging competencies and create meaningful opportunities for development.')}
      ${P('Their relationship can be understood through two complementary questions:')}
      <div class="grid2" style="margin:4px 0 12px">
        <div class="card sky" style="margin:0;padding:12px"><b>DDP</b><div class="small">What does this child need to develop, and how should this inform my planning?</div></div>
        <div class="card pink" style="margin:0;padding:12px"><b>Interaction Protocol</b><div class="small">How should I interact, communicate and scaffold to support that development?</div></div>
      </div>
      ${P('While DDP informs pedagogical decisions through developmental evidence, the Interaction Protocol translates those decisions into intentional interactions and learning experiences.')}
      ${P('Together, they connect developmental understanding, curriculum planning and pedagogical action within a continuous cycle of observation, planning, interaction and assessment.')}
    </div>
    <div class="card">
      <h2>The distinctive contribution of DDP</h2>
      ${P('The central contribution of DDP lies in translating established developmental knowledge into a structured and practical pedagogical tool.')}
      ${P('It bridges the gap between what research and developmental science tell us about how children grow and learn and how educators can apply this knowledge in their everyday instructional decisions.')}
      ${P('Through developmental indicators, structured assessment rubrics, classroom profiles, continuous progress monitoring and developmentally responsive planning recommendations, DDP supports educators in identifying children\'s competencies, understanding developmental readiness and designing intentional learning experiences.')}
      ${P('Its operational model follows a continuous Development–Planning–Interaction–Assessment cycle, complemented by the Interaction Protocol, which guides purposeful teacher-child interactions, learning environments, emotional engagement and language development.')}
      ${P('DDP does not seek to replace established developmental theories, clinical assessment instruments or existing educational curricula. Instead, it provides an educational framework for integrating developmental evidence into curriculum implementation and daily teaching practice.')}
      ${P('Its central contribution is to make child development research accessible, actionable and meaningful for educators, supporting more informed pedagogical decisions and developmentally responsive instruction.')}
    </div>
    <div class="card navy"><p style="margin:0;font-family:'Playfair Display',serif;font-size:18px;line-height:1.4"><b>DDP provides the developmental direction. The Interaction Protocol brings that direction to life through intentional pedagogical interaction. Together, they bridge developmental science and everyday teaching practice.</b></p></div>
    ${CONFIG.courseUrl ? `<div class="card pink"><div class="eyebrow">Online course · Eduspark</div><h3>Learn DDP with Dr Suellen Balado</h3>
      <p class="small">Take my online course and learn how to better support your children.</p>
      <a class="btn primary block" target="_blank" rel="noopener" href="${CONFIG.courseUrl}">Take the course</a></div>` : ''}
    <div class="stack"><a class="btn ghost block" href="${S.role && S.children.length ? '#/children' : '#/start'}">Start screening</a><a class="btn ghost block" href="#/about">Meet Dr Suellen Balado</a></div>
    ${footerHTML()}
  `, { tab:'#/' });
  $('#dossierBtn').onclick = dossierSheet;
}
const DOSSIER = { en: ['English (UK)', 'DDP-Dossier-EN.pdf'], pt: ['Português (Brasil)', 'DDP-Dossie-PT.pdf'], es: ['Español (España)', 'DDP-Dosier-ES.pdf'], fr: ['Français (France)', 'DDP-Dossier-FR.pdf'] };
function dossierSheet(){
  let lang = DOSSIER[I18N.lang] ? I18N.lang : 'en';
  sheet(`<h2>Download the dossier</h2>
    <p class="small muted">Choose the language of the presentation dossier (PDF, 19 pages).</p>
    <div class="stack" id="dlang" style="gap:8px;margin-bottom:16px" data-noi18n>${Object.entries(DOSSIER).map(([l, [n]]) => `<button type="button" class="btn ${l === lang ? 'soft' : 'ghost'} block" data-l="${l}" style="justify-content:flex-start;gap:10px"><span class="flag" style="width:24px;height:24px;display:inline-flex">${FLAGS[l]}</span>${n}${l === lang ? ' ✓' : ''}</button>`).join('')}</div>
    <a class="btn primary block" id="dgo" download>${svg('print', 18)} Download PDF</a>`, (el, close) => {
    const go = el.querySelector('#dgo');
    const set = l => { lang = l; go.href = 'dossier/' + DOSSIER[l][1]; go.setAttribute('download', DOSSIER[l][1]);
      el.querySelectorAll('#dlang [data-l]').forEach(b => { const on = b.dataset.l === l; b.className = 'btn ' + (on ? 'soft' : 'ghost') + ' block'; b.lastChild.nodeValue = DOSSIER[b.dataset.l][0] + (on ? ' ✓' : ''); }); };
    set(lang);
    el.querySelector('#dlang').onclick = e => { const b = e.target.closest('[data-l]'); if (b) set(b.dataset.l); };
    go.addEventListener('click', () => setTimeout(close, 300));
  });
}
/* --- About --- */
function viewAbout(){
  topbar({ title:'About', sub:'Dr Suellen Balado' });
  const contacts = [CONFIG.whatsapp && `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}">WhatsApp</a>`,
    CONFIG.email && `<a class="btn ghost block" href="mailto:${CONFIG.email}">${esc(CONFIG.email)}</a>`,
    CONFIG.instagram && `<a class="btn soft block" target="_blank" rel="noopener" href="https://www.instagram.com/${CONFIG.instagram}/" style="font-size:14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex:0 0 18px"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>@${esc(CONFIG.instagram)}</a>`].filter(Boolean);
  render(`
    <div class="portrait" style="margin-top:6px"><img src="img/suellen-library.jpg" alt="Dr Suellen Balado"></div>
    <div class="card" style="margin-top:-30px;position:relative">
      <div class="eyebrow">Neuropsychopedagogy · Bilingual child development</div>
      <h1 style="color:var(--blue);margin-bottom:2px">Dr Suellen Balado</h1>
      ${CONFIG.linkedin ? `<a href="${CONFIG.linkedin}" target="_blank" rel="noopener" class="tiny" style="display:inline-flex;align-items:center;gap:5px;color:var(--mute);text-decoration:none;margin-bottom:8px"><svg width="14" height="14" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>LinkedIn</a>` : ''}
      <p>Dr. Suellen Balado Pereira is an educational researcher, consultant, and teacher educator with a PhD in Educational Innovation from the University of A Coruña, Spain, and a Master's degree in Second Language Learning Didactics. Specialising in bilingual child development, neurodidactics, and early childhood education, she is the creator of <b>Development-Driven Planning (DDP)</b>, an innovative framework that connects child development, neuroscience, and pedagogical practice.</p>
      <p>Through DDP and its complementary Interaction Protocol, she supports educators in designing developmentally responsive learning experiences, identifying children's individual learning needs, and transforming developmental insights into purposeful teaching and meaningful interactions. Her work focuses on advancing the quality of bilingual education through research-informed practices, professional development, and educational innovation.</p>
    </div>
    <figure class="photo"><img src="img/suellen-classroom-2.jpg" alt="Dr Suellen Balado in an early-years classroom" loading="lazy"><figcaption>In an early-years classroom, next to the learning centers.</figcaption></figure>
    ${articlesHTML()}
    <figure class="photo"><img src="img/suellen-classroom.jpg" alt="Dr Suellen Balado in the classroom" loading="lazy"><figcaption>Literacy analysis and comparison with an early-years group.</figcaption></figure>
    <figure class="photo"><img src="img/teacher-training.jpg" alt="Teacher training group" loading="lazy"><figcaption>Professional development with early-childhood educators.</figcaption></figure>

    <div class="section-head"><h2>Services</h2></div>
    <div class="stack">
      ${[['Bilingual development follow-up','Observing and documenting each child\'s skills and needs over time.'],
         ['Early intervention','Timely, individual support, planned from the DDP profile.'],
         ['Bilingual neuropsychopedagogy','Assessment and intervention on learning processes.'],
         ['Bilingual literacy','Building written language in two languages, meaning first.'],
         ['Family guidance','Feedback sessions and strategies for everyday life.'],
         ['School consulting','Development, learning and bilingual practice for teams.']]
        .map(([t, d]) => `<div class="area-tile"><div class="area-ico">${svg('heart')}</div><div><b>${t}</b><div class="small muted">${d}</div></div></div>`).join('')}
    </div>

    ${plansHTML()}

    <div class="section-head"><h2>Contact</h2></div>
    <div class="card">${contacts.length ? `<div class="stack">${contacts.join('')}</div>` : `<p class="muted" style="margin:0">Contact details coming soon.</p>`}</div>
    ${footerHTML()}
  `, { tab:'#/about' });
}

/* --- Settings --- */
function viewSettings(){
  topbar({ title:'Settings' });
  const nRec = S.children.reduce((s, c) => s + (c.records||[]).length, 0);
  render(`
    ${accountCard()}
    <div class="card">
      <h3>Profile</h3>
      <label class="f"><span>Your name (appears on reports)</span><input class="input" id="uname" value="${esc(S.name)}"></label>
      <label class="f"><span>I use the app as</span><div class="seg" id="roles">${[['teacher','Teacher'],['school','School / clinic'],['therapist','Therapist'],['family','Family']].map(([id, l]) => `<button data-r="${id}" class="${(S.school ? 'school' : S.role)===id?'on':''}">${l}</button>`).join('')}</div></label>
      ${S.school ? `<label class="f"><span>We are a</span><div class="seg" id="orgS">${[['school','School'],['clinic','Clinic']].map(([id, l]) => `<button data-o="${id}" class="${S.org===id?'on':''}">${l}</button>`).join('')}</div></label>` : ''}
      <label class="f"><span>Country</span>${countrySelect('ucountry', S.country)}</label>
      <button class="btn primary block" id="saveP">Save</button>
    </div>
    ${S.role === 'therapist' ? `<div class="card"><h3>🌍 DDP around the world</h3><p class="small muted">Show your name, photo, address and WhatsApp on the public map page so families can find the nearest therapist who uses DDP.</p>
      <div class="stack"><button class="btn primary block" id="dirMe">My public profile</button><a class="btn ghost block" href="#/world">See the page</a></div></div>` : ''}
    ${S.role === 'teacher' || S.role === 'therapist' ? brandCard() : ''}
    <div class="card row between"><div><b>Your plan</b><div class="tiny muted">${planNow() || 'Free (testing phase)'}</div></div>${planNow() ? '' : '<button class="btn sm ghost" data-coupon>Have a coupon?</button>'}</div>
    ${S.role ? followUpCard() : ''}
    ${S.admin ? `<a class="card row between" href="#/admin" style="text-decoration:none;color:inherit"><div><b>Admin area</b><div class="tiny muted">Families who shared data with you · ${Object.keys(S.admin.shared||{}).length} children</div></div><span class="chev">${svg('chevron',18)}</span></a>` : ''}
    <div class="card">
      <h3>Your data</h3>
      <p class="small muted">${S.children.length} children · ${S.classes.length} groups · ${nRec} assessments. Everything is stored only on this device and browser.</p>
      <div class="stack"><button class="btn soft block" id="exp">Back up (download file)</button>
      ${S.children.length ? '<button class="btn ghost block" id="csvAll">Export data (CSV)</button>' : ''}
      <label class="btn ghost block" style="cursor:pointer">Restore from backup<input type="file" id="imp" accept="application/json" hidden></label>
      <button class="btn ghost block" id="demo">Load sample data</button>
      <button class="btn ghost block" id="wipe" style="border-color:var(--red);color:var(--red)">Erase all data on this device</button>
      ${AUTH && !AUTH.isAdmin ? '<button class="btn block" id="delAcc" style="margin-top:10px;background:var(--red);color:#fff">Delete my account and all data</button>' : ''}</div>
    </div>
    <div class="card flat small muted">
      <b>${FULL_NAME}</b><br>Rubric sets (Emerging · Developing · Proficient · Advanced): ${D.sets.map(s => s.name + ' ' + s.markers.join('/') + 'm').join(' · ')}.<br>Levels: Emerging (1) · Developing (2) · Proficient (3) · Advanced (4). Goal: Proficient.<br><br>
      This is a developmental screening, not a clinical diagnosis. It supports, and does not replace, professional judgement.
    </div>
    <button class="btn soft block" style="margin-bottom:14px" data-feedback>💬 Send feedback about the app</button>
    ${AUTH ? `<div id="myfb"></div>` : ''}
    <div style="text-align:center;margin:6px 0 10px"><a href="#/admin" style="font-size:12px;color:var(--mute);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:6px 14px">🔒 Admin area</a></div>
  `, { tab:'#/settings' });
  bindFollowUp(); bindAccount(); loadMyFeedback(); bindBrand();
  let role = S.school ? 'school' : S.role;
  $('#roles').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; role = b.dataset.r; document.querySelectorAll('#roles button').forEach(x => x.classList.toggle('on', x === b)); };
  $('#orgS')?.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; S.org = b.dataset.o; save(); route(); });
  $('#saveP').onclick = () => { S.name = $('#uname').value.trim(); S.school = role === 'school'; S.role = S.school ? 'teacher' : role; S.country = $('#ucountry').value || S.country; save(); sendPresence(); toast('Saved'); route(); };
  $('#dirMe') && ($('#dirMe').onclick = dirSheet);
  $('#csvAll') && ($('#csvAll').onclick = () => csvExport(S.children.slice().sort((a, b) => a.name.localeCompare(b.name)), 'all-children'));
  $('#exp').onclick = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type:'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `ddp-backup-${todayISO()}.json`; a.click(); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const x = JSON.parse(t); if (!x.children) throw 0; S = x; save(); toast('Backup restored'); route(); } catch(_) { toast('This file is not a DDP backup'); } }); };
  $('#delAcc')?.addEventListener('click', deleteAccountSheet);
  $('#wipe').onclick = () => confirmSheet('Erase everything?', AUTH ? 'You will be signed out and this device will be cleared. Your data stays safe in your account.' : 'All children, groups and assessments on this device will be deleted. Make a backup first if you need it.', 'Erase', async () => { if (AUTH){ await cloudSignOut(true); return; } S = { role: null, name:'', children:[], classes:[], created: todayISO() }; save(); location.hash = '#/'; });
  $('#demo').onclick = () => { loadDemo(); toast('Sample data added'); };
}
function loadDemo(){
  const rnd = (base) => Math.max(1, Math.min(4, base + (Math.random() < .3 ? -1 : Math.random() > .8 ? 1 : 0)));
  const mkDob = m => { const d = new Date(); d.setMonth(d.getMonth() - m); return d.toISOString().slice(0, 10); };
  if (!S.role) S.role = 'teacher';
  const k = { id: uid(), name:'Sample group · PreK A', set:'prek', created: todayISO() }; S.classes.push(k);
  [['Sample Child A', 52], ['Sample Child B', 49], ['Sample Child C', 57], ['Sample Child D', 50], ['Sample Child E', 54]].forEach(([n, m], j) => {
    const sc = Object.fromEntries(AREAS.map((a, ai) => [a.id, a.strands.map(() => rnd(ai === 3 || ai === 5 ? 2 : 3))]));
    S.children.push({ id: uid(), name: n, dob: mkDob(m), set:'prek', classId: k.id, records:[{ id: uid(), date: todayISO(), ts: Date.now(), set:'prek', age:m, scores: sc, kind:'class' }], sessions:[], created: todayISO(), demo:true });
  });
  save(); location.hash = '#/class/' + k.id;
}


/* ================= PEDAGOGICAL FOLLOW-UP (families → Dr Suellen Balado) =================
   No server: the family sends a private link (data inside the link's #fragment, never sent to any server).
   Dr Suellen Balado opens it on her device and the data is kept in her Admin area. */
const SERVICES = {
  family:   { key:'followup',  name:'Pedagogical follow-up with Dr Suellen Balado', price:'', who:'family',
              desc:'Dr Suellen Balado follows your child\'s development with you: she reviews the screenings you record here and guides you with activities and next steps for home.',
              hire:'Hello Dr Suellen Balado! I would like to hire the pedagogical follow-up service for my child.' },
  teacher:  { key:'mentoring', name:'Pedagogical mentoring with Dr Suellen Balado', price:'', who:'teacher',
              desc:'Dr Suellen Balado mentors your planning: she reviews your group and student screenings and helps you turn them into lessons, groupings and interventions.',
              hire:'Hello Dr Suellen Balado! I am a teacher and I would like to hire the pedagogical mentoring service.' },
  therapist:{ key:'mentoring', name:'Pedagogical mentoring with Dr Suellen Balado', price:'', who:'therapist',
              desc:'Dr Suellen Balado mentors your clinical-pedagogical work: she reviews the screenings of the children you follow and supports your session planning and family guidance.',
              hire:'Hello Dr Suellen Balado! I am a therapist and I would like to hire the pedagogical mentoring service.' }
};
const svc = () => SERVICES[S.role] || SERVICES.family;
function followUpCard(){
  const sv = svc(), sent = [...S.children, ...S.classes].map(c => c.sharedAt).filter(Boolean), sharedN = sent.length;
  const hasData = S.children.length || S.classes.length;
  return `<div class="card pink" style="margin-bottom:14px">
    <h3>${sv.name}</h3>
    <p class="small" style="margin-bottom:10px">${sv.desc}${sv.price ? ' <b>' + esc(sv.price) + '</b>.' : ''}</p>
    <div class="stack">
      <button class="btn primary block" id="hireFU">Hire ${sv.key === 'mentoring' ? 'mentoring' : 'the follow-up service'}</button>
      <button class="btn ghost block" id="shareFU" ${hasData ? '' : 'disabled'}>${sharedN ? 'Send updated data to Dr Suellen Balado' : 'Share my data with Dr Suellen Balado'}</button>
    </div>
    ${sharedN ? `<div class="tiny muted" style="margin-top:8px">Last sent: ${fmtDate(sent.sort().pop())}</div>` : ''}
  </div>`;
}
function bindFollowUp(){
  $('#hireFU')?.addEventListener('click', () => {
    if (svc().key === 'mentoring') return mentorSheet();
    const msg = svc().hire;
    if (CONFIG.whatsapp) return window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    if (CONFIG.email) return location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(svc().name)}&body=${encodeURIComponent(msg)}`;
    toast('Contact details coming soon');
  });
  $('#shareFU')?.addEventListener('click', shareSheet);
}
async function packData(obj){
  const json = JSON.stringify(obj);
  try {
    const cs = new CompressionStream('deflate-raw');
    const buf = await new Response(new Blob([json]).stream().pipeThrough(cs)).arrayBuffer();
    return 'z.' + b64url(new Uint8Array(buf));
  } catch(e) { return 'p.' + b64url(new TextEncoder().encode(json)); }
}
async function unpackData(str){
  const [kind, data] = [str.slice(0, 1), str.slice(2)];
  const bytes = unb64url(data);
  if (kind === 'z'){ const ds = new DecompressionStream('deflate-raw'); return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(ds)).text()); }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function b64url(u8){ let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64url(s){ s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function shareSheet(){
  const fam = S.family || {}, prof = S.role !== 'family';
  const loose = S.children.filter(c => !c.classId || !klass(c.classId));
  const row = (cls, id, title, sub) => `<label class="row" style="padding:8px 0;border-bottom:1px solid var(--line)"><input type="checkbox" class="${cls}" value="${id}" checked style="width:20px;height:20px"> <span><b>${esc(title)}</b> <span class="tiny muted">${sub}</span></span></label>`;
  sheet(`<h2>Share with Dr Suellen Balado</h2>
    <p class="small muted">Only what you tick is shared. You can send an update whenever you record new assessments.</p>
    <label class="f"><span>Your name</span><input class="input" id="pn" value="${esc(fam.parent || S.name || '')}" autocomplete="name"></label>
    ${prof ? `<label class="f"><span>School / clinic (optional)</span><input class="input" id="po" value="${esc(fam.org || '')}"></label>` : ''}
    <label class="f"><span>Your WhatsApp or e-mail (so Dr Suellen Balado can reply)</span><input class="input" id="pc" value="${esc(fam.contact || '')}"></label>
    ${S.role === 'teacher' && S.classes.length ? `<div class="f"><span class="small" style="font-weight:600;color:var(--mute)">Groups (all students of the group)</span>${S.classes.map(k => row('sk', k.id, k.name, `${SET[k.set].name} · ${S.children.filter(c => c.classId === k.id).length} students`)).join('')}</div>` : ''}
    ${(S.role === 'teacher' ? loose : S.children).length ? `<div class="f"><span class="small" style="font-weight:600;color:var(--mute)">${S.role === 'teacher' ? 'Children without a group' : 'Children'}</span>${(S.role === 'teacher' ? loose : S.children).map(c => row('sc', c.id, c.name, `${ageMonths(c.dob)} months · ${assessedCount(profile(c))}/6 areas`)).join('')}</div>` : ''}
    <label class="row small" style="align-items:flex-start;gap:10px;margin:14px 0"><input type="checkbox" id="consent" style="width:22px;height:22px;flex:0 0 22px"> <span>${prof
      ? 'I confirm that I am authorised by the families and/or my school or clinic to share these children\'s names, dates of birth and screening results with Dr Suellen Balado for pedagogical mentoring, and that the data can be deleted on request.'
      : 'I am the parent or legal guardian and I authorise sharing these children\'s names, dates of birth and screening results with Dr Suellen Balado for pedagogical follow-up. I can ask for this data to be deleted at any time.'}</span></label>
    <button class="btn primary block" id="send" disabled>${AUTH ? 'Send to Dr Suellen Balado' : 'Create and send the link'}</button>
    ${AUTH ? '' : '<p class="tiny muted" style="margin-top:8px">Tip: with an account, your data goes straight to Dr Suellen Balado, no link needed.</p>'}`, (el, close) => {
    const upd = () => el.querySelector('#send').disabled = !(el.querySelector('#consent').checked && el.querySelector('#pn').value.trim() && el.querySelectorAll('.sc:checked,.sk:checked').length);
    el.addEventListener('input', upd); el.addEventListener('change', upd);
    el.querySelector('#send').onclick = async () => {
      const parent = el.querySelector('#pn').value.trim(), contact = el.querySelector('#pc').value.trim(), org = el.querySelector('#po')?.value.trim() || '';
      const classIds = [...el.querySelectorAll('.sk:checked')].map(x => x.value);
      const ids = new Set([...el.querySelectorAll('.sc:checked')].map(x => x.value));
      S.children.forEach(c => { if (classIds.includes(c.classId)) ids.add(c.id); });
      S.family = { parent, contact, org, role: S.role, id: (S.family && S.family.id) || uid() };
      const kids = S.children.filter(c => ids.has(c.id)).map(c => ({ id: c.id, name: c.name, dob: c.dob, set: c.set, classId: classIds.includes(c.classId) ? c.classId : '', records: c.records || [], sessions: c.sessions || [] }));
      const classes = S.classes.filter(k => classIds.includes(k.id)).map(k => ({ id: k.id, name: k.name, set: k.set }));
      const markSent = () => { const now = todayISO(); S.children.forEach(c => { if (ids.has(c.id)) c.sharedAt = now; }); S.classes.forEach(k => { if (classIds.includes(k.id)) k.sharedAt = now; }); save(); };
      const payload = { t:'ddp-share', v:3, service: svc().key, at: new Date().toISOString(), sender: S.family, family: S.family, consent: true, children: kids, classes };
      if (AUTH){
        try { await sbFetch('/rest/v1/shares', { method:'POST', headers:{ Prefer:'return=minimal' }, body:{ service: payload.service, sender: payload.sender, payload } });
          markSent(); close();
          sheet(`<h2>Sent ✓</h2><p class="small">Your data was sent to Dr Suellen Balado. She'll contact you${contact ? ' at ' + esc(contact) : ''}.</p>${CONFIG.whatsapp ? `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hello Dr Suellen Balado! I have just shared my DDP Screening data with you in the app.')}">Let her know on WhatsApp</a>` : ''}`);
          return route();
        } catch(e) { toast('Could not send directly (' + e.message + '). Creating a link instead.'); }
      }
      const link = location.origin + location.pathname + '#/import/' + await packData(payload);
      markSent();
      close();
      const what = [classes.length ? classes.map(k => k.name).join(', ') : '', kids.filter(k => !k.classId).map(k => k.name.split(' ')[0]).join(', ')].filter(Boolean).join(' · ');
      const text = `Dr Suellen Balado, here is the DDP Screening data (${what}) from ${parent}${org ? ', ' + org : ''}. Open the link to receive it:`;
      linkSheet(link, text);
      route();
    };
  });
}

function linkSheet(link, text){
  sheet(`<h2>Link ready</h2><p class="small muted">Send it only to Dr Suellen Balado. Anyone with this link can see the data inside it.</p>
    <div class="stack">
      ${CONFIG.whatsapp ? `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text + ' ' + link)}">Send by WhatsApp</a>` : ''}
      ${navigator.share ? `<button class="btn ${CONFIG.whatsapp ? 'ghost' : 'primary'} block" id="nshare">Share…</button>` : ''}
      ${CONFIG.email ? `<a class="btn ghost block" href="mailto:${CONFIG.email}?subject=${encodeURIComponent('DDP Screening data')}&body=${encodeURIComponent(text + '\n\n' + link)}">Send by e-mail</a>` : ''}
      <button class="btn soft block" id="copy">Copy link</button>
    </div>`, (el2) => {
    el2.querySelector('#nshare')?.addEventListener('click', () => navigator.share({ title:'DDP Screening data', text, url: link }).catch(() => {}));
    el2.querySelector('#copy').onclick = () => navigator.clipboard.writeText(link).then(() => toast('Link copied'), () => { prompt(I18N.t('Copy this link:'), link); });
  });
}
/* Class page: share the whole-class data, with LGPD consent and an optional mentoring request */
function shareClassSheet(k){
  const fam = S.family || {}, kids = S.children.filter(c => c.classId === k.id);
  sheet(`<h2>Share data with Dr Suellen Balado</h2>
    <p class="small muted">The data of <b>${esc(k.name)}</b> is shared: the group profile and its ${kids.length} student${kids.length === 1 ? "" : "s"} (names, dates of birth and screening results).</p>
    <label class="f"><span>Your name</span><input class="input" id="pn" value="${esc(fam.parent || S.name || '')}" autocomplete="name"></label>
    <label class="f"><span>School (optional)</span><input class="input" id="po" value="${esc(fam.org || '')}"></label>
    <label class="f"><span>Your WhatsApp or e-mail (so Dr Suellen Balado can reply)</span><input class="input" id="pc" value="${esc(fam.contact || '')}"></label>
    <details class="card flat small" style="padding:12px 14px;margin:4px 0 10px"><summary style="cursor:pointer;font-weight:600">Data handling terms (LGPD)</summary>
      <ul style="margin:8px 0 0;padding-left:18px">
        <li>The data is processed by Dr Suellen Balado in accordance with the Brazilian General Data Protection Law (LGPD, Law No. 13,709/2018), on the basis of your consent.</li>
        <li>Purpose: pedagogical mentoring and support for your group only.</li>
        <li>Shared data: the group profile and each student's name, date of birth and screening results. Only what is needed for the mentoring is shared.</li>
        <li>The data is stored securely and is not sold or shared with third parties.</li>
        <li>You can ask for access, correction or deletion of the data, or withdraw your consent, at any time by contacting Dr Suellen Balado.</li>
        <li>You confirm that you are authorised by the families and/or your school to share this data.</li>
      </ul></details>
    <label class="row small" style="align-items:flex-start;gap:10px;margin:6px 0 14px"><input type="checkbox" id="consent" style="width:22px;height:22px;flex:0 0 22px"> <span>I have read and agree to the data handling terms, in accordance with the LGPD (Law No. 13,709/2018).</span></label>
    <div class="f"><span class="small" style="font-weight:600;color:var(--mute)">Would you like to schedule a pedagogical mentoring session with Dr Suellen Balado?</span>
      <div class="seg" id="mt" style="margin-top:6px"><button type="button" data-m="yes">Yes</button><button type="button" data-m="no">No</button></div></div>
    <button class="btn primary block" id="send" disabled>Share data</button>`, (el, close) => {
    let want = null;
    const upd = () => { el.querySelector('#send').disabled = !(el.querySelector('#consent').checked && el.querySelector('#pn').value.trim() && want);
      el.querySelector('#send').textContent = want === 'yes' ? 'Share data and request mentoring' : 'Share data'; };
    el.querySelector('#mt').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; want = b.dataset.m; el.querySelectorAll('#mt button').forEach(x => x.classList.toggle('on', x === b)); upd(); };
    el.addEventListener('input', upd); el.addEventListener('change', upd);
    el.querySelector('#send').onclick = async () => {
      const parent = el.querySelector('#pn').value.trim(), contact = el.querySelector('#pc').value.trim(), org = el.querySelector('#po').value.trim();
      const mentor = want === 'yes' && CONFIG.whatsapp;
      const win = mentor ? window.open('', '_blank') : null;  // opened now, so the browser does not block it
      S.family = { parent, contact, org, role: S.role, id: (S.family && S.family.id) || uid() };
      const payload = { t:'ddp-share', v:3, service: svc().key, at: new Date().toISOString(), sender: S.family, family: S.family, consent: true, consentTerms: 'LGPD (Law 13,709/2018)', mentoring: want === 'yes', children: kids.map(c => ({ id: c.id, name: c.name, dob: c.dob, set: c.set, classId: k.id, records: c.records || [], sessions: c.sessions || [] })), classes: [{ id: k.id, name: k.name, set: k.set }] };
      const markSent = () => { const now = todayISO(); k.sharedAt = now; kids.forEach(c => c.sharedAt = now); save(); };
      const ask = `Hello Dr Suellen Balado! I am ${parent}${org ? ', ' + org : ''}, a teacher. I have just shared the data of my group ${k.name} with you and I would like to schedule a pedagogical mentoring session.`;
      const openWa = msg => { const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`; if (win && !win.closed) { win.location.href = url; return true; } return false; };
      if (AUTH){
        try { await sbFetch('/rest/v1/shares', { method:'POST', headers:{ Prefer:'return=minimal' }, body:{ service: payload.service, sender: payload.sender, payload } });
          markSent(); close();
          const opened = mentor && openWa(ask);
          sheet(`<h2>Sent ✓</h2><p class="small">The data of ${esc(k.name)} was sent to Dr Suellen Balado.${want === 'yes' ? (opened ? ' Your mentoring request opened in WhatsApp: just tap send.' : ' Tap below to send your mentoring request.') : ''}</p>
            ${mentor && !opened ? `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(ask)}">Request mentoring on WhatsApp</a>` : ''}`);
          return route();
        } catch(e) { toast('Could not send directly (' + e.message + '). Creating a link instead.'); }
      }
      const link = location.origin + location.pathname + '#/import/' + await packData(payload);
      markSent(); close();
      if (mentor){
        const msg = ask + ' Here is the group data: ' + link;
        const opened = openWa(msg);
        sheet(`<h2>${opened ? 'Almost done' : 'Link ready'}</h2><p class="small">${opened ? 'WhatsApp opened with your mentoring request and the group data link: just tap send.' : 'Tap below to send your mentoring request with the group data link.'}</p>
          ${opened ? '' : `<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>`}`);
      } else {
        if (win) win.close();
        linkSheet(link, `Dr Suellen Balado, here is the DDP Screening data of the group ${k.name} from ${parent}${org ? ', ' + org : ''}. Open the link to receive it:`);
      }
      route();
    };
  });
}
/* CSV export for spreadsheets and school analytics platforms (one row per student or per assessment) */
function csvExport(kids, label){
  sheet(`<h2>Export data (CSV)</h2>
    <p class="small muted">${kids.length} students. The file opens in Excel or Google Sheets and can be uploaded to school data and analytics platforms. Scores: 1 Emerging · 2 Developing · 3 Proficient · 4 Advanced (empty = not assessed).</p>
    <div class="stack"><button class="btn primary block" data-csv="latest">Latest profile (one row per student)</button>
    <button class="btn ghost block" data-csv="all">All assessments (one row per assessment)</button></div>`, (el, close) => {
    el.querySelectorAll('[data-csv]').forEach(b => b.onclick = () => { downloadCsv(kids, b.dataset.csv, label); close(); toast('CSV downloaded'); });
  });
}
function downloadCsv(kids, mode, label){
  const q = v => { v = v == null ? '' : String(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const strandCols = AREAS.flatMap(a => a.strands.map(st => `${a.short}: ${st}`));
  const head = ['student_id', 'student_name', 'date_of_birth', 'group', 'rubric_set', 'assessment_type', 'assessment_date', 'age_months', 'expected_level_for_age', ...AREAS.map(a => `${a.short} (average)`), 'overall_average', ...strandCols];
  const row = (c, set, type, date, scores) => {
    const k = c.classId ? klass(c.classId) : null, m = date ? ageMonths(c.dob, date) : '';
    const avgs = AREAS.map(a => scores[a.id] && scores[a.id].some(Boolean) ? +avg(scores[a.id]).toFixed(2) : '');
    const got = avgs.filter(x => x !== '');
    return [c.id, c.name, c.dob, k ? k.name : '', SET[set] ? SET[set].name : set, type, date || '', m, SET[set] && m !== '' ? expectedScore(set, m) : '', ...avgs,
      got.length ? +(got.reduce((x, y) => x + y, 0) / got.length).toFixed(2) : '',
      ...AREAS.flatMap(a => a.strands.map((_, i) => (scores[a.id] && scores[a.id][i]) || ''))];
  };
  const rows = [];
  kids.forEach(c => {
    const set = c.classId && klass(c.classId) ? klass(c.classId).set : c.set;
    if (mode === 'latest'){
      const p = profile(c), dates = Object.values(p.when).sort();
      rows.push(row(c, set, Object.keys(p.scores).length ? 'latest profile' : 'not assessed', dates[dates.length - 1] || '', p.scores));
    } else {
      (c.records || []).slice().sort((a, b) => a.date.localeCompare(b.date) || a.ts - b.ts).forEach(r => rows.push(row(c, r.set || set, r.kind === 'group' ? 'group assessment' : 'individual screening', r.date, r.scores)));
    }
  });
  const csv = '\ufeff' + [head, ...rows].map(r => r.map(q).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `ddp-${(label || 'data').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${mode}-${todayISO()}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
}
function storeShare(x, rec){
  S.admin.shared = S.admin.shared || {}; S.admin.classes = S.admin.classes || {};
  (x.classes || []).forEach(k => { Object.values(S.admin.shared).forEach(y => { if (y.child.classId === k.id) delete S.admin.shared[y.child.id]; }); S.admin.classes[k.id] = { ...rec, cls: k }; });
  (x.children || []).forEach(c => S.admin.shared[c.id] = { ...rec, child: c });
}

/* ---------- Admin "View as" (preview a profile with sample data) ---------- */
function startPreview(role){
  try { sessionStorage.setItem('ddp.preview', role); sessionStorage.removeItem('ddp.preview.state'); } catch(e) { return toast('Could not save on this device'); }
  location.hash = '#/'; location.reload();
}
function exitPreview(){
  try { sessionStorage.removeItem('ddp.preview'); sessionStorage.removeItem('ddp.preview.state'); } catch(e) {}
  location.hash = '#/admin'; location.reload();
}
function previewState(role){
  const mkDob = m => { const d = new Date(); d.setMonth(d.getMonth() - m); d.setDate(Math.min(d.getDate(), 28)); return d.toISOString().slice(0, 10); };
  const lv = (ai, base) => AREAS[ai].strands.map((_, i) => Math.max(1, Math.min(4, base + ((i + ai) % 3 === 0 ? -1 : (i + ai) % 5 === 0 ? 1 : 0))));
  const rec = (set, m, base, kind) => ({ id: uid(), date: todayISO(), ts: Date.now(), set, age: m, kind, scores: Object.fromEntries(AREAS.map((a, ai) => [a.id, lv(ai, ai === 3 || ai === 5 ? base - 1 : base)])) });
  const st = { role: role === 'school' ? 'teacher' : role, school: role === 'school', name: 'Sample ' + (PREVIEW_ROLES.find(r => r[0] === role) || [, ''])[1], country: 'BR', countryAsked: true, children: [], classes: [], created: todayISO() };
  if (role === 'family'){
    st.children.push({ id: uid(), name: 'Sample Baby', dob: mkDob(10), set: 'prenursery', classId: '', records: [], sessions: [] });
    st.children.push({ id: uid(), name: 'Sample Child', dob: mkDob(50), set: 'prek', classId: '', records: [rec('prek', 50, 3)], sessions: [] });
  } else if (role === 'therapist'){
    [['Sample Child A', 40, 'nursery', 2], ['Sample Child B', 62, 'kinder', 3]].forEach(([n, m, set, b]) => st.children.push({ id: uid(), name: n, dob: mkDob(m), set, classId: '', records: [rec(set, m, b)], sessions: [] }));
  } else {
    (role === 'school' ? [['Sample group · Nursery', 'nursery', 40], ['Sample group · PreK A', 'prek', 52]] : [['Sample group · PreK A', 'prek', 52]]).forEach(([n, set, m]) => {
      const k = { id: uid(), name: n, set, created: todayISO() }; st.classes.push(k);
      ['A', 'B', 'C', 'D', 'E'].forEach((x, j) => st.children.push({ id: uid(), name: 'Sample Child ' + x, dob: mkDob(m + j - 2), set, classId: k.id, records: [rec(set, m + j - 2, j % 2 ? 2 : 3, 'class')], sessions: [] }));
    });
  }
  return st;
}
function previewPill(){
  const b = document.createElement('div');
  b.setAttribute('style', 'position:fixed;left:12px;bottom:calc(90px + env(safe-area-inset-bottom));white-space:nowrap;z-index:60;background:#1f2b3a;color:#fff;border-radius:999px;padding:8px 8px 8px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 6px 20px rgba(0,0,0,.25);font-size:13px;max-width:calc(100% - 24px)');
  b.innerHTML = `<span style="opacity:.6;letter-spacing:-2px;margin-right:2px">⋮⋮</span><span>👁 <span>Viewing as</span> <b>${I18N.t((PREVIEW_ROLES.find(r => r[0] === PREVIEW) || [, PREVIEW])[1])}</b></span><button id="pvX" style="border:0;border-radius:999px;background:#fff;color:#1f2b3a;padding:6px 12px;font-weight:600;cursor:pointer">Exit</button>`;
  document.body.appendChild(b);
  b.querySelector('#pvX').onclick = exitPreview;
  // the pill can be dragged anywhere on the screen, so it never covers what you want to tap
  b.style.touchAction = 'none'; b.style.cursor = 'grab'; b.title = I18N.t('Drag to move');
  const place = (x, y) => { const r = b.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    x = Math.max(6, Math.min(W - r.width - 6, x)); y = Math.max(6, Math.min(H - r.height - 6, y));
    Object.assign(b.style, { left: x + 'px', top: y + 'px', bottom: 'auto' }); return [x, y]; };
  try { const p = JSON.parse(sessionStorage.getItem('ddp.pillPos') || 'null'); if (p) requestAnimationFrame(() => place(p[0], p[1])); } catch(e) {}
  let drag = null;
  b.addEventListener('pointerdown', e => { if (e.target.closest('#pvX')) return; const r = b.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false }; b.setPointerCapture(e.pointerId); b.style.cursor = 'grabbing'; });
  b.addEventListener('pointermove', e => { if (!drag) return; drag.moved = true; drag.pos = place(e.clientX - drag.dx, e.clientY - drag.dy); });
  const end = () => { if (drag && drag.pos) { try { sessionStorage.setItem('ddp.pillPos', JSON.stringify(drag.pos)); } catch(e) {} } drag = null; b.style.cursor = 'grab'; };
  b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
  addEventListener('resize', () => { const r = b.getBoundingClientRect(); if (b.style.top) place(r.left, r.top); });
}

/* ---------- Admin area (Dr Suellen Balado) ---------- */
async function sha(t){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ddp:' + t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function adminUnlocked(){ try { return sessionStorage.getItem('ddp.admin') === '1'; } catch(e) { return false; } }
function adminGate(then){
  S.admin = S.admin || { shared: {} };
  if (adminUnlocked()) return then();
  topbar({ back:'#/', title:'Admin', sub:'Dr Suellen Balado' });
  const first = !S.admin.pin;
  render(`<div class="card" style="margin-top:10px"><h2>${first ? 'Create your admin PIN' : 'Admin area'}</h2>
    <p class="small muted">${first ? 'Choose a PIN (4+ digits) to protect the families\' data on this device.' : 'Enter your PIN.'}</p>
    <label class="f"><input class="input" id="pin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN"></label>
    ${first ? '<label class="f"><input class="input" id="pin2" type="password" inputmode="numeric" autocomplete="off" placeholder="Repeat PIN"></label>' : ''}
    <button class="btn primary block" id="go">${first ? 'Create PIN' : 'Open'}</button></div>`, { tab:'' });
  const go = async () => {
    const p = $('#pin').value.trim(); if (p.length < 4) return toast('Use at least 4 digits');
    if (first){ if (p !== $('#pin2').value.trim()) return toast('The PINs do not match'); S.admin.pin = await sha(p); save(); }
    else if (await sha(p) !== S.admin.pin) return toast('Wrong PIN');
    try { sessionStorage.setItem('ddp.admin', '1'); } catch(e) {}
    then();
  };
  $('#go').onclick = go; $('#pin').onkeydown = e => { if (e.key === 'Enter') go(); };
}
const ROLE_LABEL = { family:['Family','Follow-up'], teacher:['Teacher','Mentoring'], therapist:['Therapist','Mentoring'] };
const senderOf = x => x.sender || x.family || {};
function viewAdmin(){
  adminGate(() => {
    topbar({ back:'#/settings', title:'Admin', sub:'Follow-up & mentoring' });
    const sh = Object.values(S.admin.shared || {}), cl = Object.values(S.admin.classes || {});
    const groups = {};
    const g = x => { const f = senderOf(x); const key = f.id || f.parent; return (groups[key] = groups[key] || { s: f, kids: [], classes: [] }); };
    sh.forEach(x => { if (!x.child.classId || !(S.admin.classes||{})[x.child.classId]) g(x).kids.push(x); });  // class students live inside their class
    cl.forEach(x => g(x).classes.push(x));
    let filter = 'all';
    const draw = () => {
      const list = Object.values(groups).filter(G => filter === 'all' || (filter === 'family' ? (G.s.role || 'family') === 'family' : (G.s.role || 'family') !== 'family'));
      $('#glist').innerHTML = list.length ? list.map(G => { const role = G.s.role || 'family', [rl, sv] = ROLE_LABEL[role] || ROLE_LABEL.family;
        return `<div class="card" style="padding:12px 14px">
        <div class="row between"><div style="min-width:0"><div class="row" style="gap:6px"><b>${esc(G.s.parent)}</b><span class="chip ${role==='family'?'pink':'set'}">${rl} · ${sv}</span></div><div class="tiny muted">${esc([G.s.org, G.s.contact || 'no contact given'].filter(Boolean).join(' · '))}</div></div>
        ${/^\+?[\d\s()-]{8,}$/.test(G.s.contact || '') ? `<a class="btn sm soft" target="_blank" rel="noopener" href="https://wa.me/${(G.s.contact||'').replace(/\D/g,'')}">WhatsApp</a>` : /@/.test(G.s.contact || '') ? `<a class="btn sm soft" href="mailto:${esc(G.s.contact)}">E-mail</a>` : ''}</div>
        <div class="list" style="margin:10px 0 0;box-shadow:none;border:1px solid var(--line)">
          ${G.classes.map(x => { const kids = sh.filter(y => y.child.classId === x.cls.id).map(y => y.child).sort((p, q) => p.name.localeCompare(q.name));
            return `<details class="acc" style="border-bottom:1px solid var(--line)"><summary class="item" style="border-bottom:0"><div class="avatar">${svg('class',22)}</div><div class="grow"><b>${esc(x.cls.name)}</b><div class="tiny muted">${SET[x.cls.set].name} · ${kids.length} students · received ${fmtDate(x.receivedAt)}</div></div><span class="chev">${svg('chevron',18)}</span></summary>
              <div style="padding:0 12px 10px 66px">
                <a class="btn sm soft" href="#/admin/class/${x.cls.id}" style="margin:2px 0 8px">Open group profile</a>
                ${kids.map(c => { const p = profile(c), red = AREAS.filter(a => p.scores[a.id] && avg(p.scores[a.id]) < GOAL).length;
                  return `<a href="#/admin/child/${c.id}" class="row" style="padding:8px 0;border-top:1px solid var(--line);text-decoration:none;color:inherit;gap:8px"><span title="${ageFit(c, x.cls) ? (ageFit(c, x.cls) < 0 ? 'Younger' : 'Older') + ' than the group' : ''}" style="flex:0 0 10px;height:10px;border-radius:50%;background:${ageFit(c, x.cls) ? FIT_COL[ageFit(c, x.cls)] : 'transparent'}"></span><span class="small" style="flex:1"><b>${esc(c.name)}</b> <span class="tiny muted">${ageMonths(c.dob)}m</span></span>${assessedCount(p) ? (red ? `<span class="chip red">${red} area${red>1?'s':''}</span>` : '<span class="chip green">On target</span>') : '<span class="chip grey">–</span>'}</a>`; }).join('')}
              </div></details>`; }).join('')}
          ${G.kids.slice().sort((p1, p2) => p1.child.name.localeCompare(p2.child.name)).map(x => { const c = x.child, p = profile(c), red = AREAS.filter(a => p.scores[a.id] && avg(p.scores[a.id]) < GOAL).length;
          return `<a class="item" href="#/admin/child/${c.id}"><div class="avatar p">${initials(c.name)}</div><div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${ageMonths(c.dob)} months · ${c.classId && (S.admin.classes||{})[c.classId] ? '🏫 ' + esc(S.admin.classes[c.classId].cls.name) : SET[c.set].name + ' · received ' + fmtDate(x.receivedAt)}</div></div>${assessedCount(p) ? (red ? `<span class="chip red">${red} area${red>1?'s':''}</span>` : '<span class="chip green">On target</span>') : '<span class="chip grey">No data</span>'}<span class="chev">${svg('chevron',18)}</span></a>`; }).join('')}
        </div></div>`; }).join('') : `<div class="card empty"><div class="big">📬</div><p class="muted">Nothing shared yet.</p></div>`;
    };
    render(`
      <button class="btn primary block" id="sendInvite" style="margin:4px 0 12px">📨 Send invitation</button>
      <div class="seg" id="atabs" style="margin:6px 0 14px;display:grid;grid-template-columns:1fr 1fr"><button data-t="shared" class="on">Shared with you</button><button data-t="feedback">Feedback</button><button data-t="sales">Sales</button><button data-t="teach">Teachers</button></div>
      <div id="tab-feedback" style="display:none"></div>
      <div id="tab-teach" style="display:none"></div>
      <div id="tab-sales" style="display:none"></div>
      <div id="tab-shared">
      <div class="card sky"><b>How sharing works</b><p class="small" style="margin:6px 0 0">Families (follow-up) and teachers or therapists (mentoring) tap <b>Share my data with Dr Suellen Balado</b>, confirm consent and send you a link. Open the link on this device and the data appears here.</p></div>
      <div class="seg" id="flt" style="margin:16px 0 4px"><button data-f="all" class="on">All</button><button data-f="family">Families</button><button data-f="prof">Professionals</button></div>
      <div class="section-head"><h2>Shared with you</h2><span class="tiny muted">${Object.keys(groups).length} senders · ${sh.length} children</span></div>
      <div id="glist"></div>
      </div>
      <div class="card" style="margin-top:14px"><h3>👁 View as</h3><p class="small muted">See the app exactly as each profile sees it, with sample data. Nothing is saved or sent, and your own data is not touched.</p>
        <div class="grid2" id="vAs" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${PREVIEW_ROLES.map(([k, l]) => `<button class="btn soft sm" data-view="${k}">${l}</button>`).join('')}</div></div>
      <button class="btn ghost block" id="lock" style="margin-top:6px">Lock admin area</button>
    `, { tab:'#/settings' });
    $('#sendInvite').onclick = inviteSheet;
    $('#vAs').onclick = e => { const b = e.target.closest('[data-view]'); if (b) startPreview(b.dataset.view); };
    draw();
    let fbLoaded = false, slLoaded = false, taLoaded = false;
    $('#atabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; document.querySelectorAll('#atabs button').forEach(x => x.classList.toggle('on', x === b));
      ['shared', 'feedback', 'sales', 'teach'].forEach(t => $('#tab-' + t).style.display = b.dataset.t === t ? '' : 'none');
      if (b.dataset.t === 'teach' && !taLoaded){ taLoaded = true; adminTeachHTML($('#tab-teach')); }
      if (b.dataset.t === 'feedback' && !fbLoaded){ fbLoaded = true; adminFeedbackHTML($('#tab-feedback')); }
      if (b.dataset.t === 'sales' && !slLoaded){ slLoaded = true; adminSalesHTML($('#tab-sales')); } };
    if (AUTH && !S.admin._checking){ (async () => { if (!AUTH.isAdmin) await checkAdmin(); const n = await importCloudShares(); if (n){ toast(n + ' new share' + (n > 1 ? 's' : '') + ' received'); viewAdmin(); } })(); }
    if (!AUTH) $('#glist').insertAdjacentHTML('beforebegin', `<div class="card small" style="padding:12px 14px">Sign in with your admin account to receive shares directly and see the feedback forum. <button class="btn sm primary" data-auth="in" style="margin-top:8px">Sign in</button></div>`);
    $('#flt').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; document.querySelectorAll('#flt button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
    $('#lock').onclick = () => { try { sessionStorage.removeItem('ddp.admin'); } catch(e) {} location.hash = '#/'; };
  });
}
function viewAdminClass(id){
  adminGate(() => {
    const x = (S.admin.classes || {})[id]; if (!x) return location.hash = '#/admin';
    const k = x.cls, kids = Object.values(S.admin.shared || {}).filter(y => y.child.classId === id).map(y => y.child).sort((a, b) => a.name.localeCompare(b.name));
    const cp = kids.length || !k.scores ? classProfile(k, kids) : { scores: k.scores }, vals = Object.fromEntries(AREAS.map(a => [a.id, cp.scores[a.id] ? avg(cp.scores[a.id]) : null]));
    const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL).sort((p, q) => vals[p.id] - vals[q.id]);
    const sd = senderOf(x);
    topbar({ back:'#/admin', title: k.name, sub: `${SET[k.set].name} · ${kids.length} students · ${sd.parent}` });
    render(`
      <div class="banner info"><div>🏫</div><div>Shared by <b>${esc(sd.parent)}</b>${sd.org ? ' · ' + esc(sd.org) : ''} · received ${fmtDate(x.receivedAt)}. Read-only copy.</div></div>
      <div class="card"><div class="eyebrow">Group profile · majority level</div>
        ${Object.keys(cp.scores).length ? radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }]) + '<div class="legend-row"><span><i></i>Group</span><span><i class="d"></i>Goal</span></div>' : '<p class="muted small">No assessment yet.</p>'}</div>
      ${need.length ? `<div class="card pink"><h3>Where the group needs support</h3>${need.map(a => `<div class="row between small" style="margin:6px 0"><span>${a.name}</span><b>${r1(vals[a.id])}</b></div>`).join('')}</div>` : ''}
      <div class="section-head"><h2>Intervention recommendation</h2></div>
      ${interventionHTML(need, vals, false)}
      <div class="card">${AREAS.map(a => areaBar(a, vals[a.id])).join('')}</div>
      <div class="section-head"><h2>Students</h2></div>
      <div class="list">${kids.map(c => { const p = profile(c), red = AREAS.filter(a => p.scores[a.id] && avg(p.scores[a.id]) < GOAL).map(a => a.short), f = ageFit(c, k);
        return `<a class="item" href="#/admin/child/${c.id}"><div class="avatar ${red.length?'p':''}" style="position:relative">${initials(c.name)}${fitDot(c, k)}</div><div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${ageMonths(c.dob)}m${fitText(c, k)} · ${assessedCount(p) ? belowGoalText(p) : 'no data'}</div></div><span class="chev">${svg('chevron',18)}</span></a>`; }).join('')}</div>
      ${fitKey(k, kids)}
      <button class="btn ghost block" id="del" style="border-color:var(--red);color:var(--red)">Delete this group and its students</button>
    `, { tab:'#/settings' });
    $('#del').onclick = () => confirmSheet('Delete ' + k.name + '?', 'The group and its students\' shared data will be removed from this device.', 'Delete', () => { kids.forEach(c => { delete S.admin.shared[c.id]; markDeleted('a:' + c.id); }); delete S.admin.classes[id]; markDeleted('ac:' + id); save(); location.hash = '#/admin'; });
  });
}

function viewAdminChild(id){
  adminGate(() => {
    const x = (S.admin.shared || {})[id]; if (!x) return location.hash = '#/admin';
    const c = x.child, p = profile(c), m = ageMonths(c.dob), n = assessedCount(p), sd = senderOf(x), inClass = c.classId && (S.admin.classes||{})[c.classId];
    const vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)]));
    topbar({ back: inClass ? '#/admin/class/' + c.classId : '#/admin', title: c.name, sub: `${m} months · ${SET[c.set].name}${inClass ? ' · ' + inClass.cls.name : ''}`, actions:`<button class="iconbtn" id="pdf" aria-label="PDF">${svg('print')}</button>` });
    render(`
      <div class="banner info"><div>👪</div><div>Shared by <b>${esc(sd.parent)}</b> (${(ROLE_LABEL[sd.role||'family']||ROLE_LABEL.family)[0].toLowerCase()})${sd.contact ? ' · ' + esc(sd.contact) : ''} · received ${fmtDate(x.receivedAt)}. Read-only copy.</div></div>
      <div class="card"><div class="row between"><div><div class="eyebrow">Profile</div><b>${n} of 6 areas assessed</b></div>${setChip(c.set)}</div>
        <div class="small muted">Born ${fmtDate(c.dob)} · Expected for age: <b>${LV[expectedScore(c.set, m)-1]}</b></div>
        ${n ? radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }]) + '<div class="legend-row"><span><i></i>Child</span><span><i class="d"></i>Goal: Proficient</span></div>' : '<p class="muted small">No screening recorded yet.</p>'}</div>
      ${n ? childSummary(c, false) : ''}
      ${n ? `<div class="section-head"><h2>Intervention recommendation</h2></div>${interventionHTML(AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL).sort((p1, p2) => vals[p1.id] - vals[p2.id]), vals, false)}<button class="btn primary block" id="pdf2" style="margin-bottom:14px">${svg('print', 18)} Full PDF report</button>` : ''}
      ${n ? `<div class="section-head"><h2>By strand</h2></div>${AREAS.filter(a => p.scores[a.id]).map(a => { const sc = p.scores[a.id]; return `<details class="card acc"><summary><div class="row">${areaIcon(a)}<div style="flex:1"><b class="small">${a.name}</b><div>${stChip(avg(sc))}</div></div><b>${r1(avg(sc))}</b><span class="chev">${svg('chevron',16)}</span></div></summary><div style="margin-top:10px">${a.strands.map((s, i) => `<div class="strandrow"><div style="flex:1">${esc(s)}</div><span class="chip ${status(sc[i]).k}">${LV[sc[i]-1]}</span></div>`).join('')}</div></details>`; }).join('')}` : ''}
      ${(c.records||[]).length ? `<div class="section-head"><h2>History</h2></div><div class="card"><div class="timeline">${c.records.slice().reverse().map(r => `<div class="tl done"><b class="small">${fmtDate(r.date)}</b> · <span class="small">${Object.keys(r.scores).length === 6 ? 'All six areas' : Object.keys(r.scores).map(a => AREAS.find(z => z.id === a).short).join(', ')}</span></div>`).join('')}</div></div>` : ''}
      <button class="btn ghost block" id="del" style="border-color:var(--red);color:var(--red)">Delete this child's data</button>
    `, { tab:'#/settings' });
    const pdf = () => printChild(c, undefined, (sd.role || 'family') === 'family');
    $('#pdf').onclick = pdf; $('#pdf2')?.addEventListener('click', e => { e.preventDefault(); pdf(); });
    $('#del').onclick = () => confirmSheet('Delete ' + c.name + '?', 'The shared data will be removed from this device (for example, at the family\'s request).', 'Delete', () => { delete S.admin.shared[id]; markDeleted('a:' + id); save(); location.hash = '#/admin'; });
  });
}
function viewImport(data){
  unpackData(data).then(x => {
    if (!x || x.t !== 'ddp-share' || !Array.isArray(x.children)) throw new Error('bad');
    const sd = x.sender || x.family || {}, classes = x.classes || [];
    adminGate(() => {
      topbar({ back:'#/admin', title:'Receive shared data' });
      render(`<div class="card"><div class="eyebrow">${(ROLE_LABEL[sd.role||'family']||ROLE_LABEL.family).join(' · ')}</div><h2>${esc(sd.parent)}</h2>
        <div class="small muted">${esc([sd.org, sd.contact].filter(Boolean).join(' · '))} · sent ${fmtDate(x.at.slice(0,10))} · consent confirmed ✓</div><hr>
        ${classes.map(k => `<div class="row" style="padding:6px 0"><div class="avatar">${svg('class',22)}</div><div><b>${esc(k.name)}</b><div class="tiny muted">${SET[k.set].name} · ${x.children.filter(c => c.classId === k.id).length} students${S.admin.classes?.[k.id] ? ' · <b>updates existing</b>' : ''}</div></div></div>`).join('')}
        ${x.children.filter(c => !c.classId).map(c => `<div class="row" style="padding:6px 0"><div class="avatar p">${initials(c.name)}</div><div><b>${esc(c.name)}</b><div class="tiny muted">${ageMonths(c.dob)} months · ${(c.records||[]).length} record(s)${S.admin.shared?.[c.id] ? ' · <b>updates existing</b>' : ''}</div></div></div>`).join('')}
        <button class="btn primary block" id="ok" style="margin-top:12px">Save to my admin area</button></div>`, { tab:'' });
      $('#ok').onclick = () => {
        storeShare(x, { receivedAt: todayISO(), sentAt: x.at, sender: sd, service: x.service || 'followup' });
        save(); toast('Saved'); location.hash = '#/admin';
      };
    });
  }).catch(() => { render(`<div class="card empty"><div class="big">⚠️</div><h2>This link could not be read</h2><p class="muted">It may be incomplete. Ask the sender to send it again.</p></div>`, { tab:'' }); });
}
/* ================= CLOUD (Supabase): accounts, sync, feedback, direct sharing =================
   Plain fetch calls to Supabase Auth and REST APIs, no external library. */
const AKEY = 'ddp.auth';
let AUTH = PREVIEW ? null : (() => { try { return JSON.parse(localStorage.getItem(AKEY)) || null; } catch(e) { return null; } })();
let syncState = { status: AUTH ? 'idle' : 'off', at: null, err: '' }, pushTimer = null, syncing = false;
const isAdminEmail = () => !!(AUTH && AUTH.isAdmin);
function setAuth(a){ AUTH = a; if (PREVIEW) return; try { a ? localStorage.setItem(AKEY, JSON.stringify(a)) : localStorage.removeItem(AKEY); } catch(e) {} }
async function sbFetch(path, { method = 'GET', body, auth = true, headers = {} } = {}){
  if (PREVIEW && (path.startsWith('/auth/') || (method !== 'GET' && !/rpc\/(ddp_world|ddp_share_report|ddp_get_shared_report|ddp_update_shared_report|ddp_unshare_report)/.test(path)))) throw new Error(I18N.t('Preview only: nothing is sent'));
  const h = { apikey: CONFIG.supabaseKey, 'Content-Type': 'application/json', ...headers };
  if (auth && AUTH){ await ensureFresh(); if (AUTH) h.Authorization = 'Bearer ' + AUTH.access_token; }
  const r = await fetch(CONFIG.supabaseUrl + path, { method, headers: h, body: body != null ? JSON.stringify(body) : undefined });
  const txt = await r.text(); let data = null; try { data = txt ? JSON.parse(txt) : null; } catch(e) { data = txt; }
  if (!r.ok){ const msg = (data && (data.msg || data.message || data.error_description || data.error)) || ('HTTP ' + r.status); const err = new Error(msg); err.status = r.status; throw err; }
  return data;
}
function sessionFrom(d){ return { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: Date.now() + (d.expires_in || 3600) * 1000, user: { id: d.user.id, email: d.user.email } }; }
async function ensureFresh(){
  if (!AUTH || AUTH.expires_at - Date.now() > 60000) return;
  try { const d = await fetch(CONFIG.supabaseUrl + '/auth/v1/token?grant_type=refresh_token', { method:'POST', headers:{ apikey: CONFIG.supabaseKey, 'Content-Type':'application/json' }, body: JSON.stringify({ refresh_token: AUTH.refresh_token }) }).then(r => r.ok ? r.json() : Promise.reject(r.status));
    setAuth({ ...sessionFrom(d), isAdmin: AUTH.isAdmin });
  } catch(e) { if (e === 400 || e === 401) { setAuth(null); syncState = { status:'off' }; toast('Please sign in again'); } }
}
async function checkAdmin(){ try { const r = await sbFetch('/rest/v1/rpc/is_admin', { method:'POST', body:{} }); AUTH.isAdmin = r === true; setAuth(AUTH); } catch(e) {} }
async function cloudSignIn(email, password, create){
  const d = create ? await sbFetch('/auth/v1/signup', { method:'POST', auth:false, body:{ email, password } })
                   : await sbFetch('/auth/v1/token?grant_type=password', { method:'POST', auth:false, body:{ email, password } });
  if (!d.access_token) throw new Error('Your account was created but needs to be activated. Please message Dr Suellen Balado on WhatsApp so she can activate it, then log in.');
  setAuth(sessionFrom(d)); await checkAdmin();
  S.owner = AUTH.user.id; save({ fromSync:true });
  await cloudSync(true);
}
/* Delete the account (cancellation): only without open payments; erases the account and all its data in Supabase
   and on this device, marks the subscription as cancelled, and frees the e-mail to sign up again. */
async function deleteAccountSheet(){
  if (!AUTH) return;
  let debts = 0, ready = true;
  try { debts = +(await sbFetch('/rest/v1/rpc/ddp_my_debts', { method:'POST', body:{} })) || 0; } catch(e) { if (e.status === 404) ready = false; }
  const wa = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hello Dr Suellen Balado! I would like to settle my open payment so I can close my DDP Screening account (' + AUTH.user.email + ').')}` : '';
  if (!ready) return sheet(`<h2>Delete my account</h2><p class="small muted">Account deletion is not available yet. Please contact Dr Suellen Balado.</p>${wa ? `<a class="btn primary block" target="_blank" rel="noopener" href="${wa}">Message on WhatsApp</a>` : ''}`);
  if (debts > 0) return sheet(`<h2>Delete my account</h2>
    <div class="banner warn"><div>⚠️</div><div><b>You have an open payment.</b> To delete your account, please settle it first with Dr Suellen Balado.</div></div>
    ${wa ? `<a class="btn primary block" target="_blank" rel="noopener" href="${wa}">Message on WhatsApp</a>` : ''}`);
  const pp = S.subscription && S.subscription.id && !S.subscription.coupon;
  sheet(`<h2>Delete my account</h2>
    <p class="small">This permanently deletes your account and <b>all its data</b>: children, groups, assessments, sessions, reports and settings, online and on this device. It cannot be undone.</p>
    <ul class="small" style="padding-left:18px;margin:0 0 12px">
      <li>Your plan is cancelled and billing stops.</li>
      <li>Groups shared with you by a school or clinic stay with them.</li>
      <li>You can sign up again with the same e-mail at any time, starting from zero.</li>
    </ul>
    <p class="small muted" style="margin:0 0 12px">Tip: download a backup first (Settings → Back up) if you may need the data.</p>
    ${pp ? `<div class="banner info"><div>💳</div><div>Your plan is paid by PayPal. To stop the payments, also cancel the automatic payment in PayPal.<div style="margin-top:8px"><a class="btn sm soft" target="_blank" rel="noopener" href="https://www.paypal.com/myaccount/autopay/">Open PayPal automatic payments</a></div></div></div>
      <label class="row small" style="align-items:flex-start;gap:10px;margin:0 0 12px"><input type="checkbox" id="dpp" style="width:20px;height:20px;flex:0 0 20px"> <span>I have cancelled the automatic payment in PayPal.</span></label>` : ''}
    <label class="f"><span>To confirm, type your e-mail</span><input class="input" id="dem" type="email" autocomplete="off" placeholder="${esc(AUTH.user.email)}" data-noi18n></label>
    <div id="derr" class="small" style="color:var(--red);margin-bottom:10px"></div>
    <button class="btn block" id="dgo" style="background:var(--red);color:#fff">Delete my account forever</button>
    <button class="btn ghost block" id="dno" style="margin-top:8px">Cancel</button>`, (el, close) => {
    el.querySelector('#dno').onclick = close;
    el.querySelector('#dgo').onclick = async () => {
      const err = el.querySelector('#derr');
      if (el.querySelector('#dem').value.trim().toLowerCase() !== AUTH.user.email.toLowerCase()) return err.textContent = I18N.t('The e-mail does not match your account.');
      if (pp && !el.querySelector('#dpp').checked) return err.textContent = I18N.t('Please cancel the automatic payment in PayPal first.');
      const b = el.querySelector('#dgo'); b.disabled = true; b.textContent = I18N.t('Please wait…');
      try { await sbFetch('/rest/v1/rpc/ddp_delete_my_account', { method:'POST', body:{} }); }
      catch(e) { b.disabled = false; b.textContent = I18N.t('Delete my account forever');
        return err.textContent = /unpaid/i.test(e.message) ? I18N.t('You have an open payment. Please settle it first with Dr Suellen Balado.') : I18N.t('Could not delete the account. Check your connection and try again.'); }
      close(); clearTimeout(pushTimer);
      setAuth(null); syncState = { status:'off' };
      S = { role: null, name:'', children:[], classes:[], created: todayISO() }; save({ fromSync:true });
      try { ['ddp.gsort', 'ddp.nudgeOff'].forEach(k => localStorage.removeItem(k)); sessionStorage.removeItem('ddp.admin'); } catch(e) {}
      location.hash = '#/'; route();
      sheet(`<div style="text-align:center"><div style="font-size:48px">👋</div><h2>Your account was deleted</h2><p class="small muted">All your data was erased and your plan was cancelled. You are welcome back at any time: you can sign up again with the same e-mail.</p></div><button class="btn primary block" data-ok>OK</button>`, (el2, close2) => el2.querySelector('[data-ok]').onclick = close2);
    };
  });
}
async function cloudSignOut(clear){
  if (AUTH){ try { await cloudPush(); } catch(e) { if (!clear) { toast('Could not save to your account — check your connection'); return; } } }
  try { if (AUTH) await sbFetch('/auth/v1/logout', { method:'POST' }); } catch(e) {}
  setAuth(null); syncState = { status:'off' };
  S = { role: null, name:'', children:[], classes:[], created: todayISO() }; save({ fromSync:true });
  try { sessionStorage.removeItem('ddp.admin'); } catch(e) {}
  toast('Signed out'); location.hash = '#/';
  route();
}
/* Merge two copies of the data (this device + account). Records are never lost; deletions are respected. */
function mergeState(L, R){
  if (!R || !R.children) return L; if (!L || !L.children) return R;
  const empty = x => !x.role && !x.children.length && !(x.classes || []).length && !x.admin;
  if (empty(R)) return L; if (empty(L)) return { ...R, deleted: [...new Set([...(R.deleted || []), ...(L.deleted || [])])] };
  const newer = (L.updatedAt || 0) >= (R.updatedAt || 0) ? L : R, older = newer === L ? R : L;
  const cl = x => JSON.parse(JSON.stringify(x));
  const und = new Set([...(L.undeleted || []), ...(R.undeleted || [])]);
  const out = cl(newer), del = new Set([...(L.deleted || []), ...(R.deleted || [])].filter(id => !und.has(id))); out.deleted = [...del]; out.undeleted = [...und];
  ['role', 'name', 'family', 'dataVersion', 'subscription', 'country', 'school', 'org', 'pros', 'teach'].forEach(k => { if (out[k] == null || out[k] === '') out[k] = older[k]; });
  if (L.teach && R.teach){   // self-assessment: keep the most recently edited draft and every finished result
    const tl = L.teach, tr = R.teach, res = new Map([...(tr.results || []), ...(tl.results || [])].map(x => [x.id, x]));
    const dr = (tl.draftUpdated || 0) >= (tr.draftUpdated || 0) ? tl : tr;
    out.teach = { ...cl(newer.teach), results: [...res.values()] };
    if (dr.draft) { out.teach.draft = cl(dr.draft); out.teach.draftUpdated = dr.draftUpdated; } else delete out.teach.draft;
  }
  const byId = a => Object.fromEntries((a || []).map(x => [x.id, x]));
  const on = byId(newer.children), oo = byId(older.children);
  out.children = [...new Set([...Object.keys(on), ...Object.keys(oo)])].filter(id => !del.has(id)).map(id => {
    const a = on[id], b = oo[id]; if (!a) return cl(b); if (!b) return cl(a);
    const c = cl(a), recs = byId(a.records); (b.records || []).forEach(r => { if (!recs[r.id]) recs[r.id] = r; });
    c.records = Object.values(recs).sort((x, y) => x.ts - y.ts);
    const k = x => x.n + '|' + x.date + '|' + x.area, ss = new Map((a.sessions || []).map(x => [k(x), x])); (b.sessions || []).forEach(x => { if (!ss.has(k(x))) ss.set(k(x), x); }); c.sessions = [...ss.values()];
    c.drafts = { ...(b.drafts || {}), ...(a.drafts || {}) };
    const off = [a.dueOff, b.dueOff].filter(Boolean).sort().pop(); if (off) c.dueOff = off;
    const sdel = new Set([...(a.sharedDel || []), ...(b.sharedDel || [])]), sh = new Map(); [...(b.shared || []), ...(a.shared || [])].forEach(x => { if (!sdel.has(x.id)) sh.set(x.id, x); });
    if (sh.size || sdel.size) { c.shared = [...sh.values()]; c.sharedDel = [...sdel]; }
    const mdel = new Set([...(a.sharesDel || []), ...(b.sharesDel || [])]), ms = new Map(); [...(b.shares || []), ...(a.shares || [])].forEach(x => { if (!mdel.has(x.id)) ms.set(x.id, x); });
    if (ms.size || mdel.size) { c.shares = [...ms.values()]; c.sharesDel = [...mdel]; }
    return c;
  });
  const kn = byId(newer.classes), ko = byId(older.classes);
  out.classes = [...new Set([...Object.keys(kn), ...Object.keys(ko)])].filter(id => !del.has(id)).map(id => cl(kn[id] || ko[id]));
  if (newer.admin || older.admin){
    const an = newer.admin || {}, ao = older.admin || {};
    out.admin = { ...ao, ...an, shared: {}, classes: {}, importedShares: [...new Set([...(ao.importedShares || []), ...(an.importedShares || [])])] };
    Object.entries({ ...(ao.shared || {}), ...(an.shared || {}) }).forEach(([k, v]) => { if (!del.has('a:' + k)) out.admin.shared[k] = v; });
    Object.entries({ ...(ao.classes || {}), ...(an.classes || {}) }).forEach(([k, v]) => { if (!del.has('ac:' + k)) out.admin.classes[k] = v; });
  }
  out.updatedAt = Math.max(L.updatedAt || 0, R.updatedAt || 0);
  return out;
}
async function cloudPull(){
  const rows = await sbFetch(`/rest/v1/user_data?select=data,updated_at&user_id=eq.${AUTH.user.id}`);
  return rows && rows[0] ? rows[0].data : null;
}
async function cloudPush(){
  if (!AUTH) return;
  await sbFetch('/rest/v1/user_data', { method:'POST', headers:{ Prefer:'resolution=merge-duplicates,return=minimal' }, body:{ user_id: AUTH.user.id, data: S, updated_at: new Date().toISOString() } });
}
async function cloudSync(force){
  if (!AUTH || PREVIEW || syncing || !navigator.onLine) return; syncing = true; syncState.status = 'syncing'; paintSync();
  try {
    const remote = await cloudPull();
    const before = JSON.stringify(S), merged = mergeState(S, remote);
    merged.owner = AUTH.user.id;
    const changedLocal = JSON.stringify(merged) !== before;
    applyMerged(merged);
    const beforeShared = JSON.stringify(S);
    try { await syncSharedGroups(); } catch(e) { console.warn('shared groups', e); }
    save({ fromSync:true });
    if (!changedLocal && JSON.stringify(S) !== beforeShared) setTimeout(() => { if (!document.body.classList.contains('qmode')) route(); }, 0);
    if (force || !remote || JSON.stringify(remote) !== JSON.stringify(S)) await cloudPush();
    syncState = { status:'ok', at: Date.now() };
    if (changedLocal && !document.body.classList.contains('qmode')) route();
  } catch(e) { syncState = { status:'error', err: e.message }; }
  syncing = false; paintSync();
}
/* --- Groups shared between a school/clinic account and a professional ---
   The school (owner) assigns a group to a professional's e-mail. Both accounts keep a copy of the group and its
   children; each sync merges the copies through the shared_groups table (records are never lost). */
const myEmail = () => ((AUTH && AUTH.user.email) || '').toLowerCase();
const sharedIn = k => !!(k && k.sharedBy);                 // group I received from a school / clinic
const assignedOut = k => !!(k && k.assign && k.assign.email); // group I own and assigned to someone
function mergeKid(a, b){
  const cl = x => JSON.parse(JSON.stringify(x)), byId = arr => Object.fromEntries((arr || []).map(x => [x.id, x]));
  const c = cl(a), recs = byId(a.records); (b.records || []).forEach(r => { if (!recs[r.id]) recs[r.id] = r; });
  c.records = Object.values(recs).sort((x, y) => (x.ts || 0) - (y.ts || 0));
  const kk = x => x.n + '|' + x.date + '|' + x.area, ss = new Map((a.sessions || []).map(x => [kk(x), x])); (b.sessions || []).forEach(x => { if (!ss.has(kk(x))) ss.set(kk(x), x); }); c.sessions = [...ss.values()];
  return c;
}
const kidOut = c => ({ id: c.id, name: c.name, dob: c.dob, set: c.set, records: c.records || [], sessions: c.sessions || [], created: c.created });
async function syncSharedGroups(){
  if (!AUTH || PREVIEW) return;
  const me = myEmail(), mine = AUTH.user.id;
  if (!S.classes.some(k => assignedOut(k) || sharedIn(k)) && !S.school && !S.classes.length && S.role === 'family') return;
  let rows; try { rows = await sbFetch('/rest/v1/shared_groups?select=*'); } catch(e) { if (e.status === 404) return; throw e; }
  rows = rows || [];
  const del = new Set(S.deleted || []), seen = new Set();
  for (const row of rows){
    const owner = row.owner_id === mine, assignee = (row.teacher_email || '').toLowerCase() === me && !owner;
    if (!owner && !assignee) continue;
    seen.add(row.id);
    const d = row.data || {}, g = d.group || {}, rdel = new Set(d.deleted || []);
    let k = klass(row.id);
    if (owner && (!k || del.has(row.id))){ try { await sbFetch('/rest/v1/shared_groups?id=eq.' + encodeURIComponent(row.id), { method:'DELETE' }); } catch(e) {} continue; }
    if (owner && !assignedOut(k)){ try { await sbFetch('/rest/v1/shared_groups?id=eq.' + encodeURIComponent(row.id), { method:'DELETE' }); } catch(e) {} continue; }
    if (assignee && !k){ if (del.has(row.id)) continue; k = { id: row.id, name: g.name || 'Group', set: g.set || 'prek', created: g.created || todayISO() }; S.classes.push(k); }
    const remoteNewer = new Date(row.updated_at || 0).getTime() > (k.sharedSync || 0);
    if (assignee){ k.sharedBy = { email: row.owner_email || '', name: d.ownerName || '' }; k.orgName = g.name || k.orgName || k.name; if (remoteNewer){ k.set = g.set || k.set; } k.name = k.myName || k.orgName; }
    if (owner) k.proJoined = d.teacherName || '';
    const known = new Set(k.sharedKids || []), rk = Object.fromEntries((d.children || []).map(c => [c.id, c]));
    // remote deletions
    rdel.forEach(id => { const c = child(id); if (c && c.classId === k.id){ S.children = S.children.filter(x => x !== c); markDeleted(id); } });
    // children present locally
    S.children.filter(c => c.classId === k.id).forEach(c => {
      const r = rk[c.id];
      if (r){ const m = mergeKid(remoteNewer ? { ...c, name: r.name, dob: r.dob, set: r.set } : c, r); Object.keys(m).forEach(x => c[x] = m[x]); return; }
      if (assignee && known.has(c.id) && remoteNewer) S.children = S.children.filter(x => x !== c);   // moved out of the group by the school
    });
    // children only in the shared copy
    Object.values(rk).forEach(r => { if (child(r.id) || del.has(r.id) || rdel.has(r.id)) { const c = child(r.id); if (c && c.classId !== k.id && assignee) c.classId = k.id; return; }
      S.children.push({ ...JSON.parse(JSON.stringify(r)), classId: k.id }); });
    const kids = S.children.filter(c => c.classId === k.id);
    const goneHere = [...known].filter(id => del.has(id));
    const data = { group: { id: k.id, name: assignee ? (k.orgName || g.name || k.name) : k.name, set: k.set, created: k.created }, ownerName: owner ? (S.name || '') : (d.ownerName || ''), teacherName: assignee ? (S.name || '') : (d.teacherName || ''),
      children: kids.map(kidOut), deleted: [...new Set([...rdel, ...goneHere])].slice(-500) };
    k.sharedKids = kids.map(c => c.id);
    if (JSON.stringify(data) !== JSON.stringify({ group: d.group, ownerName: d.ownerName, teacherName: d.teacherName, children: d.children, deleted: d.deleted })){
      const now = new Date().toISOString();
      const res = await sbFetch('/rest/v1/shared_groups?id=eq.' + encodeURIComponent(row.id) + '&updated_at=eq.' + encodeURIComponent(row.updated_at), { method:'PATCH', headers:{ Prefer:'return=representation' }, body:{ data, updated_at: now, updated_by: mine } });
      if (res && res.length) k.sharedSync = new Date(now).getTime();   // otherwise the other side changed it meanwhile: next sync merges again
    } else k.sharedSync = new Date(row.updated_at || 0).getTime();
  }
  // groups I received that are no longer shared with me (unassigned or deleted by the school)
  S.classes.filter(k => sharedIn(k) && !seen.has(k.id)).forEach(k => { S.children = S.children.filter(c => c.classId !== k.id); S.classes = S.classes.filter(x => x !== k); });
  // new assignments made on this device
  for (const k of S.classes.filter(k => assignedOut(k) && !seen.has(k.id))){
    const kids = S.children.filter(c => c.classId === k.id), now = new Date().toISOString();
    await sbFetch('/rest/v1/shared_groups', { method:'POST', headers:{ Prefer:'return=minimal' }, body:{ id: k.id, owner_id: mine, owner_email: me, teacher_email: k.assign.email, updated_at: now, updated_by: mine,
      data: { group: { id: k.id, name: k.name, set: k.set, created: k.created }, ownerName: S.name || '', teacherName: '', children: kids.map(kidOut), deleted: [] } } });
    k.sharedSync = new Date(now).getTime(); k.sharedKids = kids.map(c => c.id);
  }
}
async function setAssignment(k, email){
  email = (email || '').trim().toLowerCase();
  const had = assignedOut(k) ? k.assign.email : '';
  if (email) k.assign = { email, at: todayISO() }; else delete k.assign;
  save();
  if (had && had !== email){ try { await sbFetch('/rest/v1/shared_groups?id=eq.' + encodeURIComponent(k.id), { method:'DELETE' }); } catch(e) {} }
  await cloudSync(true);
}
function assignSheet(k){
  if (!AUTH) return sheet(`<h2>Assign this group</h2><p class="small muted">To share a group with a teacher or therapist, both of you need an account. Sign in first.</p><button class="btn primary block" data-auth="in">Sign in</button><button class="btn ghost block" data-auth="up" style="margin-top:8px">Create account</button>`, (el, close) => el.querySelectorAll('[data-auth]').forEach(b => b.onclick = () => { close(); authSheet(b.dataset.auth === 'up'); }));
  sheet(`<h2>Assign this group</h2>
    <p class="small muted">Enter the e-mail the teacher or therapist uses (or will use) to sign in to DDP Screening. You and the professional will both see this group, its children and every assessment, and both can assess and follow progress.</p>
    <label class="f"><span>Professional's e-mail</span><input class="input" id="ge" type="email" inputmode="email" autocomplete="off" list="prolistdl" value="${esc(k.assign?.email || '')}" placeholder="name@email.com"><datalist id="prolistdl">${(S.school ? pros() : []).map(p => `<option value="${esc(p.email)}">${esc(p.name)}</option>`).join('')}</datalist></label>
    <div class="tiny muted" style="margin:-6px 0 14px">The group appears in their <b>Groups</b> tab after they sign in with this e-mail.</div>
    <div id="gerr" class="small" style="color:var(--red);margin-bottom:10px"></div>
    <button class="btn primary block" id="gok">${assignedOut(k) ? 'Save' : 'Assign group'}</button>
    ${assignedOut(k) ? '<button class="btn ghost block" id="gno" style="margin-top:10px;border-color:var(--red);color:var(--red)">Stop sharing</button>' : ''}`, (el, close) => {
    el.querySelector('#gok').onclick = async () => {
      const e = el.querySelector('#ge').value.trim().toLowerCase(), err = el.querySelector('#gerr');
      if (!/^\S+@\S+\.\S+$/.test(e)) return err.textContent = I18N.t('Please enter a valid e-mail.');
      if (e === myEmail()) return err.textContent = I18N.t('This is your own e-mail. Enter the professional\'s e-mail.');
      const b = el.querySelector('#gok'); b.disabled = true; b.textContent = I18N.t('Please wait…');
      await setAssignment(k, e); close(); route();
      toast(syncState.status === 'error' ? 'Saved on this device. It will be shared at the next sync.' : 'Group shared');
    };
    el.querySelector('#gno')?.addEventListener('click', () => { close(); confirmSheet('Stop sharing this group?', 'The professional will no longer see this group. Your data stays here.', 'Stop sharing', async () => { await setAssignment(k, ''); route(); toast('Sharing stopped'); }); });
  });
}
function groupShareCard(k){
  if (sharedIn(k)) return `<div class="banner info"><div>🤝</div><div><div><b>Shared with you by ${esc(k.sharedBy.name || k.sharedBy.email)}</b></div>${k.sharedBy.name && k.sharedBy.email ? `<div class="tiny muted" data-noi18n>${esc(k.sharedBy.email)}</div>` : ''}<div>You both see this group and every assessment, and you can both assess and follow progress.</div></div></div>`;
  if (!S.school) return '';
  if (assignedOut(k)) return `<div class="card sky"><div class="row between" style="gap:10px"><div><div class="eyebrow" style="margin:0">Assigned professional</div><b>${esc(proName(k.assign.email))}</b><div class="tiny muted" style="word-break:break-all">${esc(k.assign.email)}</div><div class="tiny">${k.proJoined ? '<span style="color:var(--green)">✓ Joined</span>' : '⏳ Invitation sent'}</div><div class="tiny muted">You and this professional both follow these children.</div></div><button class="btn sm ghost" id="assignK">Change</button></div>
    ${k.proJoined ? '' : '<button class="btn sm primary" id="inviteK" style="margin-top:10px">Send the invitation again</button>'}</div>`;
  return `<div class="card sky"><div class="eyebrow">Assigned professional</div><p class="small" style="margin:0 0 10px">Assign this group to a teacher or therapist. You will both see the children and follow their progress.</p><button class="btn primary sm" id="assignK">Assign to a professional</button></div>`;
}
/* Update the data in place, keeping the same objects for each child and class, so a questionnaire or
   page that is open never ends up writing into an old copy (that would lose the result). */
function applyMerged(m){
  if (m === S) return;
  m = { ...m };
  const keepObjs = (cur, next) => { const map = Object.fromEntries((cur || []).map(x => [x.id, x]));
    return (next || []).map(n => { const o = map[n.id]; if (!o) return n; Object.keys(o).forEach(k => delete o[k]); return Object.assign(o, n); }); };
  const children = keepObjs(S.children, m.children), classes = keepObjs(S.classes, m.classes);
  Object.keys(S).forEach(k => delete S[k]); Object.assign(S, m, { children, classes });
}
function cloudDirty(){ if (!AUTH || PREVIEW) return; clearTimeout(pushTimer); pushTimer = setTimeout(() => cloudSync(), 1500); }
function paintSync(){ const el = document.getElementById('syncline'); if (el) el.innerHTML = syncText(); }
function syncText(){
  if (!AUTH) return '';
  if (syncState.status === 'syncing') return '⏳ Syncing…';
  if (syncState.status === 'error') return `⚠️ Not synced (${esc(syncState.err || 'offline')}). It will retry automatically.`;
  if (syncState.at) return `✓ Synced ${new Date(syncState.at).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}`;
  return '✓ Signed in';
}
function accountCard(){
  if (!AUTH) return `<div class="card sky"><h3>Your account</h3><p class="small" style="margin-bottom:10px">Sign in to keep your data safe online and use it on <b>any phone or computer</b>.</p>
    <div class="grid2"><button class="btn primary sm" data-auth="in">Sign in</button><button class="btn ghost sm" data-auth="up">Create account</button></div></div>`;
  return `<div class="card sky"><h3>Your account</h3><div class="small"><b>${esc(AUTH.user.email)}</b>${AUTH.isAdmin ? ' · <span class="chip set">Admin</span>' : ''}</div>
    <div class="tiny muted" id="syncline" style="margin:6px 0 10px">${syncText()}</div>
    <div class="grid2"><button class="btn soft sm" id="syncnow">Sync now</button><button class="btn ghost sm" id="signout">Sign out</button></div></div>`;
}
function bindAccount(){
  document.querySelectorAll('[data-auth]').forEach(b => b.onclick = () => authSheet(b.dataset.auth === 'up'));
  $('#syncnow')?.addEventListener('click', () => cloudSync(true));
  $('#signout')?.addEventListener('click', () => confirmSheet('Sign out?', 'Your data stays in your account. This device will be cleared until you sign in again.', 'Sign out', () => cloudSignOut()));
}
function authSheet(create, presetEmail){
  sheet(`<h2>${create ? 'Create your account' : 'Sign in'}</h2>
    <p class="small muted">${create ? 'Your children, groups and screenings on this device will be saved to your new account.' : 'Your data will appear on this device and stay in sync.'}</p>
    <label class="f"><span>E-mail</span><input class="input" id="ae" type="email" autocomplete="email" inputmode="email" value="${esc(presetEmail || '')}"></label>
    <label class="f"><span>Password ${create ? '(at least 8 characters)' : ''}</span><input class="input" id="ap" type="password" autocomplete="${create ? 'new-password' : 'current-password'}"></label>
    ${create ? `<label class="row small" style="align-items:flex-start;gap:10px;margin:4px 0 14px"><input type="checkbox" id="aok" style="width:20px;height:20px;flex:0 0 20px"> <span>I agree that my data (and the children's data I record, with the authorisation of their families or school) is stored securely in my account to provide this service.</span></label>` : ''}
    <div id="aerr" class="small" style="color:var(--red);margin-bottom:10px"></div>
    <button class="btn primary block" id="ago">${create ? 'Create account' : 'Sign in'}</button>
    <button class="btn ghost block" id="aswap" style="margin-top:10px">${create ? 'I already have an account' : 'Create a new account'}</button>
    ${create ? '' : '<button class="btn block" id="aforgot" style="margin-top:6px;background:none;color:var(--blue);font-size:13px">Forgot your password?</button>'}`, (el, close) => {
    el.querySelector('#aswap').onclick = () => { close(); authSheet(!create, presetEmail); };
    el.querySelector('#aforgot')?.addEventListener('click', () => { close(); forgotSheet(); });
    el.querySelector('#ago').onclick = async () => {
      const email = el.querySelector('#ae').value.trim(), pw = el.querySelector('#ap').value, err = el.querySelector('#aerr');
      if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = 'Please enter a valid e-mail.';
      if (pw.length < (create ? 8 : 1)) return err.textContent = create ? 'Use at least 8 characters.' : 'Enter your password.';
      if (create && !el.querySelector('#aok').checked) return err.textContent = 'Please confirm the consent above.';
      const btn = el.querySelector('#ago'); btn.disabled = true; btn.textContent = 'Please wait…'; err.textContent = '';
      try { await cloudSignIn(email, pw, create); close(); toast(create ? 'Account created · data saved online' : 'Signed in · data synced'); route(); }
      catch(e) { btn.disabled = false; btn.textContent = create ? 'Create account' : 'Sign in';
        err.textContent = /not confirmed/i.test(e.message) ? 'This account is not confirmed yet. Please message Dr Suellen Balado on WhatsApp so she can activate it.' : /invalid login/i.test(e.message) ? 'Wrong e-mail or password.' : /already registered/i.test(e.message) ? 'This e-mail already has an account. Sign in instead.' : /fetch|network/i.test(e.message) ? 'No connection. Check your internet and try again.' : e.message; }
    };
  });
}
function forgotSheet(){
  sheet(`<h2>Reset your password</h2><p class="small muted">We'll send a reset link to your e-mail.</p>
    <label class="f"><span>E-mail</span><input class="input" id="fe" type="email" autocomplete="email"></label>
    <button class="btn primary block" id="fgo">Send link</button>
    <p class="tiny muted" style="margin-top:10px">If the e-mail doesn't arrive, contact Dr Suellen Balado on WhatsApp.</p>`, (el, close) => {
    el.querySelector('#fgo').onclick = async () => {
      try { await sbFetch('/auth/v1/recover', { method:'POST', auth:false, body:{ email: el.querySelector('#fe').value.trim() } }); close(); toast('If the e-mail has an account, a link is on its way'); }
      catch(e) { toast('Could not send: ' + e.message); }
    };
  });
}
function signInNudge(){
  if (AUTH || !S.children.length) return '';
  let off = false; try { off = localStorage.getItem('ddp.nudgeOff') === '1'; } catch(e) {}
  return off ? '' : `<div class="banner info" id="nudge"><div>☁️</div><div style="flex:1"><b>Keep your data safe.</b> Create a free account to back it up and use it on any device.
    <div class="row" style="gap:8px;margin-top:8px"><button class="btn sm primary" data-auth="up">Create account</button><button class="btn sm ghost" data-auth="in" style="padding:8px 12px">Sign in</button><button class="btn sm" id="nudgeX" style="background:none;color:var(--mute);padding:8px">Not now</button></div></div></div>`;
}

/* ---------- Feedback forum ---------- */
function openFeedback(){
  let rating = 0, cat = 'Idea';
  sheet(`<h2>Send feedback</h2><p class="small muted">Tell us what works, what doesn't and what you'd like to see. It goes straight to Dr Suellen Balado.</p>
    <div class="seg" id="fcat" style="margin-bottom:12px">${['Problem','Idea','Question','Praise'].map(x => `<button data-c="${x}" class="${x===cat?'on':''}">${x}</button>`).join('')}</div>
    <div class="f"><span class="small" style="font-weight:600;color:var(--mute)">How is the app so far?</span><div id="fstars" style="font-size:30px;letter-spacing:4px;cursor:pointer;margin-top:4px">${[1,2,3,4,5].map(n => `<span data-n="${n}" style="color:#D8D0C3">★</span>`).join('')}</div></div>
    <label class="f"><span>Your message</span><textarea class="input" id="fmsg" rows="5" maxlength="4000" placeholder="What happened, on which screen, what you expected…"></textarea></label>
    <label class="f"><span>Your name (optional)</span><input class="input" id="fname" value="${esc(S.name || '')}"></label>
    <button class="btn primary block" id="fsend">Send</button>`, (el, close) => {
    el.querySelector('#fcat').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; el.querySelectorAll('#fcat button').forEach(x => x.classList.toggle('on', x === b)); };
    el.querySelector('#fstars').onclick = e => { const st = e.target.closest('[data-n]'); if (!st) return; rating = +st.dataset.n; el.querySelectorAll('#fstars span').forEach(x => x.style.color = +x.dataset.n <= rating ? '#E0A33A' : '#D8D0C3'); };
    el.querySelector('#fsend').onclick = async () => {
      const message = el.querySelector('#fmsg').value.trim(); if (!message) return toast('Please write a message');
      const btn = el.querySelector('#fsend'); btn.disabled = true; btn.textContent = 'Sending…';
      const body = { name: el.querySelector('#fname').value.trim() || null, role: S.role || null, category: cat, rating: rating || null, message, page: location.hash || '#/' };
      try { await sbFetch('/rest/v1/feedback', { method:'POST', auth: !!AUTH, headers:{ Prefer:'return=minimal' }, body }); close(); toast('Thank you! Feedback sent'); route(); }
      catch(e) { btn.disabled = false; btn.textContent = 'Send'; toast(/fetch|network/i.test(e.message) ? 'No connection. Please try again.' : 'Could not send: ' + e.message); }
    };
  });
}
async function loadMyFeedback(){
  const box = document.getElementById('myfb'); if (!box || !AUTH) return;
  try { const rows = await sbFetch(`/rest/v1/feedback?select=*&user_id=eq.${AUTH.user.id}&order=created_at.desc&limit=20`);
    if (!rows.length) return;
    box.innerHTML = `<div class="section-head"><h2>My feedback</h2></div>${rows.map(f => `<div class="card flat small" style="padding:12px 14px">
      <div class="row between"><b>${esc(f.category || 'Feedback')}</b><span class="chip ${f.status==='done'?'green':'grey'}">${f.status==='done'?'Done':'Open'}</span></div>
      <div class="tiny muted">${fmtDate(f.created_at.slice(0,10))}</div><p style="margin:6px 0 0">${esc(f.message)}</p>
      ${f.reply ? `<div class="flagnote" style="margin-top:8px"><b>Dr Suellen Balado:</b> ${esc(f.reply)}</div>` : ''}</div>`).join('')}`;
  } catch(e) {}
}
/* Admin · sales follow-up: PayPal subscriptions and coupons arrive automatically; other sales are added by hand */
const brl = v => 'R$ ' + (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
async function adminSalesHTML(box){
  if (!AUTH) { box.innerHTML = `<div class="card sky small">Sign in with your admin account to see the sales. <button class="btn sm primary" data-auth="in" style="margin-top:8px">Sign in</button></div>`; return; }
  if (!AUTH.isAdmin) await checkAdmin();
  if (!AUTH.isAdmin) { box.innerHTML = `<div class="card small">This account (${esc(AUTH.user.email)}) is not an admin account.</div>`; return; }
  box.innerHTML = '<p class="muted small">Loading…</p>';
  let rows;
  try { rows = await sbFetch('/rest/v1/sales?select=*&order=sale_date.desc,created_at.desc&limit=2000'); }
  catch(e) {
    box.innerHTML = /sales|schema cache|does not exist|404/i.test(e.message + ' ' + e.status)
      ? `<div class="card sky small"><b>Sales table not set up yet</b><p style="margin:6px 0 0">Run the "sales" SQL script in Supabase (SQL Editor) once, then open this tab again.</p></div>`
      : `<div class="card small">Could not load sales: ${esc(e.message)}</div>`;
    return;
  }
  let fStatus = 'all', famN = null;
  sbFetch('/rest/v1/rpc/ddp_signup_counts', { method:'POST', body: {} })
    .then(r => { famN = {}; (r || []).forEach(x => { famN[x.role] = (famN[x.role] || 0) + (+x.n || 0); }); })
    .catch(() => { famN = false; })
    .then(() => { const el = box.querySelector('#famN'); if (el && box.isConnected) draw(); });
  const month = todayISO().slice(0, 7), year = todayISO().slice(0, 4);
  const draw = () => {
    const act = rows.filter(r => r.status === 'active'), subs = act.filter(r => r.recurring);
    const mrr = subs.reduce((t, r) => t + (+r.amount || 0), 0);
    const inMonth = rows.filter(r => (r.sale_date || '').startsWith(month) && r.status !== 'refunded' && +r.amount > 0);
    const inYear = rows.filter(r => (r.sale_date || '').startsWith(year) && r.status !== 'refunded' && +r.amount > 0);
    const byProd = Object.keys(PRODUCTS).map(k => [k, act.filter(r => r.product === k)]).filter(x => x[1].length);
    const coupons = rows.filter(r => r.source === 'coupon').length;
    const list = rows.filter(r => fStatus === 'all' || r.status === fStatus);
    box.innerHTML = `
      <div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="card" style="margin:0;padding:12px 14px"><div class="tiny muted">Monthly recurring revenue</div><b style="font-size:20px">${brl(mrr)}</b><div class="tiny muted">${subs.length} active subscription${subs.length === 1 ? '' : 's'}</div></div>
        <div class="card" style="margin:0;padding:12px 14px"><div class="tiny muted">New sales this month</div><b style="font-size:20px">${brl(inMonth.reduce((t, r) => t + (+r.amount || 0), 0))}</b><div class="tiny muted">${inMonth.length} sale${inMonth.length === 1 ? '' : 's'}</div></div>
        <div class="card" style="margin:0;padding:12px 14px"><div class="tiny muted">Sales this year</div><b style="font-size:20px">${brl(inYear.reduce((t, r) => t + (+r.amount || 0), 0))}</b><div class="tiny muted">${inYear.length} sale${inYear.length === 1 ? '' : 's'}</div></div>
        <div class="card" style="margin:0;padding:12px 14px"><div class="tiny muted">Coupons used</div><b style="font-size:20px">${coupons}</b><div class="tiny muted">Free plan access</div></div>
      </div>
      <div class="card" style="margin:12px 0 0;padding:12px 14px" id="famN"><div class="eyebrow" style="margin-bottom:8px">Registered accounts</div>
        ${famN === false ? '<div class="tiny muted">Run the "sign-ups" SQL script in Supabase</div>' : `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">${[['family', 'Families'], ['teacher', 'Teachers'], ['therapist', 'Therapists'], ['school', 'Schools']].map(([k, l]) => `<div><b style="font-size:20px">${famN == null ? '…' : famN[k] || 0}</b><div class="tiny muted">${l}</div></div>`).join('')}</div>`}</div>
      ${byProd.length ? `<div class="card" style="margin-top:12px"><div class="eyebrow">Active by product</div>${byProd.map(([k, v]) => `<div class="row between small" style="margin:6px 0"><span>${PRODUCTS[k]}</span><b>${v.length} · ${brl(v.reduce((t, r) => t + (+r.amount || 0), 0))}</b></div>`).join('')}</div>` : ''}
      <div class="stack" style="margin-top:12px"><button class="btn primary block" id="slAdd">Add a sale</button>${rows.length ? '<button class="btn ghost block" id="slCsv">Export sales (CSV)</button>' : ''}</div>
      <div class="seg" id="slF" style="margin:16px 0 4px"><button data-s="all" class="${fStatus==='all'?'on':''}">All</button><button data-s="active" class="${fStatus==='active'?'on':''}">Active</button><button data-s="unpaid" class="${fStatus==='unpaid'?'on':''}">Unpaid</button><button data-s="cancelled" class="${fStatus==='cancelled'?'on':''}">Cancelled</button></div>
      <div class="section-head"><h2>Sales</h2><span class="tiny muted">${list.length}</span></div>
      ${list.length ? `<div class="list">${list.map(r => `<div class="item" style="align-items:flex-start"><div class="grow" style="min-width:0">
          <div class="row" style="gap:6px;flex-wrap:wrap"><b data-noi18n>${esc(r.client || r.contact || '—')}</b><span class="chip ${r.status==='active'?'green':r.status==='cancelled'?'grey':'red'}">${r.status === 'active' ? 'Active' : r.status === 'cancelled' ? 'Cancelled' : r.status === 'unpaid' ? 'Unpaid' : 'Refunded'}</span></div>
          <div class="tiny muted">${PRODUCTS[r.product] || esc(r.product)} · ${brl(r.amount)}${r.recurring ? '/month' : ''} · ${esc(r.method || '')} · ${fmtDate(r.sale_date)}</div>
          ${r.contact && r.client ? `<div class="tiny muted" data-noi18n>${esc(r.contact)}</div>` : ''}
          ${r.subscription_id ? `<div class="tiny muted">PayPal: <span data-noi18n>${esc(r.subscription_id)}</span></div>` : ''}${r.coupon ? `<div class="tiny muted">Coupon: <span data-noi18n>${esc(r.coupon)}</span></div>` : ''}
          ${r.notes ? `<div class="tiny" data-noi18n>${esc(r.notes)}</div>` : ''}</div>
          <button class="btn sm ghost" data-ed="${r.id}">Edit</button></div>`).join('')}</div>`
        : `<div class="card empty"><p class="muted">No sales yet. PayPal subscriptions and coupons appear here automatically; add other sales (Pix, transfer, mentoring) by hand.</p></div>`}
      <p class="tiny muted" style="margin-top:10px">PayPal subscriptions are recorded when the buyer completes the payment in the app. Cancellations made in PayPal are not detected yet: mark them here.</p>`;
    box.querySelector('#slF').onclick = e => { const b = e.target.closest('[data-s]'); if (b){ fStatus = b.dataset.s; draw(); } };
    box.querySelector('#slAdd').onclick = () => saleSheet(null);
    const csvB = box.querySelector('#slCsv'); if (csvB) csvB.onclick = () => {
      const head = ['sale_date', 'client', 'contact', 'product', 'amount_brl', 'recurring', 'method', 'status', 'source', 'paypal_subscription_id', 'coupon', 'notes'];
      const q = v => { v = v == null ? '' : String(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const csv = '\ufeff' + [head, ...rows.map(r => [r.sale_date, r.client, r.contact, PRODUCTS[r.product] || r.product, r.amount, r.recurring ? 'yes' : 'no', r.method, r.status, r.source, r.subscription_id, r.coupon, r.notes])].map(x => x.map(q).join(',')).join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = `ddp-sales-${todayISO()}.csv`; document.body.appendChild(a); a.click(); a.remove();
    };
    box.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => saleSheet(rows.find(r => String(r.id) === b.dataset.ed)));
  };
  function saleSheet(r){
    const v = r || { sale_date: todayISO(), product: 'mentoring', amount: '', method: 'Pix', recurring: false, status: 'active' };
    sheet(`<h2>${r ? 'Edit sale' : 'Add a sale'}</h2>
      <label class="f"><span>Client name</span><input class="input" id="sc" value="${esc(v.client || '')}"></label>
      <label class="f"><span>WhatsApp or e-mail</span><input class="input" id="sct" value="${esc(v.contact || '')}"></label>
      <label class="f"><span>Product</span><select class="input" id="sp">${Object.entries(PRODUCTS).map(([k, n]) => `<option value="${k}" ${v.product===k?'selected':''}>${n}</option>`).join('')}</select></label>
      <div class="row" style="gap:10px"><label class="f grow"><span>Amount (R$)</span><input class="input" id="sa" type="number" step="0.01" min="0" inputmode="decimal" value="${v.amount ?? ''}"></label>
      <label class="f grow"><span>Date</span><input class="input" id="sd" type="date" value="${v.sale_date || todayISO()}"></label></div>
      <label class="f"><span>Payment method</span><select class="input" id="sm">${['PayPal', 'Pix', 'Bank transfer', 'Card', 'Cash', 'Coupon', 'Other'].map(m => `<option ${v.method===m?'selected':''}>${m}</option>`).join('')}</select></label>
      <label class="row small" style="gap:10px;margin:4px 0 10px"><input type="checkbox" id="sr" ${v.recurring?'checked':''} style="width:20px;height:20px"> Monthly (recurring)</label>
      <label class="f"><span>Status</span><select class="input" id="ss">${[['active','Active'],['unpaid','Unpaid (open payment)'],['cancelled','Cancelled'],['refunded','Refunded']].map(([k, n]) => `<option value="${k}" ${v.status===k?'selected':''}>${n}</option>`).join('')}</select></label>
      <label class="f"><span>Notes (optional)</span><textarea class="input" id="sn" rows="2">${esc(v.notes || '')}</textarea></label>
      <button class="btn primary block" id="sOk">Save</button>
      ${r ? '<button class="btn ghost block" id="sDel" style="border-color:var(--red);color:var(--red)">Delete</button>' : ''}`, (el, close) => {
      const g = id => el.querySelector(id);
      g('#sp').onchange = () => { const k = g('#sp').value; if (PLAN_PRICES[k] && !g('#sa').value) { g('#sa').value = PLAN_PRICES[k]; g('#sr').checked = true; } };
      g('#sOk').onclick = async () => {
        const body = { client: g('#sc').value.trim(), contact: g('#sct').value.trim(), product: g('#sp').value, amount: +g('#sa').value || 0, sale_date: g('#sd').value || todayISO(),
          method: g('#sm').value, recurring: g('#sr').checked, status: g('#ss').value, notes: g('#sn').value.trim() };
        if (!body.client && !body.contact) return toast('Please add the client name');
        try {
          if (r){ await sbFetch(`/rest/v1/sales?id=eq.${r.id}`, { method:'PATCH', headers:{ Prefer:'return=minimal' }, body }); Object.assign(r, body); }
          else { const out = await sbFetch('/rest/v1/sales', { method:'POST', headers:{ Prefer:'return=representation' }, body: { ...body, source: 'manual' } }); rows.unshift(...(out || [])); rows.sort((a, b) => (b.sale_date || '').localeCompare(a.sale_date || '')); }
          close(); toast('Saved'); draw();
        } catch(e) { toast('Could not save: ' + e.message); }
      };
      const d = g('#sDel'); if (d) d.onclick = async () => { if (!confirm(I18N.t('Delete this sale?'))) return;
        try { await sbFetch(`/rest/v1/sales?id=eq.${r.id}`, { method:'DELETE' }); rows = rows.filter(x => x !== r); close(); draw(); } catch(e) { toast('Could not save: ' + e.message); } };
    });
  }
  draw();
}
async function adminFeedbackHTML(box){
  if (!AUTH) { box.innerHTML = `<div class="card sky small">Sign in with your admin account to see the feedback. <button class="btn sm primary" data-auth="in" style="margin-top:8px">Sign in</button></div>`; bindAccount(); return; }
  if (!AUTH.isAdmin) await checkAdmin();
  if (!AUTH.isAdmin) { box.innerHTML = `<div class="card small">This account (${esc(AUTH.user.email)}) is not an admin account.</div>`; return; }
  box.innerHTML = '<p class="muted small">Loading…</p>';
  let rows; try { rows = await sbFetch('/rest/v1/feedback?select=*&order=created_at.desc&limit=500'); } catch(e) { box.innerHTML = `<div class="card small">Could not load feedback: ${esc(e.message)}</div>`; return; }
  let filter = 'open';
  const draw = () => {
    const list = rows.filter(f => filter === 'all' || f.status === filter), open = rows.filter(f => f.status === 'open').length;
    const avgR = rows.filter(f => f.rating).map(f => f.rating), avgRating = avgR.length ? (avgR.reduce((a, b) => a + b, 0) / avgR.length).toFixed(1) : '–';
    box.innerHTML = `<div class="grid2" style="margin-bottom:10px"><div class="card" style="margin:0;text-align:center"><b style="font-size:22px">${open}</b><div class="tiny muted">open</div></div><div class="card" style="margin:0;text-align:center"><b style="font-size:22px">${avgRating} ★</b><div class="tiny muted">average rating (${avgR.length})</div></div></div>
      <div class="seg" id="fbf" style="margin-bottom:12px">${[['open','Open'],['done','Done'],['all','All']].map(([k, l]) => `<button data-f="${k}" class="${filter===k?'on':''}">${l}</button>`).join('')}</div>
      ${list.length ? list.map(f => `<div class="card" style="padding:12px 14px" data-id="${f.id}">
        <div class="row between"><div><b>${esc(f.name || 'Anonymous')}</b>${f.public ? ' <span class="chip green">🌍 Public</span>' : ''} <span class="chip ${f.category==='Problem'?'red':f.category==='Praise'?'green':'set'}">${esc(f.category || '')}</span>${f.role ? ` <span class="chip grey">${esc(f.role)}</span>` : ''}</div><span class="tiny muted">${fmtDate(f.created_at.slice(0,10))}</span></div>
        ${f.rating ? `<div style="color:#E0A33A;margin-top:4px">${'★'.repeat(f.rating)}<span style="color:#D8D0C3">${'★'.repeat(5 - f.rating)}</span></div>` : ''}
        <p class="small" style="margin:6px 0">${esc(f.message)}</p>
        <div class="tiny muted">Screen: ${esc(f.page || '')}${f.user_id ? ' · signed-in user' : ''}</div>
        ${f.reply ? `<div class="flagnote" style="margin-top:8px"><b>Your reply:</b> ${esc(f.reply)}</div>` : ''}
        ${f.user_id ? `<textarea class="input" data-reply rows="2" style="margin-top:8px;font-size:14px" placeholder="Reply (the user sees it in Settings → My feedback)">${esc(f.reply || '')}</textarea>` : ''}
        <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${f.user_id ? '<button class="btn sm primary" data-act="reply">Reply & mark done</button>' : ''}
          <button class="btn sm soft" data-act="toggle">${f.status === 'open' ? 'Mark done' : 'Reopen'}</button><button class="btn sm ${f.public ? 'primary' : 'ghost'}" data-act="pub">${f.public ? '🌍 Shared with the public ✓' : '🌍 Share with the public'}</button><button class="btn sm ghost" data-act="del" style="border-color:var(--red);color:var(--red);padding:8px 12px">Delete</button></div>
      </div>`).join('') : '<div class="card empty"><p class="muted">Nothing here.</p></div>'}`;
    box.querySelector('#fbf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; draw(); };
    box.querySelectorAll('[data-act]').forEach(b => b.onclick = async () => {
      const card = b.closest('[data-id]'), id = +card.dataset.id, f = rows.find(x => x.id === id), act = b.dataset.act;
      try {
        if (act === 'del'){ if (!confirm(I18N.t('Delete this feedback?'))) return; await sbFetch(`/rest/v1/feedback?id=eq.${id}`, { method:'DELETE' }); rows = rows.filter(x => x.id !== id); }
        else if (act === 'pub'){
          if (!f.public && !confirm(I18N.t('Show this feedback at the bottom of the home page, for everyone to see? Only the first name, the profile, the stars and the message are shown.'))) return;
          try { await sbFetch(`/rest/v1/feedback?id=eq.${id}`, { method:'PATCH', headers:{ Prefer:'return=minimal' }, body: { public: !f.public } }); }
          catch(e2) { if (/public|column|schema/i.test(e2.message)) return toast('Run the "public feedback" SQL script in Supabase first'); throw e2; }
          f.public = !f.public; PUBFB = null;
        }
        else { const patch = act === 'reply' ? { reply: card.querySelector('[data-reply]').value.trim() || null, replied_at: new Date().toISOString(), status:'done' } : { status: f.status === 'open' ? 'done' : 'open' };
          await sbFetch(`/rest/v1/feedback?id=eq.${id}`, { method:'PATCH', headers:{ Prefer:'return=minimal' }, body: patch }); Object.assign(f, patch); }
        draw(); toast('Saved');
      } catch(e) { toast('Could not save: ' + e.message); }
    });
  };
  draw();
}
/* Shares sent directly from signed-in families/professionals are imported into the admin area */
async function importCloudShares(){
  if (!AUTH || !AUTH.isAdmin) return 0;
  let rows; try { rows = await sbFetch('/rest/v1/shares?select=*&order=created_at.asc&limit=1000'); } catch(e) { return 0; }
  S.admin = S.admin || { shared:{} }; S.admin.shared = S.admin.shared || {}; S.admin.classes = S.admin.classes || {};
  if (!S.admin.restoredClassKids){  // bring back the group students removed on 30 Nov 2026 (whole-class-only sharing, since cancelled)
    S.undeleted = S.undeleted || []; let r = 0;
    rows.forEach(row => { const x = row.payload || {}, sd = row.sender || x.sender || x.family || {};
      (x.children || []).forEach(c => { if (!c.classId || !S.admin.classes[c.classId] || S.admin.shared[c.id]) return;
        S.admin.shared[c.id] = { receivedAt: row.created_at.slice(0, 10), sentAt: row.created_at, sender: sd, service: row.service || x.service || 'followup', child: c };
        S.deleted = (S.deleted || []).filter(id => id !== 'a:' + c.id); if (!S.undeleted.includes('a:' + c.id)) S.undeleted.push('a:' + c.id); r++; }); });
    S.admin.restoredClassKids = true; save(); if (r) setTimeout(() => toast(r + ' group student' + (r > 1 ? 's' : '') + ' restored'), 400);
  }
  const done = new Set(S.admin.importedShares || []); let n = 0;
  rows.forEach(row => { if (done.has(row.id)) return; const x = row.payload || {}, sd = row.sender || x.sender || x.family || {};
    const rec = { receivedAt: row.created_at.slice(0, 10), sentAt: row.created_at, sender: sd, service: row.service || x.service || 'followup' };
    storeShare(x, rec);
    done.add(row.id); n++; });
  if (n){ S.admin.importedShares = [...done]; save(); }
  return n;
}

/* Report branding for teachers, schools and therapists */
function brandCard(){
  const b = S.brand || {};
  let back = ''; try { back = sessionStorage.getItem('ddp.brandReturn') || ''; } catch(e) {}
  return `<div class="card" id="brandcard" style="${back ? 'box-shadow:0 0 0 3px var(--pink);' : ''}scroll-margin-top:80px"><h3>Your reports</h3><p class="small muted">Add your logo and name. They appear at the top of your PDF reports; the DDP / Dr Suellen Balado credit stays small in the footer.</p>
    <div class="row" style="gap:12px;margin:10px 0 14px">
      <div style="width:110px;height:64px;border:1.5px dashed var(--line);border-radius:12px;display:grid;place-items:center;background:#fff;overflow:hidden">${b.logo ? `<img src="${b.logo}" alt="Logo" style="max-width:100%;max-height:100%;object-fit:contain">` : '<span class="tiny muted">No logo</span>'}</div>
      <div class="stack" style="flex:1"><label class="btn soft sm" style="cursor:pointer">${b.logo ? 'Change logo' : 'Upload logo'}<input type="file" id="blogo" accept="image/*" hidden></label>${b.logo ? '<button class="btn ghost sm" id="bdel" style="padding:7px 12px">Remove</button>' : ''}</div>
    </div>
    <label class="f"><span>School, clinic or practice name</span><input class="input" id="borg" value="${esc(b.org || '')}" placeholder="e.g. Escola Exemplo"></label>
    <label class="f"><span>Name of the person who does the screenings</span><input class="input" id="bname" value="${esc(S.name || '')}" placeholder="e.g. Ana Ribeiro"></label>
    <label class="f"><span>Title / role (optional)</span><input class="input" id="btitle" value="${esc(b.title || '')}" placeholder="e.g. PreK teacher, Neuropsychopedagogue"></label>
    <button class="btn primary block" id="bsave">Save</button></div>`;
}
function bindBrand(){
  const file = $('#blogo'); if (!file) return;
  file.onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      const max = 480, k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      S.brand = { ...(S.brand || {}), logo: cv.toDataURL('image/png') }; URL.revokeObjectURL(url); save(); toast('Logo saved'); route();
    };
    img.onerror = () => toast('This file is not an image');
    img.src = url;
  };
  $('#bdel')?.addEventListener('click', () => { if (S.brand) delete S.brand.logo; save(); route(); });
  $('#bsave').onclick = () => { S.brand = { ...(S.brand || {}), org: $('#borg').value.trim(), title: $('#btitle').value.trim() }; S.name = $('#bname').value.trim(); save();
    let back = ''; try { back = sessionStorage.getItem('ddp.brandReturn') || ''; sessionStorage.removeItem('ddp.brandReturn'); } catch(e) {}
    if (back){ toast('Saved · tap the PDF button again to download'); location.hash = back; } else { toast('Saved'); route(); } };
  let back = ''; try { back = sessionStorage.getItem('ddp.brandReturn') || ''; } catch(e) {}
  if (back) setTimeout(() => $('#brandcard')?.scrollIntoView({ behavior:'smooth', block:'start' }), 200);
}
/* ================= PRINT / PDF ================= */
const brandOn = () => !PRINT_FROM && S.role !== 'family' && S.brand && (S.brand.logo || S.brand.org);
let PRINT_FAMILY = false, PRINT_TAG = '', PRINT_FROM = '';   // report generated from a family account → observational note at the top
function prHead(title, right){
  const b = S.brand || {};
  const tagNote = !PRINT_FAMILY && PRINT_TAG ? `<div style="background:#E8F1FA;color:#355A7C;border-radius:6px;padding:5px 10px;font-size:8.5pt;font-weight:600;margin:-6px 0 10px">${PRINT_TAG}</div>` : '';
  const famNote = PRINT_FAMILY ? `<div style="background:#FFF2D6;color:#7A5200;border-radius:6px;padding:5px 10px;font-size:8.5pt;font-weight:600;margin:-6px 0 10px">${L('Observational screening carried out by a family member', 'Screening de observação realizado pelo familiar', 'Cribado observacional realizado por un familiar')}</div>` : '';
  const left = brandOn()
    ? `<div style="display:flex;align-items:center;gap:10px">${b.logo ? `<img src="${b.logo}" alt="" style="height:48px;max-width:180px;object-fit:contain">` : ''}${b.org ? `<b style="font-size:11pt;color:var(--ink)">${esc(b.org)}</b>` : ''}</div>`
    : `<img src="assets/logo-full.png?v=2" alt="Balado">`;
  return `<div class="pr-head">${left}<div class="r"><b style="color:var(--blue);font-size:10pt">${esc(title)}</b><br>${right}</div></div>${famNote}${tagNote}`;
}
function prBars(a0, sc){
  const a = loc(a0);
  return `<div class="pr-avoid" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-weight:700;color:var(--blue);font-size:10pt;margin-bottom:4px"><span>${a.name}</span><span>${r1(avg(sc))} · ${status(avg(sc)).t}</span></div>
   ${a.strands.map((s, i) => `<div style="display:flex;align-items:center;gap:8px;font-size:8.5pt;margin:3px 0"><span style="flex:0 0 52%">${esc(s)}</span><span style="flex:1;height:8px;background:#EEE8DE;border-radius:4px;position:relative"><i style="display:block;height:100%;width:${sc[i]/4*100}%;background:${barColor(sc[i])};border-radius:4px"></i><i style="position:absolute;left:75%;top:-2px;bottom:-2px;width:1.5px;background:#24384B;opacity:.5"></i></span><span style="flex:0 0 ${PL !== 'en' ? 118 : 88}px;text-align:right;white-space:nowrap">${sc[i]} · ${lv(sc[i]-1)}</span></div>`).join('')}</div>`;
}
const preparedBy = () => { if (PRINT_FROM) return `${L('Assessed by', 'Avaliação realizada por', 'Evaluación realizada por')} ${esc(PRINT_FROM)}.`; const b = S.brand || {}; const who = [S.name, b.title, brandOn() ? b.org : ''].filter(Boolean).map(esc).join(', '); return who ? `${L('Assessed by', 'Avaliação realizada por', 'Evaluación realizada por')} ${who}.` : ''; };
const prFoot = () => `<div class="pr-foot" style="display:flex;gap:10px;align-items:center">
  <img src="assets/logo-mark.png" alt="Balado" style="height:22px;flex:0 0 auto">
  <div>${preparedBy() ? `<b style="color:var(--ink)">${preparedBy()}</b> ` : ''}${L('Developmental screening, not a clinical diagnosis. Recommendations support planning; the final decision belongs to the professional.', 'Triagem do desenvolvimento, não é um diagnóstico clínico. As recomendações apoiam o planejamento; a decisão final é do profissional.', 'Cribado del desarrollo, no es un diagnóstico clínico. Las recomendaciones apoyan la planificación; la decisión final corresponde al profesional.')}<br>
  <span style="color:var(--blue)">DDP Screening · Development Driven Planning — ${L('methodology, rubrics and materials', 'metodologia, rubricas e materiais', 'metodología, rúbricas y materiales')} © Dr Suellen Balado · Balado Neuro Education · baladoneuroeducation.com.br</span></div></div>`;
const doPrint = html => realPrint(html);
function realPrint(html){
  $('#print').innerHTML = html;
  const imgs = [...$('#print').querySelectorAll('img')];
  Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))).then(() => setTimeout(() => window.print(), 120));
}
function prAgeNote(c){
  const k = c.classId && klass(c.classId) ? klass(c.classId) : { set: c.set };
  const f = ageFit(c, k); if (!f) return '';
  const m = ageMonths(c.dob), fit = SET[suggestSet(m)].name, col = FIT_COL[f], nm = esc(c.name.split(' ')[0]);
  const grp = k.name ? L(`the group ${esc(k.name)} (${SET[k.set].name} set)`, `do grupo ${esc(k.name)} (conjunto ${SET[k.set].name})`, `del grupo ${esc(k.name)} (conjunto ${SET[k.set].name})`, `du groupe ${esc(k.name)} (grille ${SET[k.set].name})`) : L(`the ${SET[k.set].name} set`, `do conjunto ${SET[k.set].name}`, `del conjunto ${SET[k.set].name}`, `de la grille ${SET[k.set].name}`);
  const txt = L(
    `<b style="color:${col}">Age note: ${f < 0 ? 'younger' : 'older'} than the group.</b> At ${m} months, ${nm} is ${f < 0 ? 'below' : 'above'} the age range of ${grp}, ${setRange(k.set)}; the age fits the <b>${fit}</b> set. Results were rated with the ${SET[k.set].name} rubrics; the expected level for age (${lv(expectedScore(k.set, m)-1)}) takes this into account.`,
    `<b style="color:${col}">Observação de idade: ${f < 0 ? 'mais nova' : 'mais velha'} que o grupo.</b> Aos ${m} meses, ${nm} está ${f < 0 ? 'abaixo' : 'acima'} da faixa etária ${grp}, ${setRange(k.set)}; a idade corresponde ao conjunto <b>${fit}</b>. Os resultados foram avaliados com as rubricas ${SET[k.set].name}; o nível esperado para a idade (${lv(expectedScore(k.set, m)-1)}) leva isso em conta.`, `<b style="color:${col}">Nota sobre la edad: ${f < 0 ? 'menor' : 'mayor'} que el grupo.</b> Con ${m} meses, ${nm} está ${f < 0 ? 'por debajo' : 'por encima'} del rango de edad ${grp}, ${setRange(k.set)}; la edad corresponde al conjunto <b>${fit}</b>. Los resultados se valoraron con las rúbricas ${SET[k.set].name}; el nivel esperado para la edad (${lv(expectedScore(k.set, m)-1)}) lo tiene en cuenta.`, `<b style="color:${col}">Remarque sur l’âge : ${f < 0 ? 'plus jeune' : 'plus âgé(e)'} que le groupe.</b> À ${m} mois, ${nm} est ${f < 0 ? 'en dessous' : 'au-dessus'} de la tranche d’âge ${grp}, ${setRange(k.set)} ; l’âge correspond à la grille <b>${fit}</b>. Les résultats ont été notés avec les grilles ${SET[k.set].name} ; le niveau attendu pour l’âge (${lv(expectedScore(k.set, m)-1)}) en tient compte.`);
  return `<div class="pr-avoid" style="display:flex;gap:8px;align-items:flex-start;border:1.5px solid ${col};border-radius:8px;padding:8px 10px;font-size:9pt;margin:-4px 0 12px">
    <span style="flex:0 0 11px;height:11px;border-radius:50%;background:${col};margin-top:3px"></span><div>${txt}</div></div>`;
}
const colourKey = () => `${L('Colours', 'Cores', 'Colores')}: <b style="color:#C8445F">0–1.9</b> · <b style="color:#B07A10">2–2.9</b> · <b style="color:#2F7D5B">3–3.9</b> · <b style="color:#3A6FB0">4</b>`;
const areaList = (vals) => AREAS.map(a => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding:4px 0"><span>${loc(a).short}</span><b style="color:${barColor(vals[a.id])}">${r1(vals[a.id])}</b></div>`).join('');
/* Progress history (printed report): every update of the child's profile, session assessments (partial) and full re-screenings */
const HIST_COL = ['#355A7C', '#B8506A', '#2F7D5B', '#C08A1A', '#7B5EA7', '#3A9BB0'];
function historySteps(c, uptoTs){
  const recs = (c.records || []).filter(r => uptoTs == null || r.ts <= uptoTs).filter(r => Object.values(r.scores || {}).some(s => s.some(Boolean)))
    .slice().sort((a, b) => a.date.localeCompare(b.date) || a.ts - b.ts);
  let prev = { scores: {} };
  return recs.map((r, i) => {
    const p = profile(c, r.ts), cov = AREAS.filter(a => (r.scores[a.id] || []).some(Boolean));
    const vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)])), before = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(prev, a.id)]));
    const ups = [], downs = [];
    cov.forEach(a => (p.scores[a.id] || []).forEach((y, k) => { const x = (prev.scores[a.id] || [])[k]; if (x && y > x) ups.push({ a, s: a.strands[k], x, y }); if (x && y < x) downs.push({ a, s: a.strands[k], x, y }); }));
    const kind = r.kind === 'session' ? L('Session assessment (partial)', 'Avaliação de sessão (parcial)', 'Evaluación de sesión (parcial)', 'Évaluation de séance (partielle)')
      : r.kind === 'class' ? L('Group questionnaire', 'Questionário do grupo', 'Cuestionario del grupo', 'Questionnaire du groupe')
      : cov.length === AREAS.length ? (i ? L('Full re-screening', 'Reavaliação completa', 'Reevaluación completa', 'Réévaluation complète') : L('Initial screening', 'Triagem inicial', 'Cribado inicial', 'Dépistage initial'))
      : L('Partial screening', 'Triagem parcial', 'Cribado parcial', 'Dépistage partiel');
    prev = p; return { r, i, kind, cov, vals, before, ups, downs, age: r.age != null ? r.age : ageMonths(c.dob, r.date) };
  });
}
function prHistoryChart(steps){
  const W = 680, H = 230, x0 = 44, x1 = W - 40, y0 = 14, y1 = H - 34, n = steps.length;
  const X = i => n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (n - 1), Y = v => y1 - (y1 - y0) * v / 4;
  let g = [1, 2, 3, 4].map(v => `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === GOAL ? '#B8506A' : '#E3DBCF'}" ${v === GOAL ? 'stroke-dasharray="5 4"' : ''}/><text x="${x0 - 8}" y="${Y(v) + 4}" font-size="10" text-anchor="end" fill="#7A8794">${v}</text>`).join('');
  const every = Math.ceil(n / 9);
  steps.forEach((s, i) => { if (i % every === 0 || i === n - 1) g += `<text x="${X(i)}" y="${H - 16}" font-size="9" text-anchor="middle" fill="#7A8794">${esc(fmtDate(s.r.date))}</text>`;
    g += `<text x="${X(i)}" y="${H - 4}" font-size="9" text-anchor="middle" fill="${s.r.kind === 'session' ? '#B8506A' : '#355A7C'}">${s.r.kind === 'session' ? '◆' : '●'}</text>`; });
  AREAS.forEach((a, k) => { const pts = steps.map((s, i) => s.vals[a.id] != null ? [X(i), Y(s.vals[a.id])] : null).filter(Boolean); if (!pts.length) return;
    g += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${HIST_COL[k]}" stroke-width="2.2" stroke-linejoin="round"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${HIST_COL[k]}"/>`).join(''); });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" font-family="Montserrat,sans-serif">${g}</svg>
    <div style="display:flex;flex-wrap:wrap;gap:4px 12px;font-size:8pt;margin:2px 0 4px">${AREAS.map((a, k) => `<span><i style="display:inline-block;width:14px;height:3px;background:${HIST_COL[k]};vertical-align:middle;margin-right:4px"></i>${loc(a).short}</span>`).join('')}
      <span style="color:var(--mute)">● ${L('screening', 'triagem', 'cribado', 'dépistage')} · <span style="color:#B8506A">◆</span> ${L('session assessment', 'avaliação de sessão', 'evaluación de sesión', 'évaluation de séance')} · <span style="color:#B8506A">- - -</span> ${L('goal', 'meta', 'meta', 'objectif')}</span></div>`;
}
function prHistory(c, uptoTs){
  const steps = historySteps(c, uptoTs); if (steps.length < 2) return '';
  const cell = (s, a) => { const v = s.vals[a.id], b = s.before[a.id], inRec = s.cov.includes(a);
    const d = inRec && v != null && b != null ? Math.round((v - b) * 10) / 10 : null;
    return `<td style="text-align:center;${inRec ? 'background:#F3EEE6;' : 'color:var(--mute);'}"><b style="color:${inRec ? barColor(v) : 'inherit'}">${r1(v)}</b>${d ? `<div style="font-size:7pt;font-weight:700;color:${deltaCol(d)}">${deltaTxt(d)}</div>` : ''}</td>`; };
  const changed = steps.filter(s => s.i && (s.ups.length || s.downs.length));
  return `<section class="pr-page">${prHead(L('Progress history', 'Histórico de progresso', 'Historial de progreso', 'Historique des progrès'), esc(c.name))}
    <div style="font-size:9.5pt;color:var(--mute);margin-bottom:6px">${steps.length} ${L('updates of the profile', 'atualizações do perfil', 'actualizaciones del perfil', 'mises à jour du profil')} · ${fmtDate(steps[0].r.date)} → ${fmtDate(steps[steps.length - 1].r.date)}. ${L('Session assessments update only the area assessed; a full re-screening updates all six.', 'As avaliações de sessão atualizam só a área avaliada; a reavaliação completa atualiza as seis.', 'Las evaluaciones de sesión actualizan solo el área evaluada; la reevaluación completa actualiza las seis.', 'Les évaluations de séance ne mettent à jour que le domaine évalué ; la réévaluation complète met à jour les six.')}</div>
    <div class="pr-avoid">${prHistoryChart(steps)}</div>
    <table class="pr-table" style="margin-top:8px;font-size:8.3pt"><tr><th>${L('Date', 'Data', 'Fecha', 'Date')}</th><th>${L('Assessment', 'Avaliação', 'Evaluación', 'Évaluation')}</th>${AREAS.map(a => `<th style="text-align:center">${loc(a).short}</th>`).join('')}</tr>
      ${steps.map(s => `<tr class="pr-avoid"><td style="white-space:nowrap">${fmtDate(s.r.date)}<div style="font-size:7pt;color:var(--mute)">${ageLabel(s.age)}</div></td><td>${s.kind}</td>${AREAS.map(a => cell(s, a)).join('')}</tr>`).join('')}</table>
    <div style="font-size:7.5pt;color:var(--mute);margin-top:4px">${L('Shaded: areas assessed on that date. Arrows: change in the area average since the previous update.', 'Sombreado: áreas avaliadas naquela data. Setas: mudança na média da área desde a atualização anterior.', 'Sombreado: áreas evaluadas en esa fecha. Flechas: cambio en el promedio del área desde la actualización anterior.', 'Grisé : domaines évalués à cette date. Flèches : évolution de la moyenne du domaine depuis la mise à jour précédente.')}</div>
    ${changed.length ? `<div style="margin-top:12px;font-size:10pt;font-weight:700;color:var(--blue)">${L('Strands that changed at each update', 'Strands que mudaram em cada atualização', 'Subáreas que cambiaron en cada actualización', 'Sous-domaines modifiés à chaque mise à jour')}</div>
      ${changed.map(s => `<div class="pr-avoid" style="font-size:8.5pt;border-bottom:1px solid var(--line);padding:5px 0"><b>${fmtDate(s.r.date)}</b> · ${s.kind} · ${s.cov.map(a => loc(a).short).join(', ')}
        <ul style="margin:3px 0 0;padding-left:4px;list-style:none">${s.ups.map(u => `<li><span style="color:var(--green);font-weight:700">▲</span> ${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x - 1)} → ${lv(u.y - 1)}</li>`).join('')}${s.downs.map(u => `<li><span style="color:var(--red);font-weight:700">▼</span> ${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x - 1)} → ${lv(u.y - 1)}</li>`).join('')}</ul></div>`).join('')}` : ''}
    ${prFoot()}</section>`;
}
/* On-screen progress history (same data as the printed "Progress history" page) */
function viewChildProgress(id){
  const c = S.children.find(x => x.id === id); if (!c) return location.hash = '#/children';
  topbar({ back:'#/child/' + c.id, title:'Progress history', sub: c.name });
  const old = PL, oldP = PRINTING; PL = I18N.lang || 'en'; PRINTING = true; let html;
  try {
    const steps = historySteps(c);
    html = steps.length < 2 ? `<div class="card empty"><p class="muted">${L('The progress history appears after the second assessment (a session assessment or a re-screening).', 'O histórico de progresso aparece a partir da segunda avaliação (avaliação de sessão ou reavaliação).', 'El historial de progreso aparece a partir de la segunda evaluación (evaluación de sesión o reevaluación).', 'L’historique des progrès apparaît à partir de la deuxième évaluation (évaluation de séance ou réévaluation).')}</p></div>`
    : `<div class="card"><div class="eyebrow">${esc(c.name)}</div><div class="small muted" style="margin:4px 0 6px">${steps.length} ${L('updates', 'atualizações', 'actualizaciones', 'mises à jour')} · ${fmtDate(steps[0].r.date)} → ${fmtDate(steps[steps.length - 1].r.date)}</div>
        ${prHistoryChart(steps)}<p class="tiny muted" style="margin:6px 0 0">${L('Session assessments update only the area assessed; a full re-screening updates all six.', 'As avaliações de sessão atualizam só a área avaliada; a reavaliação completa atualiza as seis.', 'Las evaluaciones de sesión actualizan solo el área evaluada; la reevaluación completa actualiza las seis.', 'Les évaluations de séance ne mettent à jour que le domaine évalué ; la réévaluation complète met à jour les six.')}</p></div>
      <div class="section-head"><h2>${L('Every update', 'Todas as atualizações', 'Todas las actualizaciones', 'Toutes les mises à jour')}</h2></div>
      ${steps.slice().reverse().map(s => { const n = s.ups.length + s.downs.length;
        return `<div class="card" style="border-left:4px solid ${s.r.kind === 'session' ? 'var(--pink)' : 'var(--blue)'}"><div class="row between" style="align-items:flex-start"><div><b>${fmtDate(s.r.date)}</b><div class="tiny muted">${s.kind} · ${ageLabel(s.age)}</div></div></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${s.cov.map(a => { const v = s.vals[a.id], b = s.before[a.id], d = v != null && b != null ? Math.round((v - b) * 10) / 10 : null;
            return `<span class="chip" style="gap:4px">${loc(a).short} <b style="color:${barColor(v)}">${r1(v)}</b>${s.i && d != null ? `<b style="color:${deltaCol(d)};font-size:11px">${deltaTxt(d)}</b>` : ''}</span>`; }).join('')}</div>
          ${s.i && n ? `<details class="acc" style="margin-top:6px"><summary class="row between" style="padding:6px 0"><b class="small">${n} ${L('strands changed', 'strands mudaram', 'subáreas cambiaron', 'sous-domaines modifiés')}</b><span class="chev">${svg('chevron', 16)}</span></summary>
            ${s.ups.map(u => `<div class="tiny" style="padding:4px 0;border-top:1px solid var(--line)"><b style="color:var(--green)">▲</b> ${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x - 1)} → ${lv(u.y - 1)}</div>`).join('')}
            ${s.downs.map(u => `<div class="tiny" style="padding:4px 0;border-top:1px solid var(--line)"><b style="color:var(--red)">▼</b> ${esc(trStrand(u.a, u.s))} (${loc(u.a).short}): ${lv(u.x - 1)} → ${lv(u.y - 1)}</div>`).join('')}</details>` : ''}</div>`; }).join('')}`;
  } finally { PL = old; PRINTING = oldP; }
  render(`<div data-noi18n>${html}</div>
    <button class="btn primary block" id="pgPdf">${svg('print', 18)} Full PDF report</button>
    <a class="btn ghost block" href="#/child/${c.id}/report" style="margin-top:10px">View report</a>`, { tab:'#/children' });
  $('#pgPdf').onclick = () => printChild(c);
}
function _printChild(c, ts){
  const rec = ts != null ? (c.records||[]).find(r => r.ts === ts) : null;
  const p = profile(c, ts), m = rec ? rec.age : ageMonths(c.dob), exp = expectedScore(rec ? rec.set : c.set, m), pr = progressOf(c, ts);
  const vals = Object.fromEntries(AREAS.map(a => [a.id, areaAvg(p, a.id)]));
  const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL), adv = AREAS.filter(a => isAdv(vals[a.id]));
  const mk = markers(c);
  const right = rec ? `${L('Screening of', 'Avaliação de', 'Evaluación de')} ${fmtDate(rec.date)} · ${L('issued', 'emitido em', 'emitido el')} ${fmtDate(todayISO())}` : `${L('Issued', 'Emitido em', 'Emitido el')} ${fmtDate(todayISO())}`;
  realPrint(`
  <section class="pr-page">${prHead(L('Development Screening Report', 'Relatório de Triagem do Desenvolvimento', 'Informe de Cribado del Desarrollo'), right)}
    <div style="font-family:'Playfair Display',serif;font-size:24pt;color:var(--blue);line-height:1.1;margin:6px 0">${esc(c.name)}</div>
    <div style="font-size:9pt;color:var(--mute);margin-bottom:12px">${L(FULL_NAME, 'Development Driven Planning — Triagem do Desenvolvimento, por Dr Suellen Balado', 'Development Driven Planning — Cribado del Desarrollo, por Dr Suellen Balado')}</div>
    <table class="pr-table" style="margin-bottom:12px"><tr><th>${L('Date of birth', 'Data de nascimento', 'Fecha de nacimiento')}</th><th>${L('Age', 'Idade', 'Edad')}</th><th>${L('Rubric set', 'Conjunto de rubricas', 'Conjunto de rúbricas')}</th><th>${L('Expected for age', 'Esperado para a idade', 'Esperado para la edad')}</th><th>${L('Last update', 'Última atualização', 'Última actualización')}</th></tr>
      <tr><td>${fmtDate(c.dob)}</td><td>${ageLabel(m)}</td><td>${SET[rec ? rec.set : c.set].name}</td><td>${lv(exp-1)} (${exp})</td><td>${fmtDate(rec ? rec.date : lastDate(c))}</td></tr></table>
    ${prAgeNote(c)}
    <div style="display:flex;gap:16px;align-items:center"><div style="flex:0 0 58%">${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}</div>
      <div style="flex:1;font-size:9pt">${areaList(vals)}
      <div style="margin-top:8px;color:var(--mute);font-size:8pt">${L('Solid: child (average per area). Dashed: goal, Proficient (3).', 'Linha contínua: criança (média por área). Tracejado: meta, Proficiente (3).', 'Línea continua: niño/a (media por área). Discontinua: meta, Competente (3).')}<br>${colourKey()}</div></div></div>
    <div style="background:var(--pink-2);border-radius:8px;padding:10px 12px;font-size:9.5pt;margin-top:10px"><b>${L('Summary.', 'Resumo.', 'Resumen.')}</b> ${need.length
      ? L(`Areas below the goal: <b>${need.map(a => loc(a).name).join(', ')}</b>. These are the priorities for planning.`, `Áreas abaixo da meta: <b>${need.map(a => loc(a).name).join(', ')}</b>. Estas são as prioridades para o planejamento.`, `Áreas por debajo de la meta: <b>${need.map(a => loc(a).name).join(', ')}</b>. Son las prioridades para la planificación.`, `Domaines en dessous de l’objectif : <b>${need.map(a => loc(a).name).join(', ')}</b>. Ce sont les priorités de la planification.`)
      : L('No area is below the goal (Proficient).', 'Nenhuma área está abaixo da meta (Proficiente).', 'Ninguna área está por debajo de la meta (Competente).')} ${adv.length ? L(`Areas at Advanced (4), which call for differentiation: ${adv.map(a => loc(a).name).join(', ')}.`, `Áreas no nível Avançado (4), que pedem diferenciação: ${adv.map(a => loc(a).name).join(', ')}.`, `Áreas en nivel Avanzado (4), que requieren diferenciación: ${adv.map(a => loc(a).name).join(', ')}.`, `Domaines au niveau Avancé (4), qui demandent une différenciation : ${adv.map(a => loc(a).name).join(', ')}.`) : ''}</div>
    ${prFoot()}
  </section>
  ${prProgress(pr, L('Progress', 'Progresso', 'Progreso'), esc(c.name))}
  ${prHistory(c, ts)}
  <section class="pr-page">${prHead(L('Results by strand', 'Resultados por strand', 'Resultados por subárea'), esc(c.name))}
    ${AREAS.filter(a => p.scores[a.id]).map(a => prBars(a, p.scores[a.id])).join('')}
    ${mk.length ? `<div class="pr-avoid" style="font-size:9pt;margin-top:8px"><b>${L('Special markers (compared with the group)', 'Marcadores especiais (em comparação com o grupo)', 'Marcadores especiales (en comparación con el grupo)')}</b>${mk.map(x => `<div>${x.type === 'below' ? L('⚠️ Below the group, but adequate for age', '⚠️ Abaixo do grupo, mas adequado para a idade', '⚠️ Por debajo del grupo, pero adecuado para la edad') : L('⭐ Above the group, but adequate for age', '⭐ Acima do grupo, mas adequado para a idade', '⭐ Por encima del grupo, pero adecuado para la edad')}: ${esc(trStrand(x.area, x.strand))} (${loc(x.area).short})</div>`).join('')}</div>` : ''}
    ${prFoot()}
  </section>
  <section class="pr-page">${prHead(L('Intervention recommendation', 'Recomendação de intervenção', 'Recomendación de intervención'), esc(c.name))}
    ${prIntervention(need, vals)}
    <div style="display:flex;gap:30px;margin-top:40px;font-size:9pt"><div style="flex:1;border-top:1px solid #24384B;padding-top:4px">${esc(S.name || L('Professional', 'Profissional', 'Profesional'))}<br><span style="color:var(--mute)">${L('Signature and date', 'Assinatura e data', 'Firma y fecha')}</span></div><div style="flex:1;border-top:1px solid #24384B;padding-top:4px">${L('Parent / guardian', 'Responsável', 'Padre, madre o tutor/a')}<br><span style="color:var(--mute)">${L('Signature and date', 'Assinatura e data', 'Firma y fecha')}</span></div></div>
    ${prFoot()}
  </section>`);
}
function _printClass(k){
  const cp = classProfile(k);
  const vals = Object.fromEntries(AREAS.map(a => [a.id, cp.scores[a.id] ? avg(cp.scores[a.id]) : null]));
  const need = AREAS.filter(a => vals[a.id] != null && vals[a.id] < GOAL);
  const nY = cp.kids.filter(c => ageFit(c, k) < 0).length, nO = cp.kids.filter(c => ageFit(c, k) > 0).length;
  realPrint(`
  <section class="pr-page">${prHead(L('Group Screening Report', 'Relatório de Triagem do Grupo', 'Informe de Cribado del Grupo'), `${L('Issued', 'Emitido em', 'Emitido el')} ${fmtDate(todayISO())}`)}
    <div style="font-family:'Playfair Display',serif;font-size:24pt;color:var(--blue)">${esc(k.name)}</div>
    <div style="font-size:9pt;color:var(--mute);margin-bottom:10px">${L(`${SET[k.set].name} set · ${cp.n} students · group level = majority (mode) per strand`, `Conjunto ${SET[k.set].name} · ${cp.n} alunos · nível do grupo = maioria (moda) por strand`, `Conjunto ${SET[k.set].name} · ${cp.n} alumnos · nivel del grupo = mayoría (moda) por subárea`, `Grille ${SET[k.set].name} · ${cp.n} élèves · niveau du groupe = majorité (mode) par sous-domaine`)}</div>
    <div style="display:flex;gap:16px;align-items:center"><div style="flex:0 0 58%">${radar([{ values: vals, color:'#355A7C' }, { values: Object.fromEntries(AREAS.map(a => [a.id, GOAL])), color:'#B8506A', dashed:true }])}</div>
    <div style="flex:1;font-size:9pt">${areaList(vals)}<div style="margin-top:8px;color:var(--mute);font-size:8pt">${colourKey()}</div></div></div>
    <div style="background:var(--pink-2);border-radius:8px;padding:10px 12px;font-size:9.5pt;margin-top:10px"><b>${L('Group priorities.', 'Prioridades do grupo.', 'Prioridades del grupo.')}</b> ${need.length ? need.map(a => loc(a).name).join(', ') + L('. See the intervention recommendation.', '. Veja a recomendação de intervenção.', '. Consulta la recomendación de intervención.') : L('No area below the goal for the group.', 'Nenhuma área abaixo da meta para o grupo.', 'Ninguna área por debajo de la meta para el grupo.')}</div>
    ${prFoot()}
  </section>
  ${prProgress(classProgress(k), L('Group progress', 'Progresso do grupo', 'Progreso del grupo'), esc(k.name))}
  <section class="pr-page">${prHead(L('Intervention recommendation', 'Recomendação de intervenção', 'Recomendación de intervención'), esc(k.name))}${prIntervention(need, vals)}${prFoot()}</section>
  <section class="pr-page">${prHead(L('Group results by strand', 'Resultados do grupo por strand', 'Resultados del grupo por subárea'), esc(k.name))}${AREAS.filter(a => cp.scores[a.id]).map(a => prBars(a, cp.scores[a.id])).join('')}${prFoot()}</section>
  <section class="pr-page">${prHead(L('Students and flags', 'Alunos e sinalizações', 'Alumnos y señales'), esc(k.name))}
    <table class="pr-table"><tr><th>${L('Student', 'Aluno', 'Alumno/a')}</th><th>${L('Age', 'Idade', 'Edad')}</th>${AREAS.map(a => `<th>${loc(a).short}</th>`).join('')}<th>${L('Markers', 'Marcadores', 'Marcadores')}</th></tr>
    ${cp.kids.sort((a, b) => a.name.localeCompare(b.name)).map(c => { const p = profile(c), mk = markers(c), f = ageFit(c, k);
      return `<tr><td>${f ? `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${FIT_COL[f]};margin-right:4px"></span>` : ''}${esc(c.name)}</td><td style="white-space:nowrap">${ageMonths(c.dob)}m${f ? `<div style="color:${FIT_COL[f]};font-weight:600;font-size:7.5pt">${f < 0 ? L('younger', 'mais nova', 'menor') : L('older', 'mais velha', 'mayor')}: ${SET[suggestSet(ageMonths(c.dob))].name}</div>` : ''}</td>${AREAS.map(a => { const v = p.scores[a.id] ? avg(p.scores[a.id]) : null; return `<td style="color:${barColor(v)};font-weight:700">${r1(v)}</td>`; }).join('')}<td>${mk.filter(x => x.type==='below').length ? '⚠️' + mk.filter(x => x.type==='below').length + ' ' : ''}${mk.filter(x => x.type==='above').length ? '⭐' + mk.filter(x => x.type==='above').length : ''}</td></tr>`; }).join('')}</table>
    <div style="font-size:8pt;color:var(--mute);margin-top:6px">${L('Scores: red 0–1.9 (needs intervention) · yellow 2–2.9 (needs support) · green 3–3.9 (on target) · blue 4 (advanced). ⚠️ below the group but adequate for age · ⭐ above the group but adequate for age (number of strands).', 'Pontuações: vermelho 0–1.9 (precisa de intervenção) · amarelo 2–2.9 (precisa de apoio) · verde 3–3.9 (dentro do esperado) · azul 4 (avançado). ⚠️ abaixo do grupo, mas adequado para a idade · ⭐ acima do grupo, mas adequado para a idade (número de strands).', 'Puntuaciones: rojo 0–1,9 (necesita intervención) · amarillo 2–2,9 (necesita apoyo) · verde 3–3,9 (dentro de lo esperado) · azul 4 (avanzado). ⚠️ por debajo del grupo, pero adecuado para la edad · ⭐ por encima del grupo, pero adecuado para la edad (número de subáreas).')}</div>
    ${nY || nO ? `<div style="font-size:8pt;margin-top:6px"><b>${L(`Age vs. the ${SET[k.set].name} set (${setRange(k.set)}):`, `Idade em relação ao conjunto ${SET[k.set].name} (${setRange(k.set)}):`, `Edad en relación con el conjunto ${SET[k.set].name} (${setRange(k.set)}):`, `Âge par rapport à la grille ${SET[k.set].name} (${setRange(k.set)}) :`)}</b> <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${FIT_COL[-1]}"></span> ${L('younger than the group', 'mais novos que o grupo', 'menores que el grupo')} (${nY}) · <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${FIT_COL[1]}"></span> ${L('older than the group', 'mais velhos que o grupo', 'mayores que el grupo')} (${nO}). ${L("The set named is the one that fits the child's age.", 'O conjunto indicado é o que corresponde à idade da criança.', 'El conjunto indicado es el que corresponde a la edad del niño o niña.')}</div>` : ''}
    ${prFoot()}
  </section>`);
}
/* Download pop-up: report language (+ logo question for professionals without branding) */
function choosePrint(run){
  const askBrand = (S.role === 'teacher' || S.role === 'therapist') && !brandOn() && !S.brandAskOff;
  let lang = S.printLang || I18N.lang || 'en';
  sheet(`<div style="text-align:center;font-size:34px;margin:4px 0">📄</div>
    <h2 style="text-align:center">Download the report</h2>
    <div class="f"><span class="small" style="font-weight:600;color:var(--mute)">Report language</span>
      <div class="seg" id="plang" style="margin-top:6px;display:grid;grid-template-columns:1fr 1fr"><button data-l="en" class="${lang==='en'?'on':''}">English</button><button data-l="pt" class="${lang==='pt'?'on':''}">Português (Brasil)</button><button data-l="es" class="${lang==='es'?'on':''}">Español (España)</button><button data-l="fr" class="${lang==='fr'?'on':''}">Français (France)</button></div></div>
    ${askBrand ? `<div class="card flat" style="padding:12px 14px;margin:4px 0 12px"><b class="small">🎨 Would you like to customise your report logo?</b>
      <p class="tiny muted" style="margin:4px 0 8px">Add your school or clinic logo and the name of the person who did the screening.</p>
      <button class="btn soft sm" id="by">Customise my report</button>
      <label class="row tiny muted" style="gap:8px;margin-top:8px"><input type="checkbox" id="boff" style="width:16px;height:16px"> Don't ask me again</label></div>` : ''}
    <button class="btn primary block" id="pgo">${svg('print', 18)} Download PDF</button>`, (el, close) => {
    const need = () => { if (lang !== 'en' && lang !== 'pt' && lang !== 'es') I18N.load(lang); };
    need();
    el.querySelector('#plang').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; need(); el.querySelectorAll('#plang button').forEach(x => x.classList.toggle('on', x === b)); };
    const off = () => { const cb = el.querySelector('#boff'); if (cb && cb.checked){ S.brandAskOff = true; } };
    el.querySelector('#by')?.addEventListener('click', () => { off(); S.printLang = lang; save(); close(); try { sessionStorage.setItem('ddp.brandReturn', location.hash); } catch(e) {} location.hash = '#/settings'; });
    el.querySelector('#pgo').onclick = async () => { off(); if (S.printLang !== lang || S.brandAskOff){ S.printLang = lang; save(); } close();
      if (lang === 'fr') await I18N.load('fr');
      PL = lang; PRINTING = true; try { run(); } finally { setTimeout(() => { PL = 'en'; PRINTING = false; }, 0); } };
  });
}
const printChild = (c, ts, fromFamily) => choosePrint(() => { PRINT_FAMILY = fromFamily != null ? fromFamily : S.role === 'family';
  PRINT_TAG = c.viewRole && c.viewRole !== 'family' ? (c.viewRole === 'teacher' ? L('Teacher report', 'Relatório do professor', 'Informe del docente', 'Rapport de l’enseignant') : L('Professional report', 'Relatório profissional', 'Informe profesional', 'Rapport professionnel')) + (c.viewFrom ? ' · ' + L('shared by', 'compartilhado por', 'compartido por', 'partagé par') + ' ' + esc(c.viewFrom) : '') : '';
  PRINT_FROM = c.viewFrom || '';
  try { _printChild(c, ts); } finally { PRINT_FAMILY = false; PRINT_TAG = ''; PRINT_FROM = ''; } });
const printClass = k => choosePrint(() => _printClass(k));
/* ---------- Updates ----------
   APP_VERSION must match version.json. When a newer version is published, the app reloads itself once
   (never in the middle of a questionnaire). MIGRATIONS run once on each device, in order, to update saved data. */
const APP_VERSION = '20261205.163545';
const MIGRATIONS = [
  { v: 2, note: 'New age markers per level; children moved to the set for their age', run(){
    let moved = 0;
    S.children.forEach(c => { if (!c.classId || !klass(c.classId)){ const s = suggestSet(ageMonths(c.dob)); if (c.set !== s){ c.set = s; moved++; } } });
    S.classes.forEach(k => {
      const kids = S.children.filter(c => c.classId === k.id); if (!kids.length) return;
      const cnt = {}; kids.forEach(c => { const s = suggestSet(ageMonths(c.dob)); cnt[s] = (cnt[s]||0) + 1; });
      const best = D.sets.map(x => x.id).filter(id => cnt[id]).sort((x, y) => cnt[y] - cnt[x])[0];
      if (best && best !== k.set) k.set = best;
      kids.forEach(c => { if (c.set !== k.set){ c.set = k.set; moved++; } });
    });
    return moved ? `${moved} child${moved===1?'':'ren'} moved to the set for their age` : '';
  } },
  { v: 3, note: 'Pre-Nursery set added: children under 36 months move from Nursery to Pre-Nursery', run(){
    let moved = 0;
    S.children.forEach(c => { if ((!c.classId || !klass(c.classId)) && c.set === 'nursery' && suggestSet(ageMonths(c.dob)) === 'prenursery'){ c.set = 'prenursery'; moved++; } });
    S.classes.forEach(k => {
      if (k.set !== 'nursery') return;
      const kids = S.children.filter(c => c.classId === k.id); if (!kids.length) return;
      const young = kids.filter(c => suggestSet(ageMonths(c.dob)) === 'prenursery').length;
      if (young > kids.length / 2){ k.set = 'prenursery'; kids.forEach(c => { c.set = 'prenursery'; moved++; }); }
    });
    return moved ? `${moved} child${moved===1?'':'ren'} moved to the new Pre-Nursery set` : '';
  } }
];
const DATA_VERSION = MIGRATIONS.length ? MIGRATIONS[MIGRATIONS.length - 1].v : 1;
function runMigrations(){
  let v = S.dataVersion || S.markersVersion || 1; const msgs = [];
  MIGRATIONS.filter(m => m.v > v).forEach(m => { try { const msg = m.run(); if (msg) msgs.push(msg); } catch(e){ console.error('Migration', m.v, e); } v = m.v; });
  if (v !== S.dataVersion){ S.dataVersion = v; delete S.markersVersion; save(); }
  if (msgs.length) setTimeout(() => toast(msgs.join(' · ')), 1300);
}
let lastCheck = 0;
function checkForUpdate(){
  if (Date.now() - lastCheck < 30000 || !navigator.onLine) return; lastCheck = Date.now();
  fetch('version.json?t=' + Date.now(), { cache:'no-store' }).then(r => r.ok ? r.json() : null).then(x => {
    if (!x || !x.version || x.version === APP_VERSION) return;
    let tried = ''; try { tried = sessionStorage.getItem('ddp.reloadedFor') || ''; } catch(e) {}
    if (tried === x.version) return;                       // reload once per new version
    if (document.body.classList.contains('qmode')) return;  // wait until the questionnaire is finished
    try { sessionStorage.setItem('ddp.reloadedFor', x.version); } catch(e) {}
    const go = () => location.reload();
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(r => r ? r.update().then(go, go) : go()).catch(go); else go();
  }).catch(() => {});
}
function watchForUpdates(){
  checkForUpdate();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
  window.addEventListener('hashchange', checkForUpdate);
}

/* ---------- Admin · send the invitation page (with or without a coupon) or show the business card ---------- */
const INVITE_URL = 'https://baladoneuroeducation.com.br/convite/';
const INVITE_COUPONS = { basic: 'DDPCONVITE26', pro: 'DDPPRO-ESCOLA26' };  // filled in automatically in the invitation sheet
const INVITE_MSG = {
  pt: { sub: 'Convite: conheça o DDP Screening', hi: n => `Olá${n ? ', ' + n : ''}!`,
    body: 'Quero te convidar para conhecer o DDP Screening, o meu app de triagem do desenvolvimento e planejamento para a educação infantil. Escolha o seu caminho (professora, terapeuta, escola/clínica ou família):',
    cp: c => `🎁 Você ganhou acesso gratuito com o cupom ${c}. Ele já vem no link; se precisar, no app toque em “Tem um cupom?” e digite o código.` },
  en: { sub: 'Invitation: get to know DDP Screening', hi: n => `Hello${n ? ' ' + n : ''}!`,
    body: 'I would like to invite you to get to know DDP Screening, my developmental screening and planning app for early childhood education. Choose your path (teacher, therapist, school/clinic or family):',
    cp: c => `🎁 You have free access with the coupon ${c}. It is already in the link; if needed, tap “Have a coupon?” in the app and enter the code.` },
  es: { sub: 'Invitación: conoce DDP Screening', hi: n => `¡Hola${n ? ', ' + n : ''}!`,
    body: 'Quiero invitarte a conocer DDP Screening, mi app de cribado del desarrollo y planificación para la educación infantil. Elige tu camino (docente, terapeuta, escuela/clínica o familia):',
    cp: c => `🎁 Tienes acceso gratuito con el cupón ${c}. Ya viene en el enlace; si hace falta, toca “¿Tienes un cupón?” en la app y escribe el código.` },
  fr: { sub: 'Invitation : découvrez DDP Screening', hi: n => `Bonjour${n ? ' ' + n : ''} !`,
    body: 'Je vous invite à découvrir DDP Screening, mon application de dépistage du développement et de planification pour la petite enfance. Choisissez votre parcours (enseignant, thérapeute, école/clinique ou famille) :',
    cp: c => `🎁 Vous avez un accès gratuit avec le code ${c}. Il est déjà dans le lien ; si besoin, touchez « Vous avez un code promo ? » dans l’application et saisissez le code.` },
};
function inviteText(lang, name, code){
  const M = INVITE_MSG[lang] || INVITE_MSG.en, link = INVITE_URL + '?lang=' + lang + (code ? '&coupon=' + encodeURIComponent(code) : '');
  return { subject: M.sub, link, text: `${M.hi(name)}\n\n${M.body}\n${link}${code ? '\n\n' + M.cp(code) : ''}\n\nDr Suellen Balado\nbaladoneuroeducation.com.br` };
}
function inviteSheet(){
  let saved = {}; try { saved = JSON.parse(localStorage.getItem('ddp.inviteOpts') || '{}'); } catch(e) {}
  const lang0 = saved.lang || (['pt', 'en', 'es', 'fr'].includes(I18N.lang) ? I18N.lang : 'pt');
  sheet(`<h2>Send invitation</h2>
    <p class="small muted">Send the invitation page, where each person chooses teacher, therapist, school/clinic or family.</p>
    <label class="f"><span>Name (optional)</span><input class="input" id="ivName" autocomplete="off"></label>
    <div class="f"><span>Language of the message</span><div class="seg" id="ivLang" data-noi18n>${['pt', 'en', 'es', 'fr'].map(l => `<button type="button" data-l="${l}" class="${l === lang0 ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div></div>
    <div class="f"><span>Coupon</span><div class="seg" id="ivCp"><button type="button" data-c="" class="${saved.cp ? '' : 'on'}">No coupon</button><button type="button" data-c="basic" class="${saved.cp === 'basic' ? 'on' : ''}">Professional</button><button type="button" data-c="pro" class="${saved.cp === 'pro' ? 'on' : ''}">School / clinic</button></div></div>
    <div id="ivCpBox" style="${saved.cp ? '' : 'display:none'}"><label class="f"><span>Coupon code</span><input class="input" id="ivCode" value="${esc(saved.cp ? (saved.code || INVITE_COUPONS[saved.cp]) : '')}" autocapitalize="characters" autocomplete="off" data-noi18n></label><div class="tiny" id="ivCpOk" style="margin:-6px 2px 10px"></div></div>
    <label class="f"><span>WhatsApp number (optional)</span><input class="input" id="ivWa" inputmode="tel" placeholder="+55 21 ..."></label>
    <label class="f"><span>E-mail (optional)</span><input class="input" id="ivEm" type="email" inputmode="email"></label>
    <div class="card flat small" id="ivPrev" data-noi18n style="white-space:pre-wrap;padding:10px 12px;margin:0 0 12px;max-height:180px;overflow:auto"></div>
    <div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <a class="btn primary" id="ivW" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn primary" id="ivE">E-mail</a>
    </div>
    <button class="btn soft block" id="ivCopy" style="margin-top:8px">Copy message</button>
    <button class="btn ghost block" id="ivCard" style="margin-top:8px">🪪 Show the business card</button>`, (el, close) => {
    let lang = lang0, cp = INVITE_COUPONS[saved.cp] ? saved.cp : '', withCp = !!cp;
    const upd = async () => {
      const code = withCp ? el.querySelector('#ivCode').value.trim().toUpperCase() : '';
      if (withCp) { const ok = el.querySelector('#ivCpOk'); const plan = code && COUPONS[await sha256(code)];
        ok.textContent = !code ? '' : plan ? '✓ ' + (PLAN_NAMES[plan] || plan) : I18N.t('This coupon is not valid'); ok.style.color = plan ? 'var(--green)' : 'var(--red)'; }
      const t = inviteText(lang, el.querySelector('#ivName').value.trim(), code);
      el.querySelector('#ivPrev').textContent = t.text;
      const wa = el.querySelector('#ivWa').value.replace(/\D/g, '');
      el.querySelector('#ivW').href = (wa ? 'https://wa.me/' + wa : 'https://wa.me/') + '?text=' + encodeURIComponent(t.text);
      el.querySelector('#ivE').href = 'mailto:' + encodeURIComponent(el.querySelector('#ivEm').value.trim()) + '?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(t.text);
      try { localStorage.setItem('ddp.inviteOpts', JSON.stringify({ lang, cp, code: withCp ? code : '' })); } catch(e) {}
      return t;
    };
    el.querySelector('#ivLang').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; el.querySelectorAll('#ivLang button').forEach(x => x.classList.toggle('on', x === b)); upd(); };
    el.querySelector('#ivCp').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; cp = b.dataset.c; withCp = !!cp; el.querySelectorAll('#ivCp button').forEach(x => x.classList.toggle('on', x === b));
      el.querySelector('#ivCpBox').style.display = withCp ? '' : 'none'; if (cp) el.querySelector('#ivCode').value = INVITE_COUPONS[cp]; upd(); };
    ['#ivName', '#ivCode', '#ivWa', '#ivEm'].forEach(s => el.querySelector(s).addEventListener('input', upd));
    el.querySelector('#ivCopy').onclick = async () => { const t = await upd(); (navigator.clipboard ? navigator.clipboard.writeText(t.text) : Promise.reject()).then(() => toast(I18N.t('Message copied')), () => prompt('', t.text)); };
    el.querySelector('#ivCard').onclick = () => { close(); showCard(); };
    upd();
  });
}
function showCard(){
  const d = document.createElement('div'); d.id = 'cardView';
  d.innerHTML = `<img src="img/cartao-convite.png" alt="Dr Suellen Balado · DDP Screening"><div class="tiny" style="color:#fff;opacity:.8;margin-top:10px">Tap to close</div>`;
  d.onclick = () => d.remove(); document.body.appendChild(d);
}
/* A coupon that arrives in the link (?coupon=CODE) is applied once the person has an account in the app */
(() => { try { const m = location.search.match(/[?&]coupon=([^&#]+)/); if (m) localStorage.setItem('ddp.pendingCoupon', decodeURIComponent(m[1]).trim().toUpperCase()); } catch(e) {} })();
async function applyPendingCoupon(){
  let code; try { code = localStorage.getItem('ddp.pendingCoupon'); } catch(e) {}
  if (!code || !S.role || PREVIEW) return;
  if (S.subscription && S.subscription.plan) { try { localStorage.removeItem('ddp.pendingCoupon'); } catch(e) {} return; }
  const plan = COUPONS[await sha256(code)]; try { localStorage.removeItem('ddp.pendingCoupon'); } catch(e) {}
  if (!plan) return;
  S.subscription = { plan, coupon: code, at: new Date().toISOString(), email: AUTH ? AUTH.user.email : '' }; save();
  recordSale({ product: plan, amount: 0, recurring: false, method: 'Coupon', source: 'coupon', coupon: code });
  toast(I18N.t('Coupon applied:') + ' ' + (PLAN_NAMES[plan] || plan)); route();
}
/* ---------- Install gate: on phones and tablets the app is added to the home screen before it is used ---------- */
let DEFER_PROMPT = null;
const UA = navigator.userAgent || '';
const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/i.test(UA);
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Line\/|TikTok|musical_ly|Snapchat|LinkedInApp|Twitter|Pinterest|GSA\//.test(UA);
const isStandalone = () => { try { return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true || document.referrer.startsWith('android-app://'); } catch(e) { return false; } };
(() => { try { if (/[?&]web=1/.test(location.search)) sessionStorage.setItem('ddp.web', '1'); } catch(e) {} })();
const webBypass = () => { try { return sessionStorage.getItem('ddp.web') === '1'; } catch(e) { return false; } };
const gateNeeded = () => (IS_IOS || IS_ANDROID) && !isStandalone() && !PREVIEW && !webBypass() && !/^#\/(view|join|admin|import)/.test(location.hash);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); DEFER_PROMPT = e; if ($('#igate')) installGate(); });
window.addEventListener('appinstalled', () => { DEFER_PROMPT = null; if ($('#igate')) installGate(true); });
const SHARE_IC = `<svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="#355A7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px"><path d="M9 1v12M5 5l4-4 4 4"/><path d="M6 8H3a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-3"/></svg>`;
function installGate(done){
  let el = $('#igate');
  if (!gateNeeded()) { el?.remove(); document.documentElement.classList.remove('gated'); return; }
  // after installing, the app opens on its start page: remember where the person wanted to go (shared storage on Android)
  try { if (location.hash && location.hash !== '#/') localStorage.setItem('ddp.afterInstall', location.hash); } catch(e) {}
  if (!el) { el = document.createElement('div'); el.id = 'igate'; document.body.appendChild(el); }
  document.documentElement.classList.add('gated');
  const step = (n, html) => `<li><span class="ig-n">${n}</span><span>${html}</span></li>`;
  let body;
  if (done) body = `<div style="font-size:44px;margin:6px 0">✅</div><h2>App added!</h2><p class="ig-lead">Open <b>DDP Screening</b> from the icon on your home screen to continue.</p>`;
  else if (IN_APP) body = `<p class="ig-lead"><span>You opened this link inside another app.</span> <span>${IS_IOS ? 'To install DDP Screening, open it in Safari first.' : 'To install DDP Screening, open it in Chrome first.'}</span></p>
    ${IS_ANDROID ? `<a class="btn primary block" href="intent://${location.host}${location.pathname}${location.hash}#Intent;scheme=https;package=com.android.chrome;end">Open in Chrome</a>` : ''}
    <ol class="ig-steps">${IS_IOS ? step(1, 'Tap the <b>•••</b> menu or the compass icon.') + step(2, 'Choose <b>Open in Safari</b> or <b>Open in external browser</b>.') : step(1, 'Tap the <b>⋮</b> menu at the top of the screen.') + step(2, 'Choose <b>Open in Chrome</b> or <b>Open in browser</b>.')}${step(3, 'Then add DDP Screening to your home screen.')}</ol>
    <button class="btn ghost block" id="igCopy">Copy the link</button>`;
  else if (IS_ANDROID && DEFER_PROMPT) body = `<button class="btn primary block" id="igAdd" style="font-size:17px;padding:16px">📲 Add to home screen</button>`;
  else if (IS_IOS) body = `<ol class="ig-steps">${step(1, `<span>Tap the Share button</span> ${SHARE_IC} <span>in Safari (at the bottom or at the top of the screen).</span>`)}${step(2, 'Scroll down and choose <b>Add to Home Screen</b>.')}${step(3, 'Tap <b>Add</b>, then open DDP Screening from your home screen.')}</ol>`;
  else body = `<ol class="ig-steps">${step(1, 'Tap the <b>⋮</b> menu at the top of the browser.')}${step(2, 'Choose <b>Add to Home screen</b> or <b>Install app</b>.')}${step(3, 'Open DDP Screening from your home screen.')}</ol>`;
  el.innerHTML = `<div class="ig-card">
    <div style="display:flex;justify-content:center;margin-bottom:18px">${langFlags()}</div>
    <img src="assets/icon-192.png" alt="" class="ig-icon">
    <h1>DDP Screening</h1>
    ${done ? '' : `<p class="ig-lead"><b>Add the app to your home screen to start.</b> <span>It opens full screen, like any other app, and is always one tap away.</span></p>`}
    ${body}
    ${done ? '' : '<p class="tiny muted" style="margin-top:16px">Free to install. It takes less than 10 seconds.</p>'}
  </div>`;
  el.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => I18N.set(b.dataset.lang).then(() => { route(); installGate(done); })));
  $('#igAdd')?.addEventListener('click', async () => { const p = DEFER_PROMPT; if (!p) return; p.prompt(); try { const c = await p.userChoice; if (c.outcome === 'accepted') { DEFER_PROMPT = null; installGate(true); } } catch(e) {} });
  $('#igCopy')?.addEventListener('click', () => { const u = location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast(I18N.t('Link copied')), () => prompt('', u)); });
}
/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  runMigrations();
  watchForUpdates();
  document.addEventListener('click', e => {
    if (e.target.closest('[data-feedback]')) openFeedback();
    const au = e.target.closest('[data-auth]'); if (au && !au.onclick) authSheet(au.dataset.auth === 'up');
    if (e.target.closest('#nudgeX')) { try { localStorage.setItem('ddp.nudgeOff', '1'); } catch(_) {} $('#nudge')?.remove(); }
  });
  if (AUTH) { cloudSync(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cloudSync(); }); window.addEventListener('online', () => cloudSync()); }
  // Family plan: set always follows age
  if (S.role === 'family') { let ch = false; S.children.forEach(c => { const s = suggestSet(ageMonths(c.dob)); if (c.set !== s) { c.set = s; ch = true; } }); if (ch) save(); }
  I18N.start();
  // opened from the home screen after installing: go where the person was heading
  if (isStandalone()) { try { const h = localStorage.getItem('ddp.afterInstall'); localStorage.removeItem('ddp.afterInstall'); if (h && (!location.hash || location.hash === '#/')) location.hash = h; } catch(e) {} }
  route();
  installGate(); window.addEventListener('hashchange', () => installGate());
  setTimeout(applyPendingCoupon, 1500); window.addEventListener('hashchange', () => setTimeout(applyPendingCoupon, 300));
  // the world map counts each user once; existing users are asked for their country once
  if (PREVIEW) previewPill();
  else setTimeout(() => { if (S.role && !S.country && !S.countryAsked && !location.hash.startsWith('#/import')) askCountry(); else sendPresence(); }, 2500);
  const sp = $('#splash'); setTimeout(() => { sp.classList.add('hide'); setTimeout(() => sp.remove(), 600); }, 900);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
});
})();

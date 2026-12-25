"use strict";
/* English lives in index.html; this file only holds the Italian text and the dynamic strings. */
const IT = {
  skip:"Vai al contenuto",brand_sub:"Ecologia forestale · Telerilevamento",
  nav_research:"Ricerca",nav_projects:"Progetti",nav_publications:"Pubblicazioni",nav_talks:"Congressi",nav_fieldwork:"Sedi",nav_about:"Profilo",nav_contact:"Contatti",
  hero_eyebrow:"Ecologo forestale e ricercatore in telerilevamento",hero_t1:"Capire le foreste",hero_t2:"dal campo allo spazio.",
  hero_text:"Studio la salute delle foreste e i cambiamenti degli ecosistemi indotti dal clima, dai querceti mediterranei alle aree protette alpine, unendo ecologia di campo, osservazione della Terra, GIS e modellistica spaziale.",
  cta_pubs:"Pubblicazioni",cta_cv:"Scarica il CV",
  f_now:"Oggi",f_now_v:"Borsista di ricerca, UNIBZ · MAP-Rezia",f_teach:"Didattica",f_teach_v:"Università di Sassari, Nuoro · 2026/27",f_works:"Articoli su riviste peer-reviewed",f_awards:"Premi Young Scientist",
  res_e:"Ricerca",res_t:"Gli ecosistemi forestali di fronte ai cambiamenti ambientali",res_l:"La mia ricerca unisce interpretazione ecologica e tecnologie geospaziali per rilevare, quantificare e spiegare i cambiamenti nelle foreste.",
  rc1t:"Salute forestale e mortalità degli alberi",rc1p:"Disseccamento delle chiome legato alla siccità, mortalità degli alberi e declino nei querceti mediterranei e nei boschi di olivastro.",
  rc2t:"Biodiversità e mappatura delle specie",rc2p:"Classificazione delle specie arboree e mappatura della biodiversità forestale nelle aree protette alpine.",
  rc3t:"Disturbi e rischio",rc3m:"GIS · modellistica spaziale · simulazione del comportamento del fuoco",rc3p:"Come si diffondono patogeni forestali come Phytophthora, e come valutare e ridurre il rischio di incendio.",
  rc1m:"Rilievi di campo · telerilevamento · analisi iperspettrali",rc2m:"Telerilevamento · machine learning",
  
  prj_e:"Progetti",prj_t:"Linee di ricerca",
  p0w:"2026 – oggi",p0k:"MAP-Rezia · Interreg Italia–Svizzera",p0t:"Mappatura della biodiversità forestale nelle aree protette alpine",p0p:"Telerilevamento e machine learning per classificare le specie arboree e monitorare la biodiversità, alla Libera Università di Bolzano.",
  p2k:"Deperimento forestale",p2t:"Deperimento forestale indotto dalla siccità",p2p:"Rilevamento, mappatura e modellistica del deperimento nelle foreste mediterranee con Sentinel-2 e machine learning.",
  p1k:"Ricerca di dottorato",p1t:"Monitoraggio della salute delle querce mediterranee con il telerilevamento",p1p:"Integrazione di telerilevamento, osservazioni di campo e indicatori di salute forestale.",
  p3k:"Ecologia del fuoco",p3t:"Pascolo in bosco e severità degli incendi",p3p:"Simulazione del comportamento del fuoco (FlamMap) per valutare il pascolo prescritto in bosco come strategia di mitigazione degli incendi.",
  l_preprint:"Leggi il preprint",l_paper:"Leggi l’articolo",
  pub_e:"Pubblicazioni",pub_t:"Produzione scientifica",
  sel1p:"Coautore di un lavoro internazionale che rende liberamente accessibili immagini aeree a risoluzione centimetrica per studiare la mortalità degli alberi nel mondo.",
  sel2p:"Valutazione di una mappa globale dell’altezza delle chiome, stimata con modelli, per ricavare metriche strutturali forestali in ambiente alpino.",
  sel3p:"Diverse specie di Phytophthora associate al declino dell’olivastro.",
  all_works:"Tutti i lavori",search_label:"Cerca pubblicazioni",search_ph:"Cerca titolo, autore, rivista",year_label:"Filtra per anno",all_years:"Tutti gli anni",type_label:"Filtra per tipo",all_types:"Tutti i tipi",synced:"Elenco aggiornato il",
  tlk_e:"Congressi",tlk_t:"Congressi e premi",tk_poster:"Poster",tk_oral:"Presentazione orale",tk_co:"Coautore",tk_me:"Presentatore",tk_reg:"Convegno regionale · Alà dei Sardi e Buddusò",aw_b:"Premio Umberto Bagnaresi · Miglior poster",aw_y:"Young Scientist Award · Miglior presentazione orale",
  mon_May:"mag",mon_Jun:"giu",mon_Sep:"set",
  map_e:"Campo e collaborazioni",map_t:"Dove si fa la ricerca",map_l:"Dai querceti della Sardegna alle aree protette alpine, con esperienze di lavoro in Spagna e in Australia.",map_credit:"Dati cartografici: Natural Earth.",
  pl_bz:"Libera Università di Bolzano · MAP-Rezia",pl_ss:"Università di Sassari · dottorato, ricerca e didattica",pl_co:"Università di Córdoba · modelli per patogeni forestali",pl_pe:"ArborCarbon · telerilevamento della salute forestale",
  upd_e:"Aggiornamenti",upd_t:"Attività recenti",
  abt_e:"Profilo",abt_t:"Ecologia, osservazione della Terra e mappe",photo_alt:"Gabriele Satta interviene a un convegno",
  about_text:"Ecologo forestale e ricercatore in telerilevamento, con un dottorato in Scienze Agrarie all’Università di Sassari. Lavoro tra le Alpi e la Sardegna: ricerca su biodiversità e salute delle foreste con dati satellitari, droni e machine learning, e didattica universitaria in osservazione della Terra.",
  d_tools:"Strumenti",d_tools_v:"Sentinel-2, Google Earth Engine, QGIS, Python, R, droni, LiDAR",d_lang:"Lingue",d_lang_v:"Italiano (madrelingua), sardo (fluente), inglese (B2), spagnolo (A1)",d_cert:"Certificazioni",d_cert_v:"Pilota di droni, OPEN A1/A3 e A2",d_comm:"Impegno",d_comm_v:"Consulta dei giovani della Riserva della Biosfera MaB UNESCO Tepilora, Rio Posada e Montalbo · organizzatore del Southern European Regional Meeting IFSA 2022",
  tl1w:"Giu 2026 – oggi",tl1t:"Borsista di ricerca, Libera Università di Bolzano",tl1p:"Progetto MAP-Rezia",
  tl1bw:"A.A. 2026/27",tl1bt:"Docente a contratto, Università di Sassari (Nuoro)",tl1bp:"Earth Observation for Forest Monitoring · 3 CFU, 24 ore",
  tl2w:"Nov 2025 – mag 2026",tl2t:"Borsa di ricerca, Università di Sassari",tl2p:"Salute dei querceti con dati satellitari e modelli predittivi",
  tl3w:"Ott 2024 – mag 2025",tl3t:"Consulente in telerilevamento, ArborCarbon (Perth)",tl3p:"Analisi multispettrali e iperspettrali da aereo, modelli di malattia, salute forestale",
  tl5w:"Nov 2022 – feb 2026",tl5t:"Dottorato in Scienze Agrarie, Università di Sassari",tl5p:"Giudizio: eccellente",
  tl4w:"Mar – giu 2023",tl4t:"Tirocinio Erasmus, Università di Córdoba",tl4p:"Modellizzazione della diffusione dei patogeni forestali",
  tlTt:"Supporto alla didattica, Università di Sassari (Nuoro)",tlTp:"Monitoraggio fitosanitario: rilievi in campo, seminari su GIS e telerilevamento",
  tl2022w:"Apr – lug 2022",tl2022t:"Borsa di ricerca, Università di Sassari",tl2022p:"Analisi del rischio incendi e gestione preventiva del pascolo arborato",
  tlMsct:"Laurea magistrale in Scienze Forestali e Ambientali",tlMscp:"con lode · abilitazione alla professione di dottore agronomo e dottore forestale (2022)",
  tlBsct:"Laurea triennale in Scienze Forestali e Ambientali",tlBscp:"con lode · Honors Graduate, A.A. 2019–2020",
  ct_e:"Contatti",ct_t:"Lavori su foreste e osservazione della Terra? Parliamone.",ct_l:"Per collaborazioni di ricerca, seminari e didattica.",copy:"Copia indirizzo",place:"Bolzano, Italia",
  tlAw:"Set 2020",tlAt:"Tirocinio pre-laurea, AGRIS (Ricerca per la sughericoltura e la selvicoltura)",tlAp:"Monitoraggio fitosanitario nelle sugherete della Sardegna",
  doc_title:"Gabriele Giuseppe Antonio Satta, PhD — Ecologia forestale e telerilevamento",doc_desc:"Gabriele Satta, PhD: ecologo forestale e ricercatore in telerilevamento alla Libera Università di Bolzano. Salute delle foreste, mortalità degli alberi, osservazione della Terra e GIS.",
  nav_label:"Principale",
  map_alt:"Mappa dei luoghi di ricerca: Bolzano, Sassari, Nuoro e Córdoba",world_alt:"Planisfero che collega l’Italia a Perth, in Australia",to_top:"Torna all’inizio",l_db:"Esplora deadtrees.earth",
  sel1t:"deadtrees.earth: un archivio aperto di immagini aeree sulla mortalità degli alberi",sel2t:"Quanto è affidabile nelle Alpi una mappa globale dell’altezza delle chiome a 1 m?",sel3t:"Phytophthora e declino dell’olivastro in Sardegna"
};
const TYPES = {
  en: { year: "Filter by year", type: "Filter by type", allYears: "All years", allTypes: "All types", none: "Nothing matches these filters.", count: n => `${n} ${n === 1 ? "result" : "results"}`,
    oral: "Oral", poster: "Poster", health: "Forest health", biodiversity: "Biodiversity", fire: "Fire ecology", work: "Work", teaching: "Teaching", education: "Education", award: "Awards", research: "Research", other: "Other" },
  it: { year: "Filtra per anno", type: "Filtra per tipologia", allYears: "Tutti gli anni", allTypes: "Tutte le tipologie", none: "Nessuna voce corrisponde ai filtri.", count: n => `${n} ${n === 1 ? "risultato" : "risultati"}`,
    oral: "Orale", poster: "Poster", health: "Salute delle foreste", biodiversity: "Biodiversità", fire: "Ecologia del fuoco", work: "Lavoro", teaching: "Didattica", education: "Formazione", award: "Premi", research: "Ricerca", other: "Altro" }
};
const UI = {
  en:{works:n=>`${n} ${n===1?"work":"works"}`,none:"No publications match these filters.",loading:"Loading…",err:"The list could not be loaded. Please see",cite:"Copy BibTeX",done:"Copied",fail:"Select and copy",doi:"Open",article:"Journal article",preprint:"Preprint",poster:"Conference poster",magazine:"Magazine article",other:"Other",openMenu:"Open menu",closeMenu:"Close menu",dark:"Use dark theme",light:"Use light theme",lang:"IT, passa all’italiano",linkedin:"View on LinkedIn",noUpdates:"No updates yet.",updErr:"Updates could not be loaded. Please see",showAll:n=>`Show all ${n} works`},
  it:{works:n=>`${n} ${n===1?"lavoro":"lavori"}`,none:"Nessuna pubblicazione corrisponde ai filtri.",loading:"Caricamento…",err:"Impossibile caricare l’elenco. Consulta",cite:"Copia BibTeX",done:"Copiato",fail:"Seleziona e copia",doi:"Apri",article:"Articolo su rivista",preprint:"Preprint",poster:"Poster a congresso",magazine:"Articolo divulgativo",other:"Altro",openMenu:"Apri il menu",closeMenu:"Chiudi il menu",dark:"Usa il tema scuro",light:"Usa il tema chiaro",lang:"EN, switch to English",linkedin:"Vedi su LinkedIn",noUpdates:"Ancora nessun aggiornamento.",updErr:"Impossibile caricare gli aggiornamenti. Consulta",showAll:n=>`Mostra tutti i ${n} lavori`}
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
/* Italicise genus names without ever using innerHTML on external data. */
function sci(node, text) {
  String(text || "").split(/(Phytophthora|Quercus ilex)/).forEach((part, i) => node.append(i % 2 ? el("em", "", part) : part));
  return node;
}
function outLink(href, text, cls) {
  const a = el("a", cls, text);
  a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
  return a;
}
const str = v => typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
const safeUrl = u => /^https?:\/\//i.test(str(u)) ? str(u) : "";

let lang = "en", publications = [], updates = [], lastSync = "", pubState = "loading", updState = "loading", expanded = false;
const ui = () => UI[lang];
const fmtDate = s => {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s || "");
  if (!m) return s || "";
  return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { year: "numeric", month: "long", ...(m[3] && { day: "numeric" }) }).format(new Date(+m[1], m[2] - 1, +(m[3] || 1)));
};

/* ---------- language ---------- */
const original = new Map($$("[data-i18n]").map(n => [n, [...n.childNodes].map(c => c.cloneNode(true))]));
const attrs = [["data-i18n-placeholder", "placeholder"], ["data-i18n-alt", "alt"], ["data-i18n-label", "aria-label"], ["data-i18n-content", "content"]]
  .flatMap(([d, a]) => $$(`[${d}]`).map(n => ({ n, a, key: n.getAttribute(d), en: n.getAttribute(a) })));

function translate(n) {
  const t = lang === "it" && IT[n.dataset.i18n];
  if (!t) return n.replaceChildren(...original.get(n).map(c => c.cloneNode(true)));
  const link = $("a", n);
  const target = link || n;
  target.replaceChildren();
  sci(target, t);
  if (link) n.replaceChildren(link);
}

function setLang(next) {
  lang = next === "it" ? "it" : "en";
  document.documentElement.lang = lang;
  original.forEach((nodes, n) => translate(n));
  attrs.forEach(({ n, a, key, en }) => n.setAttribute(a, (lang === "it" && IT[key]) || en));
  $("#lang").textContent = lang === "en" ? "IT" : "EN";
  $("#lang").setAttribute("aria-label", ui().lang);
  setMenu(false);
  labelTheme();
  fillFilters();
  staticFilters();
  renderPublications();
  renderUpdates();
}

/* ---------- theme and menu ---------- */
const isDark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
function labelTheme() { $("#theme").setAttribute("aria-label", isDark() ? ui().light : ui().dark); }
function setMenu(open) {
  $("#nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
  $("#menu").setAttribute("aria-label", open ? ui().closeMenu : ui().openMenu);
}
$("#lang").addEventListener("click", () => {
  setLang(lang === "en" ? "it" : "en");
  store.set("language", lang);
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) { url.searchParams.set("lang", lang); history.replaceState(null, "", url); }
});
$("#theme").addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("theme", next);
  labelTheme();
});
/* On small screens the menu panel follows its button, so that Tab goes from one into the other. */
const narrow = matchMedia("(max-width:1180px)");
function placeNav() {
  const bar = $(".bar");
  if (narrow.matches) bar.append($("#nav")); else bar.insertBefore($("#nav"), $(".tools"));
  setMenu(false);
}
narrow.addEventListener("change", placeNav);
placeNav();
$("#menu").addEventListener("click", () => setMenu(!$("#nav").classList.contains("open")));
$$("#nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) { setMenu(false); $("#menu").focus(); }
});
document.addEventListener("click", e => { if (!e.target.closest(".site-header")) setMenu(false); });
/* From here on the collapsed menu works; theme.js keeps the plain layout if we never get this far. */
document.documentElement.classList.add("js", "ready");

/* Highlight the section being read. */
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  $$("#nav a").forEach(a => a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}), { rootMargin: "-35% 0px -60% 0px" });
$$("main>section,footer").forEach(s => spy.observe(s));

/* Back to top appears once the hero is out of the way. */
const toTop = () => $("#to-top").classList.toggle("show", scrollY > innerHeight);
addEventListener("scroll", toTop, { passive: true });
toTop();

/* ---------- publications ---------- */
/* Keep only usable records and fields, so one bad entry cannot empty the page. */
function tidyWork(p) {
  if (!p || typeof p !== "object" || !str(p.title)) return null;
  const work = Object.fromEntries(["title", "year", "type", "journal", "doi", "url", "volume", "issue", "pages"].map(k => [k, str(p[k])]));
  work.journal = work.journal.replace(/^ssrn$/i, "SSRN");
  work.authors = (Array.isArray(p.authors) ? p.authors : []).map(str).filter(Boolean);
  work.authors_truncated = !!p.authors_truncated;
  return work;
}
const kind = p => {
  if (/ssrn|arxiv|preprint/i.test(`${p.journal} ${p.type}`)) return "preprint";
  if (/poster/i.test(p.type)) return "poster";
  if (/magazine/i.test(p.type) || /^sherwood/i.test(p.journal)) return "magazine";
  return /journal/i.test(p.type) ? "article" : "other";
};
const truncated = p => p.authors_truncated || p.authors.length === 50;
const isMe = a => /\bsatta\b/i.test(a);

/* "Satta, G.G.A.", "GG Satta" and "Christopher R Hakkenberg" all become "initials and names, then surname". */
function splitName(name) {
  const dotted = w => /^\p{Lu}{1,3}$/u.test(w) ? [...w].join(".") + "." : w;
  const [last, ...rest] = name.split(",").map(s => s.trim());
  if (rest.length) return { given: rest.join(" ").split(/\s+/).map(dotted).join(" "), family: last };
  const words = name.split(/\s+/), family = words.pop();
  /* A run of leading initials marks everything after it as surname ("DS La Mela Veca"). */
  let n = 0;
  while (n < words.length && /^(\p{Lu}{1,3}|(\p{Lu}\.)+)$/u.test(words[n])) n++;
  const cut = n || words.length;
  return { given: words.slice(0, cut).map(dotted).join(" "), family: [...words.slice(cut), family].join(" ") };
}
const showName = a => { const { given, family } = splitName(a); return [given, family].filter(Boolean).join(" "); };

function authorLine(p) {
  const au = p.authors, cut = truncated(p);
  const node = el("p", "pub-authors");
  let show = au, extra = 0, tail = false;
  if (au.length > 8 || cut) {
    const me = au.findIndex(isMe);
    show = au.slice(0, 3);
    if (me >= 3) show.push("…", au[me]);
    /* ORCID stops at 50 contributors, so the owner may be missing from a long list. */
    else if (me < 0 && cut) show.push("…", "Gabriele Giuseppe Antonio Satta");
    extra = au.length - 4;
    tail = true;
  }
  show.forEach((a, i) => { if (i) node.append(", "); node.append(isMe(a) ? el("b", "", showName(a)) : a === "…" ? a : showName(a)); });
  if (tail) node.append(cut ? ", et al." : extra > 0 ? `, et al. (${au.length})` : "");
  return node;
}

const ascii = s => fold(s).replace(/[^a-z0-9]/g, "");
const STOP = new Set("a an and the of on in to for il lo la le gli i un uno una di da del della l".split(" "));
function baseKey(p) {
  const first = p.authors[0], family = first ? splitName(first).family : "satta";
  const word = p.title.split(/[\s’'—–:.,()-]+/).map(ascii).find(w => w && !STOP.has(w)) || "";
  return ascii(family) + ascii(p.year) + word;
}
function citeKey(p) {
  const key = baseKey(p), same = publications.filter(q => baseKey(q) === key);
  return same.length > 1 ? key + String.fromCharCode(97 + same.indexOf(p)) : key;
}
function bibtex(p) {
  const esc = s => String(s).replace(/[{}\\]/g, "").replace(/([&%#_$])/g, "\\$1");
  const type = kind(p) === "article" ? "article" : "misc";
  const names = p.authors.map(a => { const { given, family } = splitName(a); return given ? `${family}, ${given}` : family; });
  const authors = [...names, ...(truncated(p) ? ["others"] : [])].join(" and ");
  const fields = { title: `{${esc(p.title)}}`, author: esc(authors), year: p.year, [type === "article" ? "journal" : "howpublished"]: esc(p.journal), volume: p.volume, number: p.issue, pages: p.pages.replace(/\s*[-–—]+\s*/g, "--"), doi: p.doi, url: p.doi ? "" : safeUrl(p.url) };
  return `@${type}{${citeKey(p)},\n${Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
}

const timers = new WeakMap();
/* Some in-app viewers block the clipboard API: try the older command too. */
function legacyCopy(text) {
  const box = el("textarea", "sr");
  box.value = text;
  box.readOnly = true;
  document.body.append(box);
  box.select();
  box.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { /* blocked */ }
  box.remove();
  return ok;
}
async function copy(text, button) {
  const host = button.parentElement;
  host.nextElementSibling?.matches(".copy-box") && host.nextElementSibling.remove();
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch { ok = legacyCopy(text); }
  if (!ok) {
    /* Last resort: show the text, already selected, to copy by hand. */
    const box = el("textarea", "copy-box");
    box.value = text;
    box.readOnly = true;
    box.rows = Math.min(10, text.split("\n").length);
    box.setAttribute("aria-label", ui().fail);
    host.after(box);
    box.focus({ preventScroll: true });
    box.select();
  }
  button.textContent = $("#status").textContent = ok ? ui().done : ui().fail;
  clearTimeout(timers.get(button));
  /* Rebuild the label from its source, never from what the button happens to show now. */
  timers.set(button, setTimeout(() => {
    if (original.has(button)) translate(button); else button.textContent = ui().cite;
    $("#status").textContent = "";
  }, ok ? 1800 : 5000));
}

function fillFilters() {
  const fill = (select, values, label) => {
    const chosen = select.value;
    $$("option:not(:first-child)", select).forEach(o => o.remove());
    values.forEach(v => { const o = el("option", "", label(v)); o.value = v; select.append(o); });
    select.value = chosen;
  };
  fill($("#year"), [...new Set(publications.map(p => p.year).filter(Boolean))].sort().reverse(), v => v);
  fill($("#type"), ["article", "preprint", "poster", "magazine", "other"].filter(k => publications.some(p => kind(p) === k)), k => ui()[k]);
}

function fold(s) { return String(s).normalize("NFD").replace(/\p{M}/gu, "").replace(/ł/g, "l").toLowerCase(); }

function failure(node, message, url, name) {
  node.replaceChildren(message + " ", outLink(url, name), ".");
}

function renderPublications() {
  const root = $("#pubs"), count = $("#count"), more = $("#show-all");
  if (pubState !== "ok") {
    root.replaceChildren();
    more.hidden = true;
    if (pubState === "loading") count.textContent = ui().loading;
    else failure(count, ui().err, "https://orcid.org/0009-0001-7762-0676", "ORCID");
    return;
  }
  const words = fold($("#q").value).split(/\s+/).filter(Boolean), year = $("#year").value, type = $("#type").value;
  const list = publications.filter(p => {
    const names = p.authors.map(showName);
    const hay = fold([p.title, p.journal, p.year, p.doi, ...p.authors, ...names].join(" "));
    return (!year || p.year === year) && (!type || kind(p) === type) && words.every(w => hay.includes(w.replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:)/, "")));
  });
  count.textContent = list.length ? ui().works(list.length) : ui().none;
  /* Phones start with five works (see the stylesheet); any search or filter shows every match. */
  const collapsed = !expanded && !words.length && !year && !type && list.length > 5;
  root.classList.toggle("collapsed", collapsed);
  more.hidden = !collapsed;
  more.textContent = ui().showAll(list.length);
  root.replaceChildren(...list.map(p => {
    const li = el("li", "pub"), body = el("div");
    li.append(el("span", "pub-year", p.year), body);
    const detail = [p.journal, p.volume && `vol. ${p.volume}`, p.pages].filter(Boolean).join(" · ");
    body.append(el("p", "venue", [ui()[kind(p)], detail].filter(Boolean).join(" — ")));
    const url = p.doi ? `https://doi.org/${encodeURI(p.doi)}` : safeUrl(p.url);
    const h = el("h4"), title = url ? outLink(url) : h;
    sci(title, p.title);
    if (url) h.append(title);
    const actions = el("div", "pub-actions");
    if (url) actions.append(outLink(url, p.doi ? `DOI ${p.doi}` : ui().doi));
    const b = el("button", "", ui().cite);
    b.type = "button";
    b.addEventListener("click", () => copy(bibtex(p), b));
    actions.append(b);
    body.append(h, authorLine(p), actions);
    return li;
  }));
  if (lastSync) { $("#synced").textContent = fmtDate(lastSync); $("#synced").dateTime = lastSync; }
}
["input", "change"].forEach(ev => ["#q", "#year", "#type"].forEach(s => $(s).addEventListener(ev, renderPublications)));
$("#show-all").addEventListener("click", () => {
  expanded = true;
  renderPublications();
  $$("#pubs .pub")[5]?.querySelector("a,button")?.focus({ preventScroll: true });
});

/* ---------- updates ---------- */
/* ---------- year and type filters for the other dated sections ---------- */
const FILTER_TYPES = {
  talks: ["oral", "poster"],
  projects: ["health", "biodiversity", "fire"],
  timeline: ["work", "teaching", "education"],
  updates: ["award", "research", "teaching", "other"]
};
function filterBar(name, anchor, items, apply) {
  let bar = document.getElementById(`filter-${name}`);
  if (!bar) {
    bar = el("div", "filters needs-js");
    bar.id = `filter-${name}`;
    const count = el("p", "meta");
    count.setAttribute("aria-live", "polite");
    bar.append(el("select"), el("select"), count);
    anchor.before(bar);
  }
  const [year, type] = $$("select", bar);
  const fill = (select, label, all, values, text) => {
    const chosen = select.value;
    select.setAttribute("aria-label", label);
    select.replaceChildren(...["", ...values].map(v => { const o = el("option", "", v ? text(v) : all); o.value = v; return o; }));
    select.value = values.includes(chosen) ? chosen : "";
  };
  const t = TYPES[lang];
  fill(year, t.year, t.allYears, [...new Set(items().flatMap(i => i.years))].sort().reverse(), v => v);
  fill(type, t.type, t.allTypes, FILTER_TYPES[name].filter(k => items().some(i => i.type === k)), k => t[k]);
  const run = () => {
    const match = i => (!year.value || i.years.includes(year.value)) && (!type.value || i.type === type.value);
    const n = apply(items().filter(match), Boolean(year.value || type.value));
    $("p", bar).textContent = year.value || type.value ? (n ? t.count(n) : t.none) : "";
  };
  year.onchange = type.onchange = run;
  run();
}
function staticFilters() {
  $$("[data-filter]").forEach(list => {
    const nodes = $$("[data-type]", list);
    filterBar(list.dataset.filter, list, () => nodes.map(node => ({ node, years: node.dataset.years.split(" "), type: node.dataset.type })), shown => {
      const keep = new Set(shown.map(i => i.node));
      nodes.forEach(n => { n.hidden = !keep.has(n); });
      return keep.size;
    });
  });
}

function renderUpdates() {
  const root = $("#updates-list");
  if (updState === "loading") return root.replaceChildren(el("p", "meta", ui().loading));
  if (updState === "error") {
    const p = el("p", "meta");
    failure(p, ui().updErr, "https://www.linkedin.com/in/gabriele-giuseppe-antonio-satta/", "LinkedIn");
    return root.replaceChildren(p);
  }
  if (!updates.length) return root.replaceChildren(el("p", "meta", ui().noUpdates));
  const card = u => {
    const a = el("article", "update"), it = lang === "it";
    const time = el("time", "venue", fmtDate(str(u.date)));
    time.dateTime = str(u.date);
    a.append(time, sci(el("h3"), (it && str(u.title_it)) || str(u.title)), sci(el("p"), (it && str(u.text_it)) || str(u.text)));
    if (safeUrl(u.url)) a.append(outLink(safeUrl(u.url), ui().linkedin, "more"));
    return a;
  };
  const kindOf = u => {
    const k = str(u.source).split("·")[0].trim().toLowerCase();
    return FILTER_TYPES.updates.includes(k) ? k : "other";
  };
  filterBar("updates", root, () => updates.map(u => ({ u, years: [str(u.date).slice(0, 4)].filter(Boolean), type: kindOf(u) })), (shown, filtered) => {
    root.replaceChildren(...(filtered ? shown : shown.slice(0, 3)).map(i => card(i.u)));
    return shown.length;
  });
}

const load = async file => {
  const r = await fetch(file, { cache: "no-cache" });
  if (!r.ok) throw new Error(`${file}: ${r.status}`);
  return r.json();
};

/* ---------- map ---------- */
$$("[data-place]").forEach(li => {
  const pins = li.dataset.place.split(" ").map(id => $(`[data-pin="${id}"]`));
  const set = on => { li.classList.toggle("on", on); pins.forEach(p => p?.classList.toggle("on", on)); };
  li.addEventListener("pointerenter", () => set(true));
  li.addEventListener("pointerleave", () => set(false));
});

/* ---------- start ---------- */
$("#now").textContent = new Date().getFullYear();
$("#copy").addEventListener("click", e => copy("gsatta@unibz.it", e.currentTarget));

let moved = false;
["wheel", "touchstart", "keydown", "pointerdown"].forEach(ev => addEventListener(ev, () => { moved = true; }, { once: true, passive: true }));

setLang(new URLSearchParams(location.search).get("lang") || store.get("language") || "en");

const worksReady = load("data/publications.json").then(d => {
  publications = (Array.isArray(d.publications) ? d.publications : []).map(tidyWork).filter(Boolean);
  if (!publications.length) throw new Error("no publications");
  lastSync = str(d.last_updated);
  $("#stat-pubs").textContent = publications.filter(p => kind(p) === "article").length;
  pubState = "ok";
  fillFilters();
  renderPublications();
}).catch(() => { pubState = "error"; renderPublications(); });
const updatesReady = load("data/updates.json").then(d => {
  if (!Array.isArray(d.updates)) throw new Error("no updates");
  updates = d.updates.filter(u => u && typeof u === "object" && str(u.title)).sort((a, b) => str(b.date).localeCompare(str(a.date)));
  updState = "ok";
  renderUpdates();
}).catch(() => { updState = "error"; renderUpdates(); });

/* The lists change the page height, so land on a linked section again once they are in. */
Promise.allSettled([worksReady, updatesReady, document.fonts?.ready]).then(() => {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && !moved) target.scrollIntoView({ behavior: "instant" });
});


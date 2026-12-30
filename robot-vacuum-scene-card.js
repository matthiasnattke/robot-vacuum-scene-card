/* Robot Vacuum Scene Card – robot vacuum driving over the floor, with wear parts, map, rooms and buttons.
   All Home Assistant languages, follows the user's language.  MIT License – see LICENSE */
const RVS_VERSION = '1.0.0';
// English and German are built in. All other languages of Home Assistant are in robot-vacuum-scene-card-lang.js (made from translations/*.json) and are loaded when needed.
const RVS_ALIAS = { 'es-419': 'es', gsw: 'de', nn: 'nb', no: 'nb' };
const RVS_CODES = ['af', 'ar', 'bg', 'bn', 'bs', 'ca', 'cs', 'cy', 'da', 'el', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fr', 'fy', 'ga', 'gl', 'he', 'hi', 'hr', 'hu', 'hy', 'id', 'is', 'it', 'ja', 'ka', 'ko', 'lb', 'lt', 'lv', 'mk', 'ml', 'ms', 'nb', 'nl', 'pl', 'pt', 'pt-BR', 'ro', 'ru', 'sk', 'sl', 'sq', 'sr', 'sr-Latn', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'ur', 'vi', 'zh-Hans', 'zh-Hant'];
const RVS_CARDS = new Set(), RVS_WAIT = {};
const RVS_LOAD = (l) => {
  if (RVS_WAIT[l]) return;
  RVS_WAIT[l] = import(new URL('./robot-vacuum-scene-card-lang.js?v=' + RVS_VERSION, import.meta.url)).then((m) => {
    const x = m.load(l); if (!x) return;
    RVS_FORM[l] = x.RVS_FORM; RVS_I18N[l] = x.RVS_I18N;
    RVS_CARDS.forEach((ref) => { const c = ref.deref(); if (!c) { RVS_CARDS.delete(ref); return; } const h = c._hass || c._h; if (h) { c._sig = null; c.hass = h; } });
  }).catch((e) => console.warn('robot-vacuum-scene-card: language file not loaded, texts stay in English', e));
};
const RVS_LANG = (h) => {
  const w = String((h && ((h.locale && h.locale.language) || h.language)) || 'en'), l = RVS_ALIAS[w] || (RVS_CODES.includes(w) ? w : w.split('-')[0]);
  if (RVS_I18N[l]) return l;
  if (RVS_CODES.includes(l)) RVS_LOAD(l);
  return 'en';
};
const RVS_I18N = {
  en: {
    gone: "not available",
    battery: "Battery",
    start: "Start cleaning",
    pause: "Pause",
    home: "Back to the dock",
    locate: "Locate",
    map: "Map",
    last: "Last cleaning: {0}",
    total: "Number of cleanings",
    over: "overdue",
    filter: "Filter",
    brush: "Main brush",
    side: "Side brush",
    rooms: "Clean single rooms",
  },
  de: {
    gone: "nicht erreichbar",
    battery: "Batterie",
    start: "Reinigung starten",
    pause: "Pause",
    home: "Zur Station",
    locate: "Finden",
    map: "Karte",
    last: "Letzte Reinigung: {0}",
    total: "Anzahl der Reinigungen",
    over: "überfällig",
    filter: "Filter",
    brush: "Hauptbürste",
    side: "Seitenbürste",
    rooms: "Gezielt saugen",
  },
};
// Labels of the visual editor follow the language of the Home Assistant user.
const RVS_UI = (o) => { const el = document.querySelector('home-assistant'); return o[RVS_LANG(el && el.hass)]; };
const RVS_FORM = {
  en: {
    entity: "Robot vacuum",
    title: "Title",
    rooms: "Rooms to choose from",
    sensors: "Choose entities yourself",
    battery: "Battery",
    area: "Cleaned area",
    duration: "Cleaning time",
    total: "Number of cleanings",
    map: "Map",
    parts: "Wear parts",
  },
  de: {
    entity: "Saugroboter",
    title: "Titel",
    rooms: "Räume zur Auswahl",
    sensors: "Entitäten selbst wählen",
    battery: "Batterie",
    area: "Gereinigte Fläche",
    duration: "Reinigungsdauer",
    total: "Anzahl der Reinigungen",
    map: "Karte",
    parts: "Verschleißteile",
  },
};
// Numbers and times follow the user's Home Assistant profile (number format, 12/24 hours).
let RVS_F = { n: 'en', t: {} }, RVS_L = null;
const RVS_SYNC = (h) => {
  const l = (h && h.locale) || null; if (!l || l === RVS_L) return; RVS_L = l;
  const num = { comma_decimal: 'en-US', decimal_comma: 'de', space_comma: 'fr', quote_decimal: 'de-CH', system: undefined }, f = l.number_format in num ? num[l.number_format] : l.language || 'en';
  let n = f; try { new Intl.NumberFormat(f); } catch (e) { n = 'en'; }
  RVS_F = { n, t: l.time_format === '12' ? { hour: 'numeric', hour12: true } : l.time_format === '24' ? { hourCycle: 'h23' } : {} };
};
// Accessibility: keyboard operation, names for screen readers, visible focus, no motion when the system asks for it.
const RVS_A11Y = (card, o) => {
  if (!card._i18n) { card._i18n = true; RVS_CARDS.add(new WeakRef(card)); }
  const root = card.shadowRoot; if (!root || root._a11y) return; root._a11y = true;
  try { const s = new CSSStyleSheet(); s.replaceSync('@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}svg{direction:ltr}:is(button,a,input,select,[tabindex]):focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}'); root.adoptedStyleSheets = [...root.adoptedStyleSheets, s]; } catch (e) { /* old browser */ }
  const all = (q) => (q ? [...root.querySelectorAll(q)] : []), set = (e, k, v) => { if (v && !e.hasAttribute(k)) e.setAttribute(k, v); }, txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const foc = () => all('button,a[href],input,select,[tabindex="0"]');
  // Name of a field or group: the label in front of it; for a switch the chosen side.
  const before = (e) => { for (let n = e; n && n !== root; n = n.parentNode) for (let p = n.previousElementSibling; p; p = p.previousElementSibling) if (p.matches(o.label)) return txt(p.querySelector('.on') || p); return ''; };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  let last = null;
  // Right-to-left languages: a number and its unit stay together and in their order.
  const ltr = () => {
    if (getComputedStyle(card).direction !== 'rtl') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode);
    const unit = '(?:°[CF]?|%|mph|km\\/h|m\\/s|kn|Bft|mm|cm|in|hPa|mbar|inHg|mmHg|kPa|psi|kg|g|AM|PM|min|h|s)(?:\\/h)?(?![A-Za-z])(?:\\s?\\/\\s?3\\s?h)?', num = '\\d(?:[\\d.,:/–]*\\d)?'; const re = new RegExp(`(?<![\\w.,])(?:[-+−]?${num}\\s?${unit}|[-+−]${num})|°[CF]`, 'g');
    l.forEach((n) => { if (/[\d°]/.test(n.data) && !n.data.includes('\u2066') && !n.parentNode.closest('style,svg,option')) n.data = n.data.replace(re, '\u2066$&\u2069'); });
  };
  const run = () => {
    ltr();
    all(o.keys).forEach((e) => { if (!e.matches('button,a')) { set(e, 'tabindex', '0'); set(e, 'role', 'button'); } });
    all(o.toggles).forEach((e) => set(e, 'aria-pressed', String(e.classList.contains('on'))));
    all(o.hide).forEach((e) => set(e, 'aria-hidden', 'true'));
    all(o.alert).forEach((e) => set(e, 'role', 'alert'));
    if (o.label) { all('input:not([type=checkbox]),select').forEach((e) => set(e, 'aria-label', before(e))); all(o.groups).forEach((e) => { set(e, 'role', 'group'); set(e, 'aria-label', before(e)); }); }
    all('svg').forEach((e) => { const n = o.svg ? o.svg(e, txt, card) : ''; if (n) { set(e, 'role', 'img'); set(e, 'aria-label', n); } else if (!e.hasAttribute('role')) set(e, 'aria-hidden', 'true'); });
    if (o.more) o.more(root, set, card);
    if (calm) all('animate,animateTransform,animateMotion').forEach((e) => e.remove());
    // The card is redrawn on updates: give the focus back to the same control.
    if (last && !last.el.isConnected && !root.activeElement) { const n = foc()[last.i]; if (n && n.tagName === last.el.tagName) setTimeout(() => { if (n.isConnected && !root.activeElement) n.focus({ preventScroll: true }); }); else last = null; }
  };
  root.addEventListener('focusin', (e) => { last = { el: e.target, i: foc().indexOf(e.target) }; });
  root.addEventListener('focusout', (e) => { const el = e.target; setTimeout(() => { if (last && last.el === el && el.isConnected) last = null; }); });
  root.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && o.keys && t.matches(o.keys) && !t.matches('button,a')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true })); } });
  new MutationObserver(run).observe(root, { childList: true });  new MutationObserver(ltr).observe(root, { childList: true, subtree: true }); run();
};
const RVS_FILL = (s, ...a) => a.reduce((t, v, i) => t.split(`{${i}}`).join(v), s);
const RVS_ESC = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const RVS_REG = (h, id) => (h && h.entities && h.entities[id]) || {};
const RVS_OK = (s) => !!s && !['unknown', 'unavailable', ''].includes(s.state);
const RVS_NUM = (h, id) => { const s = id && h.states[id], v = RVS_OK(s) ? parseFloat(s.state) : NaN; return Number.isFinite(v) ? v : null; };
// All entities of the same device, without hidden ones.
const RVS_SIB = (h, id) => { const d = RVS_REG(h, id).device_id; return d ? Object.keys(h.entities).filter((i) => h.entities[i].device_id === d && h.states[i] && !h.entities[i].hidden) : []; };
// State and name in the user's language, as Home Assistant itself shows them.
const RVS_TXT = (h, id) => { const s = id && h.states[id]; if (!s) return ''; let t = s.state; try { if (h.formatEntityState) t = h.formatEntityState(s); } catch (e) { /* raw state */ } return t === s.state ? t.replace(/_/g, ' ') : t; };
const RVS_NAME = (h, id, short) => { const s = h.states[id], r = RVS_REG(h, id), d = h.devices && h.devices[r.device_id]; let n = String((s && s.attributes.friendly_name) || id || ''); const p = d && (d.name_by_user || d.name); if (short && p && n.startsWith(p + ' ')) n = n.slice(p.length + 1); return n; };
const RVS_MORE = (el, entityId) => entityId && el.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
const RVS_NF = (v, d = 0) => (v == null ? '–' : Number(v).toLocaleString(RVS_F.n, { maximumFractionDigits: d }));
// Right-to-left languages: number and unit stay together in their order.
const RVS_U = (t) => `\u2066${t}\u2069`;
const RVS_DUR = (m) => { const n = Math.max(0, Math.round(m)); return RVS_U(n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ''}`); };
const RVS_FORMOF = (schema) => { const T = RVS_UI(RVS_FORM); return { schema: schema(T), computeLabel: (s) => T[s.name] || s.title || '' }; };
const RVS_CSS = `ha-card{display:block;padding:16px;container-type:inline-size;box-sizing:border-box;--mut:var(--secondary-text-color,#666);--fg:var(--primary-text-color,#212121);--line:var(--divider-color,#ddd);--soft:color-mix(in srgb,var(--fg) 8%,transparent);color:var(--fg)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:4px 12px;flex-wrap:wrap}.ti{font-size:19px;overflow-wrap:anywhere}.mu{font-size:13px;color:var(--mut);overflow-wrap:anywhere}
button{font:inherit;font-size:13px;border:0;border-radius:99px;padding:7px 14px;min-height:34px;cursor:pointer;background:var(--soft);color:var(--fg)}button:disabled{cursor:default;opacity:.6}
svg text{font-family:inherit}`;
const rvsCan = { pause: 4, home: 16, fan: 32, locate: 512, start: 8192 };
class RobotVacuumSceneCard extends HTMLElement {
  static getStubConfig(h) { return { entity: Object.keys((h && h.states) || {}).find((i) => i.startsWith('vacuum.')) || '' }; }
  static getConfigForm() {
    const E = (domain, multiple) => ({ entity: { ...(multiple ? { multiple } : {}), filter: { domain } } });
    return RVS_FORMOF((T) => [
      { name: 'entity', required: true, selector: E('vacuum') }, { name: 'title', selector: { text: {} } }, { name: 'rooms', selector: { area: { multiple: true } } },
      { type: 'expandable', name: '', title: T.sensors, schema: [...['battery', 'area', 'duration', 'total'].map((name) => ({ name, selector: E('sensor') })), { name: 'map', selector: E(['image', 'camera']) }, { name: 'parts', selector: E('sensor', true) }] },
    ]);
  }
  setConfig(c) {
    if (!c || !String(c.entity || '').startsWith('vacuum.')) throw new Error('entity (robot vacuum) is required');
    this._c = c; this._sig = null; this._map = false; this._pick = []; if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    RVS_A11Y(this, { keys: '.sc,.rg', toggles: '.tg', svg: (e, t, card) => (e.classList.contains('sc') ? card._label : '') });
  }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }

  // Everything else comes from the same device, by unit and internal (English) key.
  _ids(h) {
    const c = this._c, sib = RVS_SIB(h, c.entity), A = (i) => h.states[i].attributes, key = (i) => `${RVS_REG(h, i).translation_key || ''} ${i.split('.')[1]}`.toLowerCase(), S = (i) => i.startsWith('sensor.');
    const f = (t) => sib.find((i) => t(i, A(i), key(i))), part = /filter|brush|burste|sensor_(dirty|time|life)|unit_care|pflege|mop|consumable|wear|lebensdauer|lifespan/;
    const parts = Array.isArray(c.parts) && c.parts.length ? c.parts.map(String).filter((i) => h.states[i]) : sib.filter((i) => S(i) && part.test(key(i)) && ['%', 'h', 's', 'min', 'd'].includes(A(i).unit_of_measurement) && !/total|water|battery|cleaning_time|clean_time|humidity/.test(key(i)));
    return {
      battery: c.battery || f((i, a) => S(i) && a.device_class === 'battery'), area: c.area || f((i, a, k) => S(i) && (a.device_class === 'area' || ['m²', 'ft²'].includes(a.unit_of_measurement)) && !/total|gesamt/.test(k)),
      duration: c.duration || f((i, a, k) => S(i) && a.device_class === 'duration' && /clean|reinig|time_in|duration/.test(k) && !/total|gesamt|left|remain|filter|brush|sensor/.test(k)), total: c.total || f((i, a, k) => S(i) && /total.*(clean|count)|clean.*count|reinigungen_insgesamt/.test(k) && !a.device_class && a.unit_of_measurement !== '%'),
      map: c.map || f((i, a, k) => /^(image|camera)\./.test(i) && /map|karte/.test(k)) || f((i) => i.startsWith('image.')), error: f((i, a, k) => S(i) && /error|fehler/.test(k)), parts: parts.slice(0, 8),
    };
  }
  set hass(h) {
    if (!h) return; RVS_SYNC(h); this._hass = h; const I = this._i = this._ids(h), v = h.states[this._c.entity];
    const sig = RVS_LANG(h) + [this._c.entity, I.battery, I.area, I.duration, I.total, I.map, I.error, ...I.parts].map((e) => (e && h.states[e] ? h.states[e].state : '-')).join('|') + (v ? v.attributes.fan_speed + v.attributes.supported_features : '');
    if (sig !== this._sig) { this._sig = sig; this._render(); }
  }

  _scene(m, charging) {
    const ring = { cleaning: '#43d17a', returning: '#4db8ff', paused: '#f2b632', error: '#e53935', docked: '#7fe3ff' }[m] || '#9aa3ab', go = m === 'cleaning'; let s = '';
    for (let i = 0; i < 6; i++) { s += `<rect y="${20 + i * 20}" width="300" height="20" fill="${i % 2 ? '#d2b07f' : '#d9b98a'}"/>`; for (let k = 0; k < 3; k++) s += `<path d="M${40 + k * 100 + (i % 2) * 50},${20 + i * 20}v20" stroke="#5a3c19" stroke-opacity=".28"/>`; }
    s += '<rect y="12" width="300" height="9" fill="#f3efe8" stroke="#000" stroke-opacity=".12"/>';
    if (go) { s += '<rect x="46" y="56" width="224" height="52" rx="26" class="cs"/>'; for (let i = 0; i < 9; i++) s += `<circle cx="${92 + i * 23}" cy="${68 + (i * 37) % 30}" r="${1.4 + (i % 3) * 0.5}" class="du" style="animation-delay:${(0.45 + i * 0.52).toFixed(2)}s"/>`; }
    s += '<rect x="4" y="60" width="16" height="44" rx="4" fill="#3a4047"/><rect x="18" y="72" width="5" height="20" rx="2" fill="#f2b632"/>';
    s += `<g class="mv ${RVS_ESC(m)}"><g transform="translate(46,82)"><circle r="27" fill="#000" fill-opacity=".18" cx="1.5" cy="2.5"/><circle r="26" fill="#2b3138" stroke="${ring}" stroke-width="2.4"/><path d="M-21,-15a26,26 0 0 1 42,0" fill="none" stroke="#5b656f" stroke-width="3.5" stroke-linecap="round" transform="rotate(90)"/><circle r="9.5" fill="#3d454e" stroke="#5b656f" stroke-width="1.5"/><circle r="4" fill="${ring}"${go || m === 'returning' ? ' class="bk"' : ''}/><g transform="translate(15,17)"><path d="M0,0L8,3M0,0L-6,6M0,0L-2,-8" stroke="#f2b632" stroke-width="1.6" stroke-linecap="round"${go ? ' class="sb"' : ''}/></g>${m === 'error' ? '<text y="8" text-anchor="middle" font-size="22" font-weight="700" fill="#ff8a80">!</text>' : ''}</g></g>`;
    if (charging) s += '<path d="M44,70l-7,11h6l-3,9l9,-12h-6Z" fill="#ffd54f" class="bk"/>';
    return `<svg viewBox="0 12 300 128" class="sc">${s}</svg>`;
  }
  _render() {
    const h = this._hass, c = this._c, T = RVS_I18N[RVS_LANG(h)], esc = RVS_ESC, I = this._i, v = h.states[c.entity], n = (id) => RVS_NUM(h, id), at = (v && v.attributes) || {}, sf = Number(at.supported_features) || 0, can = (k) => (sf & rvsCan[k]) !== 0;
    const m = !v || v.state === 'unavailable' || v.state === 'unknown' ? 'gone' : v.state, act = ['cleaning', 'paused', 'returning'].includes(m), bat = n(I.battery) != null ? n(I.battery) : Number.isFinite(Number(at.battery_level)) && at.battery_level != null ? Number(at.battery_level) : null, title = c.title != null ? c.title : RVS_NAME(h, c.entity), st = m === 'gone' ? T.gone : RVS_TXT(h, c.entity);
    const er = m === 'error' && I.error && RVS_OK(h.states[I.error]) ? RVS_TXT(h, I.error) : '', U = (id) => esc(h.states[id].attributes.unit_of_measurement || ''), ds = I.duration && h.states[I.duration], dm = n(I.duration) == null ? null : n(I.duration) * ({ h: 60, s: 1 / 60 }[ds.attributes.unit_of_measurement] || 1);
    const run = [n(I.area) == null ? '' : RVS_U(`${RVS_NF(n(I.area))} ${U(I.area)}`), dm == null ? '' : RVS_DUR(dm)].filter(Boolean).join(' · '), sub = act ? run : [run ? RVS_FILL(T.last, run) : '', n(I.total) == null ? '' : `${T.total}: ${RVS_NF(n(I.total))}`].filter(Boolean).join(' · '); this._label = [title, st, er].filter(Boolean).join(', ');
    // Wear parts: percent as a ring; hours as a number, red when used up.
    const C = 2 * Math.PI * 17, rings = I.parts.map((id) => {
      const x = n(id), u = h.states[id].attributes.unit_of_measurement, pct = u === '%', val = x == null || pct ? x : x * ({ s: 1 / 3600, min: 1 / 60, d: 24 }[u] || 1), f = val == null ? 0 : pct ? Math.min(1, Math.max(0, val / 100)) : val > 0 ? 1 : 0, col = val == null ? '#9aa3ab' : val <= (pct ? 20 : 0) ? '#e53935' : val < (pct ? 40 : 10) ? '#f2b632' : '#43b96b', k = `${RVS_REG(h, id).translation_key || ''} ${id.split('.')[1]}`.toLowerCase();
      const name = /filter/.test(k) ? T.filter : /side|seiten/.test(k) ? T.side : /main|brush|haupt/.test(k) ? T.brush : RVS_NAME(h, id, true);
      return `<div class="rg" data-e="${esc(id)}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="17" class="rt"/><circle cx="22" cy="22" r="17" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(C * f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 22 22)"/></svg><b>${val == null ? '–' : RVS_NF(Math.max(0, val))}<small>${pct ? ' %' : ' h'}</small></b><span>${esc(name)}</span>${val != null && val <= 0 ? `<em>${T.over}</em>` : ''}</div>`;
    }).join('');
    const pi = I.map && h.states[I.map] && h.states[I.map].attributes.entity_picture, img = typeof pi === 'string' && /^\/(?!\/)/.test(pi) ? pi : '', B = (a, l, cls = '', x = '') => `<button data-a="${a}" class="${cls}"${x}>${l}</button>`;
    const btns = m === 'gone' ? '' : (m === 'cleaning' && can('pause') ? B('pause', `⏸ ${T.pause}`) : B('start', `▶ ${T.start}`)) + (can('home') ? B('return_to_base', `🏠 ${T.home}`) : '') + (can('locate') ? B('locate', `🔔 ${T.locate}`) : '') + (img ? B('map', `🗺 ${T.map}`, `tg${this._map ? ' on' : ''}`) : '');
    const word = (x) => { try { return (h.formatEntityAttributeValue && h.formatEntityAttributeValue(v, 'fan_speed', x)) || x; } catch (e) { return x; } }, fans = m !== 'gone' && can('fan') && Array.isArray(at.fan_speed_list) ? at.fan_speed_list.slice(0, 12).map((x, i) => `<button data-f="${i}" class="sm tg${x === at.fan_speed ? ' on' : ''}">${esc(word(x))}</button>`).join('') : '';
    const R = Array.isArray(c.rooms) ? c.rooms.map(String) : [], rn = (a) => (h.areas && h.areas[a] && h.areas[a].name) || a, pk = this._pick = this._pick.filter((a) => R.includes(a));
    const rooms = R.length && !act && m !== 'gone' ? `<div class="cq">${T.rooms}</div><div class="ac">${R.map((a, i) => `<button data-r="${i}" class="sm tg${pk.includes(a) ? ' on' : ''}">${pk.length > 1 && pk.includes(a) ? `${pk.indexOf(a) + 1}. ` : ''}${esc(rn(a))}</button>`).join('')}</div><div class="ac"><button data-go="1"${pk.length ? '' : ' disabled'}>▶ ${pk.length ? esc(pk.map(rn).join(', ')) : T.start}</button></div>` : '';
    this.shadowRoot.innerHTML = `<style>${RVS_CSS}
.sc{display:block;width:100%;height:auto;border-radius:10px;margin-top:8px;cursor:pointer}.bt{font-size:13px;font-weight:700;border-radius:10px;padding:2px 9px;background:var(--soft);white-space:nowrap}
.cs{fill:#fff;fill-opacity:.22;transform-origin:46px 0;animation:streak 9s linear infinite}@keyframes streak{0%{transform:scaleX(0)}48%,52%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}.du{fill:#462d14;fill-opacity:.55;animation:dust 9s linear infinite}@keyframes dust{0%{opacity:1}6%,100%{opacity:0}}
.mv.cleaning{animation:drive 9s linear infinite}@keyframes drive{0%,100%{transform:translateX(0)}48%,52%{transform:translateX(206px)}}.mv.returning{animation:back 4s ease-in-out infinite}@keyframes back{0%{transform:translateX(150px)}80%,100%{transform:translateX(0)}}.mv.paused,.mv.error{transform:translateX(110px)}.mv.idle{transform:translateX(60px)}.gone .sc{opacity:.5}
.sb{animation:spin .5s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.bk{animation:pu 1.4s ease-in-out infinite}@keyframes pu{50%{opacity:.3}}
.st{font-size:16px;font-weight:500;text-align:center;margin-top:8px;overflow-wrap:anywhere}.st::first-letter{text-transform:uppercase}.ce{text-align:center;min-height:18px}
.rs{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:6px 4px;margin:10px 0 2px}.rg{position:relative;text-align:center;cursor:pointer;font-size:12px}.rg svg{display:block;width:50px;height:50px;margin:0 auto}.rt{fill:none;stroke:var(--soft);stroke-width:5}.rg b{position:absolute;top:0;left:0;right:0;line-height:50px;font-size:12px}.rg small{font-size:8px}.rg span{display:block;color:var(--mut);overflow-wrap:anywhere}.rg em{display:block;font-style:normal;font-weight:700;color:var(--fg)}
.mp{display:block;width:100%;border-radius:10px;margin-top:10px;background:var(--soft)}.ac{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;justify-content:center}button{border:1px solid var(--line);background:transparent;border-radius:9px}button.sm{padding:4px 10px}button.on{background:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 70%,#000);color:#fff}
.cq{font-size:12.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;text-align:center;margin-top:14px}
</style><ha-card class="${m === 'gone' ? 'gone' : ''}"><div class="hd">${title === '' ? '<span></span>' : `<div class="ti">${esc(title)}</div>`}${bat == null ? '' : `<div class="bt" title="${T.battery}">🔋 ${RVS_U(`${RVS_NF(bat)} %`)}</div>`}</div>${this._scene(m, m === 'docked' && bat != null && bat < 100)}
<div class="st">${esc(st)}${er ? `: ${esc(er)}` : ''}</div><div class="mu ce">${sub}</div>${rings ? `<div class="rs">${rings}</div>` : ''}${img && (act || this._map) ? `<img class="mp" src="${esc(img)}" alt="${T.map}">` : ''}${rooms}${btns ? `<div class="ac">${btns}</div>` : ''}${fans ? `<div class="ac">${fans}</div>` : ''}</ha-card>`;
    const root = this.shadowRoot, on = (q, f) => root.querySelectorAll(q).forEach((e) => e.addEventListener('click', () => f(e.dataset))), call = (s, d) => h.callService('vacuum', s, { entity_id: c.entity, ...d });
    root.querySelector('.sc').addEventListener('click', () => RVS_MORE(this, c.entity)); on('[data-e]', (d) => RVS_MORE(this, d.e));
    on('[data-a]', (d) => { if (d.a === 'map') { this._map = !this._map; this._render(); } else call(d.a); }); on('[data-f]', (d) => call('set_fan_speed', { fan_speed: at.fan_speed_list[d.f] }));
    on('[data-r]', (d) => { const a = R[d.r]; this._pick = pk.includes(a) ? pk.filter((x) => x !== a) : [...pk, a]; this._render(); }); on('[data-go]', () => { if (!pk.length) return; call('clean_area', { cleaning_area_id: pk }); this._pick = []; this._render(); });
  }
}
if (!customElements.get('robot-vacuum-scene-card')) customElements.define('robot-vacuum-scene-card', RobotVacuumSceneCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'robot-vacuum-scene-card')) window.customCards.push({ type: 'robot-vacuum-scene-card', name: 'Robot Vacuum Scene Card', description: 'Robot vacuum driving over the floor, with wear parts, map, rooms and buttons', preview: true, documentationURL: 'https://github.com/matthiasnattke/robot-vacuum-scene-card', getEntitySuggestion: (h, id) => (id.startsWith('vacuum.') ? { config: { type: 'custom:robot-vacuum-scene-card', entity: id } } : null) });
console.info(`%c ROBOT-VACUUM-SCENE-CARD %c ${RVS_VERSION} `, 'color:#fff;background:#2b7a4b;font-weight:700', 'color:#2b7a4b;background:#fff');
{ const el = document.querySelector('home-assistant'); if (el && el.hass) RVS_LANG(el.hass); }

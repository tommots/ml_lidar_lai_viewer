import { catalogSeries } from './series.js';

export const KIND_LABELS = { synthetic: 'Synthetic stands', ecosense: 'ECOSENSE forest', demo: 'Demo' };

export const KIND_TABS = { synthetic: 'Synthetic', ecosense: 'ECOSENSE', demo: 'Demo' };

async function getJSON(url, init = {}) {
  const res = await fetch(url, { cache: 'no-store', ...init });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const type = res.headers.get('content-type') || '';
  const text = await res.text();
  if (!type.includes('json') && !/^\s*[{[]/.test(text)) throw new Error(`${url}: not JSON`);
  return JSON.parse(text);
}

export async function loadCatalog() {
  try {
    const cat = await getJSON('catalog.json');
    if (cat && Array.isArray(cat.items)) {
      if (cat.mode === 'server') return normalise(cat, 'server');
      return normalise(cat, 'static');
    }
  } catch (e) {  }
  const cat = await getJSON('api/catalog');
  if (!cat || !Array.isArray(cat.items)) throw new Error('api/catalog: no items');
  return normalise(cat, cat.mode === 'server' ? 'server' : 'static');
}


function normalise(cat, mode) {
  const items = (cat.items || []).filter((it) => it && typeof it.id === 'string');
  if (mode === 'static') for (const it of items) it.status = it.status || 'ready';
  for (const it of items) {
    it.search = String(it.search || `${it.label || ''} ${it.subtitle || ''} ${it.id}`).toLowerCase();
    it.meta = it.meta || {};
    it.tags = Array.isArray(it.tags) ? it.tags : [];
    it.missing_models = Array.isArray(it.missing_models) ? it.missing_models.map(String) : null;
  }
  const order = ['synthetic', 'ecosense', 'demo'];
  const kinds = [...new Set(items.map((it) => it.kind))].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  return {
    mode,
    title: cat.title || 'LAI canopy viewer',
    groups: Array.isArray(cat.groups) ? cat.groups : [],
    items,
    byId: new Map(items.map((it) => [it.id, it])),
    kinds,
    models: cat.models || {},
    series: catalogSeries(cat),
    defaultItem: typeof cat.default_item === 'string' ? cat.default_item : null,
    preview: normalisePreview(cat.preview, items),
    dataBase: dataBaseOf(cat.data_base),
  };
}

function dataBaseOf(v) {
  if (v == null || v === '') return null;
  const ok = typeof v === 'string' && /^https:\/\/[^\s?#@\\]+\/$/.test(v);
  if (!ok) console.warn('catalog data_base ignored (not an https URL ending with /):', v);
  return ok ? v : null;
}

function normalisePreview(p, items = []) {
  if (!p || typeof p !== 'object') return null;
  const mp = p.max_points;
  const ok = (v) => (Number.isFinite(v) && v > 0 ? v : null);
  const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);
  const capFor = (kind) => ok(typeof mp === 'number' ? mp : (mp && typeof mp === 'object' ? mp[kind] : null));
  const paper = p.paper && typeof p.paper === 'object' && str(p.paper.title)
    ? { title: str(p.paper.title), doi: str(p.paper.doi) } : null;
  const datesShown = new Set(items.filter((i) => i.kind === 'ecosense').map((i) => i.meta && i.meta.date)).size;
  return { capFor, datesTotal: ok(p.ecosense_dates_total), datesShown, paper, dataDoi: str(p.data_doi),
    full: p.version === 'full', privacy: str(p.privacy) };
}
